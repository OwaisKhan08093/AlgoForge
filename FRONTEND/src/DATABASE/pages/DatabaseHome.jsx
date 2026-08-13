import { useNavigate } from "react-router-dom";

import DatabaseNavbar from "../components/DatabaseNavbar";
import DatabaseHero from "../components/DatabaseHero";
import DatabaseFeatureCard from "../components/DatabaseFeatureCard";
import DatabaseTopicCard from "../components/DatabaseTopicCard";

import databaseTopics from "../data/databaseTopics";

export default function DatabaseHome() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#05070D] text-[#EDEFF7]">

            {/* ================= NAVBAR ================= */}
            <DatabaseNavbar />

            {/* ================= HERO ================= */}
            <DatabaseHero />

            {/* ================= INTERACTIVE LABS ================= */}
            <section className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-14 sm:py-16">

                <div className="max-w-7xl mx-auto">

                    <div className="mb-8">
                        <p className="text-xs uppercase tracking-[0.2em] text-cyan-400 font-medium">
                            Learn by doing
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">
                            Interactive Database Labs
                        </h2>

                        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#6B7383] leading-6">
                            Don't just read about databases. Write queries,
                            visualize relationships, and understand what
                            happens inside a DBMS.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        <DatabaseFeatureCard
                            icon="🧪"
                            title="SQL Playground"
                            description="Write SQL queries and see the result instantly using an interactive sample database."
                            accent="#22D3EE"
                            onClick={() =>
                                navigate("/dbms/sql-playground")
                            }
                        />

                        <DatabaseFeatureCard
                            icon="🔗"
                            title="JOIN Visualizer"
                            description="Understand INNER, LEFT, RIGHT and FULL joins visually using connected tables."
                            accent="#60A5FA"
                            onClick={() =>
                                navigate("/dbms/join-visualizer")
                            }
                        />

                        <DatabaseFeatureCard
                            icon="📊"
                            title="Query Visualizer"
                            description="See how a SQL query moves through filtering, projection, joins and result generation."
                            accent="#A78BFA"
                            onClick={() =>
                                navigate("/dbms/query-visualizer")
                            }
                        />

                        <DatabaseFeatureCard
                            icon="🔄"
                            title="Normalization Lab"
                            description="Transform an unnormalized table step by step into 1NF, 2NF and 3NF."
                            accent="#F472B6"
                            onClick={() =>
                                navigate("/dbms/normalization-lab")
                            }
                        />

                        <DatabaseFeatureCard
                            icon="🌳"
                            title="Index Visualizer"
                            description="Understand how indexes and B+ trees reduce the amount of data a database needs to search."
                            accent="#34D399"
                            onClick={() =>
                                navigate("/dbms/index-visualizer")
                            }
                        />

                        <DatabaseFeatureCard
                            icon="🔐"
                            title="Transaction Simulator"
                            description="Explore ACID properties, concurrency problems and transaction behavior interactively."
                            accent="#FBBF24"
                            onClick={() =>
                                navigate("/dbms/transaction-simulator")
                            }
                        />

                    </div>
                </div>
            </section>

            {/* ================= TOPICS ================= */}
            <section
                id="dbms-topics"
                className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 pb-16"
            >
                <div className="max-w-7xl mx-auto">

                    <div className="mb-8">
                        <p className="text-xs uppercase tracking-[0.2em] text-violet-400 font-medium">
                            Structured roadmap
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold">
                            DBMS Topics
                        </h2>

                        <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#6B7383] leading-6">
                            Learn Database Management Systems from fundamentals
                            to SQL, normalization, transactions and indexing.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        {databaseTopics.map((topic) => (
                            <DatabaseTopicCard
                                key={topic.id}
                                title={topic.title}
                                description={topic.description}
                                level={
                                    topic.free
                                        ? "Easy"
                                        : "Medium"
                                }
                                path={`/dbms/${topic.id}`}
                            />
                        ))}

                    </div>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="border-t border-[#161B2E]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center">

                    <p className="text-sm text-[#6B7383]">
                        DBMS Crash Course
                    </p>

                    <p className="mt-1 text-xs text-[#454C60]">
                        Learn • Practice • Master
                    </p>

                </div>
            </footer>

        </div>
    );
}