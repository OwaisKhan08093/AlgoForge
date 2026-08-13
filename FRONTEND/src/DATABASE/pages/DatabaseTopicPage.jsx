import { useNavigate, useParams } from "react-router-dom";
import DatabaseNavbar from "../components/DatabaseNavbar";
import databaseTopics from "../data/databaseTopics";

function Section({ title, children }) {
    return (
        <section className="mb-6 sm:mb-8 rounded-2xl border border-[#1D2740] bg-[#0B1020]/80 p-5 sm:p-7 lg:p-8">
            <div className="flex items-center gap-3 mb-5">
                <span className="w-1 h-6 rounded-full bg-gradient-to-b from-cyan-400 to-blue-500" />

                <h2 className="text-xl sm:text-2xl font-bold text-[#EDEFF7]">
                    {title}
                </h2>
            </div>

            <div className="text-sm sm:text-base text-[#9AA3B8] leading-7">
                {children}
            </div>
        </section>
    );
}

function DatabaseTopicPage({
    title,
    category = "DBMS",
    description,
    children,
    previous,
    next,
}) {
    const navigate = useNavigate();
    const { topicId } = useParams();

    const currentIndex = databaseTopics.findIndex(
        (topic) => topic.id === topicId
    );

    const currentTopic =
        currentIndex >= 0
            ? databaseTopics[currentIndex]
            : null;

    const previousTopic =
        previous ||
        (currentIndex > 0
            ? {
                  title: databaseTopics[currentIndex - 1].title,
                  path: `/dbms/${databaseTopics[currentIndex - 1].id}`,
              }
            : null);

    const nextTopic =
        next ||
        (currentIndex >= 0 &&
        currentIndex < databaseTopics.length - 1
            ? {
                  title: databaseTopics[currentIndex + 1].title,
                  path: `/dbms/${databaseTopics[currentIndex + 1].id}`,
              }
            : null);

    return (
        <div className="min-h-screen bg-[#05070D] text-[#EDEFF7]">

            {/* ================= NAVBAR ================= */}

            <DatabaseNavbar />

            {/* ================= MAIN ================= */}

            <main className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 py-6 sm:py-10 lg:py-12">

                {/* ================= BACK ================= */}

                <button
                    type="button"
                    onClick={() => navigate("/dbms")}
                    className="group inline-flex items-center gap-2 mb-7 text-sm text-[#7F899F] hover:text-cyan-400 transition-all duration-300"
                >
                    <span className="group-hover:-translate-x-1 transition-transform duration-300">
                        ←
                    </span>

                    Back to DBMS
                </button>

                {/* ================= HERO ================= */}

                <header className="relative overflow-hidden rounded-3xl border border-[#1D2740] bg-gradient-to-br from-[#0E152A] via-[#0A1020] to-[#090C16] p-6 sm:p-8 md:p-10 mb-8">

                    {/* Decorative glow */}

                    <div className="absolute -top-32 -right-32 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

                    <div className="absolute -bottom-32 -left-32 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

                    <div className="relative">

                        {/* Category */}

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 text-cyan-300 text-[10px] sm:text-xs font-semibold tracking-wider uppercase">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            {category}
                        </div>

                        {/* Title */}

                        <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                            {title}
                        </h1>

                        {/* Description */}

                        <p className="mt-4 max-w-5xl text-sm sm:text-base lg:text-lg text-[#8E98AE] leading-7">
                            {description}
                        </p>

                        {/* Metadata */}

                        <div className="mt-6 flex flex-wrap gap-3">

                            <span className="px-3 py-1.5 rounded-lg border border-[#27324D] bg-[#11182B] text-xs text-[#8E98AE]">
                                📚 Learning Topic
                            </span>

                            {currentTopic?.free && (
                                <span className="px-3 py-1.5 rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-xs text-emerald-300">
                                    ✓ Free
                                </span>
                            )}

                            {currentIndex >= 0 && (
                                <span className="px-3 py-1.5 rounded-lg border border-[#27324D] bg-[#11182B] text-xs text-[#8E98AE]">
                                    Topic {currentIndex + 1} of{" "}
                                    {databaseTopics.length}
                                </span>
                            )}

                        </div>
                    </div>
                </header>

                {/* ================= LESSON CONTENT ================= */}

                <div className="w-full">

                    {/* Small section label */}

                    <div className="flex items-center gap-3 mb-6">
                        <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-violet-400 font-semibold whitespace-nowrap">
                            Topic Lesson
                        </span>

                        <div className="h-px flex-1 bg-[#1D2740]" />
                    </div>

                    {/* Current topic only */}

                    {children}

                </div>

                {/* ================= NAVIGATION ================= */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">

                    {/* Previous */}

                    {previousTopic ? (
                        <button
                            type="button"
                            onClick={() =>
                                navigate(previousTopic.path)
                            }
                            className="group text-left p-5 rounded-2xl border border-[#1D2740] bg-[#0B1020] hover:bg-[#11182A] hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <span className="text-[10px] uppercase tracking-wider text-[#596278]">
                                ← Previous Topic
                            </span>

                            <p className="mt-2 text-sm sm:text-base font-semibold text-[#EDEFF7] group-hover:text-cyan-300 transition-colors">
                                {previousTopic.title}
                            </p>
                        </button>
                    ) : (
                        <div />
                    )}

                    {/* Next */}

                    {nextTopic ? (
                        <button
                            type="button"
                            onClick={() =>
                                navigate(nextTopic.path)
                            }
                            className="group text-right p-5 rounded-2xl border border-[#1D2740] bg-[#0B1020] hover:bg-[#11182A] hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300"
                        >
                            <span className="text-[10px] uppercase tracking-wider text-[#596278]">
                                Next Topic →
                            </span>

                            <p className="mt-2 text-sm sm:text-base font-semibold text-[#EDEFF7] group-hover:text-cyan-300 transition-colors">
                                {nextTopic.title}
                            </p>
                        </button>
                    ) : (
                        <div />
                    )}

                </div>

            </main>
        </div>
    );
}

export { Section };
export default DatabaseTopicPage;