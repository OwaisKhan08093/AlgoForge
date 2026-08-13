import { useState } from "react";

import DatabaseTopicPage, {
    Section,
} from "../DatabaseTopicPage";


/* =========================================================
   INTERACTIVE ARCHITECTURE DATA
========================================================= */

const architectureTypes = {
    one: {
        title: "1-Tier Architecture",
        short: "Single-tier",
        description:
            "In 1-Tier architecture, the user interface, application logic and database are generally present in the same system or environment. The user directly interacts with the database application.",
        example:
            "A developer using a local database application such as SQLite while developing a small application.",
        flow: ["User", "Application + DBMS", "Database"],
        advantages: [
            "Simple to develop",
            "Easy to understand",
            "Suitable for small applications",
        ],
        limitations: [
            "Limited scalability",
            "Poor separation of responsibilities",
            "Not ideal for many users",
        ],
    },

    two: {
        title: "2-Tier Architecture",
        short: "Client-Server",
        description:
            "In 2-Tier architecture, the client application communicates directly with a database server. The client contains the presentation and some application logic, while the database server manages the database.",
        example:
            "A desktop college application directly connecting to a MySQL database server.",
        flow: ["Client", "Database Server", "Database"],
        advantages: [
            "Simple client-server model",
            "Better than a single-tier system",
            "Easy to implement for small and medium systems",
        ],
        limitations: [
            "Client may contain too much logic",
            "Scaling many clients can become difficult",
            "Database server can become heavily loaded",
        ],
    },

    three: {
        title: "3-Tier Architecture",
        short: "Presentation + Application + Database",
        description:
            "In 3-Tier architecture, the application is divided into three logical layers: presentation layer, application/business layer and database layer. This separation improves security, maintainability and scalability.",
        example:
            "A college portal where the browser communicates with a backend server, and the backend communicates with MySQL.",
        flow: [
            "Client / UI",
            "Application Server",
            "Database Server",
        ],
        advantages: [
            "Better security",
            "Highly maintainable",
            "Better scalability",
            "Clear separation of responsibilities",
        ],
        limitations: [
            "More complex",
            "Requires more infrastructure",
            "More components need to be managed",
        ],
    },
};


/* =========================================================
   INTERACTIVE ARCHITECTURE VISUALIZER
========================================================= */

function ArchitectureVisualizer() {
    const [active, setActive] = useState("three");

    const data = architectureTypes[active];

    return (
        <div className="mt-7 rounded-3xl border border-cyan-500/20 bg-[#0B1020] p-5 sm:p-7">

            {/* SELECTOR */}

            <div className="flex flex-wrap justify-center gap-3">

                {Object.entries(architectureTypes).map(
                    ([key, item]) => (
                        <button
                            key={key}
                            onClick={() => setActive(key)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                                active === key
                                    ? "bg-cyan-500/10 border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/10"
                                    : "bg-[#11182B] border-[#27324D] text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30"
                            }`}
                        >
                            {item.title}
                        </button>
                    )
                )}

            </div>


            {/* TITLE */}

            <div className="mt-8 text-center">

                <span className="text-xs uppercase tracking-[0.2em] text-cyan-400">
                    Interactive Architecture
                </span>

                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                    {data.title}
                </h3>

                <p className="mt-3 max-w-3xl mx-auto text-sm text-slate-400 leading-7">
                    {data.description}
                </p>

            </div>


            {/* FLOW */}

            <div className="mt-8 flex flex-col lg:flex-row items-center justify-center gap-3">

                {data.flow.map((item, index) => (
                    <div
                        key={item}
                        className="flex flex-col lg:flex-row items-center gap-3"
                    >

                        <div className="w-full sm:w-[190px] min-h-[90px] rounded-2xl border border-cyan-500/25 bg-cyan-500/5 flex flex-col items-center justify-center text-center p-4">

                            <span className="text-xs text-cyan-400">
                                Layer {index + 1}
                            </span>

                            <p className="mt-2 font-bold text-white">
                                {item}
                            </p>

                        </div>

                        {index < data.flow.length - 1 && (
                            <span className="text-cyan-400 text-2xl rotate-90 lg:rotate-0">
                                →
                            </span>
                        )}

                    </div>
                ))}

            </div>


            {/* EXAMPLE */}

            <div className="mt-7 p-5 rounded-2xl bg-[#11182B] border border-[#27324D]">

                <p className="text-xs uppercase tracking-wider text-slate-500">
                    Real-World Example
                </p>

                <p className="mt-2 text-sm text-slate-300 leading-6">
                    {data.example}
                </p>

            </div>


            {/* ADVANTAGES / LIMITATIONS */}

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">

                    <h4 className="font-bold text-emerald-300">
                        ✓ Advantages
                    </h4>

                    <ul className="mt-4 space-y-2">

                        {data.advantages.map((item) => (
                            <li
                                key={item}
                                className="text-sm text-slate-400"
                            >
                                • {item}
                            </li>
                        ))}

                    </ul>

                </div>


                <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/20">

                    <h4 className="font-bold text-red-300">
                        ⚠ Limitations
                    </h4>

                    <ul className="mt-4 space-y-2">

                        {data.limitations.map((item) => (
                            <li
                                key={item}
                                className="text-sm text-slate-400"
                            >
                                • {item}
                            </li>
                        ))}

                    </ul>

                </div>

            </div>

        </div>
    );
}


/* =========================================================
   THREE SCHEMA INTERACTIVE VISUALIZER
========================================================= */

function ThreeSchemaVisualizer() {

    const [active, setActive] = useState("external");

    const levels = {
        external: {
            title: "External Level",
            subtitle: "View Level",
            description:
                "This level represents the portion of the database visible to a particular user or application.",
            example:
                "A student may see marks and attendance while a faculty member may see student records and course information.",
        },

        conceptual: {
            title: "Conceptual Level",
            subtitle: "Logical Level",
            description:
                "This level describes the overall logical structure of the entire database, including entities, relationships and constraints.",
            example:
                "Student, Course, Teacher and Enrollment relationships are represented at this level.",
        },

        internal: {
            title: "Internal Level",
            subtitle: "Physical Level",
            description:
                "This level describes how database information is actually stored and accessed using physical storage structures.",
            example:
                "Files, pages, indexes and storage structures are handled at this level.",
        },
    };

    const current = levels[active];

    return (
        <div className="mt-7 rounded-3xl border border-violet-500/20 bg-violet-500/5 p-5 sm:p-7">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

                {Object.entries(levels).map(([key, level]) => (
                    <button
                        key={key}
                        onClick={() => setActive(key)}
                        className={`p-5 rounded-2xl border text-left transition-all duration-300 ${
                            active === key
                                ? "border-violet-400 bg-violet-500/10"
                                : "border-[#27324D] bg-[#11182B] hover:border-violet-500/30"
                        }`}
                    >

                        <span className="text-xs uppercase tracking-wider text-violet-400">
                            {level.subtitle}
                        </span>

                        <h3 className="mt-2 font-bold text-white">
                            {level.title}
                        </h3>

                    </button>
                ))}

            </div>


            <div className="mt-6 p-6 rounded-2xl bg-[#0B1020] border border-[#27324D]">

                <p className="text-xs uppercase tracking-wider text-violet-400">
                    Selected Level
                </p>

                <h3 className="mt-2 text-xl font-bold text-white">
                    {current.title}
                </h3>

                <p className="mt-4 text-sm text-slate-400 leading-7">
                    {current.description}
                </p>

                <div className="mt-5 p-4 rounded-xl bg-violet-500/5 border border-violet-500/20">

                    <p className="text-xs text-slate-500">
                        Example
                    </p>

                    <p className="mt-2 text-sm text-violet-300 leading-6">
                        {current.example}
                    </p>

                </div>

            </div>

        </div>
    );
}


/* =========================================================
   MAIN PAGE
========================================================= */

function DBMSArchitecture() {

    return (
        <DatabaseTopicPage
            title="DBMS Architecture"
            category="DBMS Fundamentals"
            description="Understand how a DBMS is structured and how users, applications, database servers and storage interact. Learn 1-Tier, 2-Tier and 3-Tier architectures, the three-schema architecture, data abstraction and data independence."

            previous={{
                title: "Introduction to DBMS",
                path: "/dbms/introduction",
            }}

            next={{
                title: "ER Model",
                path: "/dbms/er-model",
            }}
        >


            {/* =====================================================
                1. WHAT IS DBMS ARCHITECTURE
            ====================================================== */}

            <Section title="1. What is DBMS Architecture?">

                <p>
                    <strong className="text-white">
                        DBMS Architecture
                    </strong>{" "}
                    describes the overall structure of a database system
                    and explains how users, applications, DBMS software,
                    database servers and stored data interact with each
                    other.
                </p>

                <p className="mt-4">
                    Architecture helps us understand where different
                    responsibilities are handled and how a request travels
                    from a user to the database and back.
                </p>


                <div className="mt-7 p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">

                    <p className="font-bold text-cyan-300">
                        🧠 Simple Idea
                    </p>

                    <p className="mt-3 text-sm text-slate-300 leading-7">
                        Think of DBMS architecture as the blueprint of a
                        database system. It tells us which component talks
                        to which component and where different database
                        responsibilities are performed.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                2. WHY ARCHITECTURE
            ====================================================== */}

            <Section title="2. Why Do We Need DBMS Architecture?">

                <p>
                    A database system may have thousands or millions of
                    users, applications and records. Without a proper
                    architecture, managing such a system becomes difficult.
                </p>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">

                    {[
                        [
                            "Separation of Responsibilities",
                            "Different layers can handle different tasks.",
                            "The UI handles presentation while the database handles storage."
                        ],
                        [
                            "Security",
                            "Sensitive database operations can be protected behind an application layer.",
                            "Users do not need direct access to database storage."
                        ],
                        [
                            "Scalability",
                            "Applications can support many users by separating responsibilities.",
                            "Web applications can use multiple application servers."
                        ],
                        [
                            "Maintainability",
                            "Individual layers can be modified more easily.",
                            "Changing UI design does not necessarily require changing database storage."
                        ],
                        [
                            "Performance",
                            "Different components can be optimized for their specific responsibilities.",
                            "Database indexes can improve retrieval without changing the UI."
                        ],
                        [
                            "Data Independence",
                            "Changes at lower levels can be isolated from higher levels.",
                            "Storage changes can occur without rewriting the complete application."
                        ],
                    ].map(([title, description, example]) => (

                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="font-bold text-cyan-300">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <div className="mt-4 p-3 rounded-xl bg-[#0B1020] border border-[#202A43]">

                                <p className="text-xs text-slate-500">
                                    Example
                                </p>

                                <p className="mt-1 text-sm text-slate-300">
                                    {example}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                3. BASIC DBMS ARCHITECTURE FLOW
            ====================================================== */}

            <Section title="3. Basic DBMS Request Flow">

                <p>
                    A database request usually begins with a user action.
                    The request is processed by an application and DBMS,
                    and the required data is finally retrieved from the
                    database.
                </p>


                <div className="mt-7 flex flex-col lg:flex-row items-center justify-center gap-3">

                    {[
                        ["👤", "User", "Requests information"],
                        ["🌐", "Application", "Receives the request"],
                        ["⚙️", "DBMS", "Processes the request"],
                        ["🗄️", "Database", "Stores the data"],
                        ["📄", "Result", "Returned to user"],
                    ].map(([icon, title, description], index) => (

                        <div
                            key={title}
                            className="flex flex-col lg:flex-row items-center gap-3"
                        >

                            <div className="w-full sm:w-[160px] p-5 text-center rounded-2xl bg-[#11182B] border border-[#27324D]">

                                <div className="text-3xl">
                                    {icon}
                                </div>

                                <h3 className="mt-3 font-bold text-white">
                                    {title}
                                </h3>

                                <p className="mt-2 text-xs text-slate-500">
                                    {description}
                                </p>

                            </div>

                            {index < 4 && (
                                <span className="text-cyan-400 text-xl rotate-90 lg:rotate-0">
                                    →
                                </span>
                            )}

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                4. 1 2 3 TIER INTERACTIVE
            ====================================================== */}

            <Section title="4. 1-Tier, 2-Tier and 3-Tier Architecture">

                <p>
                    DBMS applications can be organized into different tiers
                    depending on how the user interface, application logic
                    and database are separated.
                </p>

                <ArchitectureVisualizer />

            </Section>


            {/* =====================================================
                5. 1-TIER
            ====================================================== */}

            <Section title="5. 1-Tier Architecture">

                <p>
                    In <strong className="text-white">1-Tier architecture</strong>,
                    the user, application and database are generally part
                    of the same environment.
                </p>

                <div className="mt-7 p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                        <div className="px-6 py-4 rounded-xl bg-violet-500/10 border border-violet-500/25 text-violet-300">
                            User
                        </div>

                        <span className="text-cyan-400">
                            →
                        </span>

                        <div className="px-6 py-4 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                            Application + DBMS
                        </div>

                        <span className="text-cyan-400">
                            →
                        </span>

                        <div className="px-6 py-4 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-300">
                            Database
                        </div>

                    </div>

                </div>


                <h3 className="mt-7 text-lg font-bold text-cyan-300">
                    Example
                </h3>

                <p className="mt-3">
                    A developer may build and test a small application
                    using SQLite on the same computer. The application,
                    database engine and database file are all located
                    locally.
                </p>


                <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">

                    <p className="font-bold text-amber-300">
                        ⚠ Important
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        1-Tier architecture is simple, but it is not ideal
                        for large multi-user applications.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                6. 2-TIER
            ====================================================== */}

            <Section title="6. 2-Tier Architecture">

                <p>
                    In <strong className="text-white">2-Tier architecture</strong>,
                    the client directly communicates with the database
                    server.
                </p>

                <div className="mt-7 p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

                        <div className="px-6 py-4 rounded-xl bg-violet-500/10 border border-violet-500/25 text-violet-300">
                            Client
                        </div>

                        <span className="text-cyan-400">
                            →
                        </span>

                        <div className="px-6 py-4 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-300">
                            Database Server
                        </div>

                        <span className="text-cyan-400">
                            →
                        </span>

                        <div className="px-6 py-4 rounded-xl bg-blue-500/10 border border-blue-500/25 text-blue-300">
                            Database
                        </div>

                    </div>

                </div>


                <h3 className="mt-7 text-lg font-bold text-cyan-300">
                    Example — College Desktop Application
                </h3>

                <p className="mt-3">
                    Imagine a desktop application installed on faculty
                    computers. The application directly connects to a
                    central MySQL server to retrieve or update student
                    records.
                </p>


                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">

                        <h3 className="font-bold text-emerald-300">
                            Advantages
                        </h3>

                        <ul className="mt-3 space-y-2 text-sm text-slate-400">

                            <li>• Simple client-server design</li>
                            <li>• Easy to implement</li>
                            <li>• Suitable for smaller systems</li>

                        </ul>

                    </div>


                    <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/20">

                        <h3 className="font-bold text-red-300">
                            Limitations
                        </h3>

                        <ul className="mt-3 space-y-2 text-sm text-slate-400">

                            <li>• Scaling can become difficult</li>
                            <li>• Client may contain too much logic</li>
                            <li>• Direct database access increases exposure</li>

                        </ul>

                    </div>

                </div>

            </Section>


            {/* =====================================================
                7. 3-TIER
            ====================================================== */}

            <Section title="7. 3-Tier Architecture">

                <p>
                    <strong className="text-white">
                        3-Tier architecture
                    </strong>{" "}
                    divides the system into three major layers:
                    presentation, application/business logic and database.
                </p>


                <div className="mt-7 space-y-3 max-w-3xl mx-auto">

                    <div className="p-6 text-center rounded-2xl bg-violet-500/10 border border-violet-500/25">

                        <p className="text-xs text-violet-300 uppercase">
                            Tier 1
                        </p>

                        <h3 className="mt-2 text-lg font-bold text-white">
                            Presentation Layer
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            User interface — browser, mobile app or desktop UI
                        </p>

                    </div>


                    <div className="text-center text-cyan-400 text-xl">
                        ↓
                    </div>


                    <div className="p-6 text-center rounded-2xl bg-cyan-500/10 border border-cyan-500/25">

                        <p className="text-xs text-cyan-300 uppercase">
                            Tier 2
                        </p>

                        <h3 className="mt-2 text-lg font-bold text-white">
                            Application / Business Layer
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Business rules, authentication and application logic
                        </p>

                    </div>


                    <div className="text-center text-cyan-400 text-xl">
                        ↓
                    </div>


                    <div className="p-6 text-center rounded-2xl bg-blue-500/10 border border-blue-500/25">

                        <p className="text-xs text-blue-300 uppercase">
                            Tier 3
                        </p>

                        <h3 className="mt-2 text-lg font-bold text-white">
                            Database Layer
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            DBMS, database server and stored data
                        </p>

                    </div>

                </div>


                <div className="mt-7 p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">

                    <p className="font-bold text-cyan-300">
                        🌐 Real-World Example — College Portal
                    </p>

                    <p className="mt-3 text-sm text-slate-300 leading-7">
                        Student opens the college website → React/HTML
                        interface sends a request → backend server validates
                        the request → backend communicates with MySQL →
                        database returns marks → backend sends the result
                        to the browser.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                8. COMPARISON
            ====================================================== */}

            <Section title="8. 1-Tier vs 2-Tier vs 3-Tier">

                <div className="mt-6 overflow-x-auto rounded-2xl border border-[#27324D]">

                    <table className="w-full min-w-[850px] text-sm">

                        <thead>

                            <tr className="bg-[#151D32]">

                                <th className="p-4 text-left text-cyan-300">
                                    Feature
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    1-Tier
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    2-Tier
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    3-Tier
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {[
                                [
                                    "Layers",
                                    "Single environment",
                                    "Client + Server",
                                    "Presentation + Application + Database",
                                ],
                                [
                                    "Database Access",
                                    "Local/direct",
                                    "Client directly accesses DB",
                                    "Application server accesses DB",
                                ],
                                [
                                    "Security",
                                    "Lower",
                                    "Moderate",
                                    "Higher",
                                ],
                                [
                                    "Scalability",
                                    "Low",
                                    "Moderate",
                                    "High",
                                ],
                                [
                                    "Complexity",
                                    "Low",
                                    "Medium",
                                    "Higher",
                                ],
                                [
                                    "Typical Use",
                                    "Small/local applications",
                                    "Desktop client-server systems",
                                    "Web and enterprise systems",
                                ],
                            ].map(([feature, one, two, three]) => (

                                <tr
                                    key={feature}
                                    className="border-t border-[#27324D]"
                                >

                                    <td className="p-4 font-semibold text-white">
                                        {feature}
                                    </td>

                                    <td className="p-4 text-slate-400">
                                        {one}
                                    </td>

                                    <td className="p-4 text-slate-400">
                                        {two}
                                    </td>

                                    <td className="p-4 text-slate-300">
                                        {three}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </Section>


            {/* =====================================================
                9. THREE SCHEMA
            ====================================================== */}

            <Section title="9. Three-Schema Architecture">

                <p>
                    The three-schema architecture is a fundamental DBMS
                    architecture used to separate user views, logical
                    database structure and physical storage details.
                </p>

                <div className="mt-7 p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                    <div className="max-w-2xl mx-auto space-y-3">

                        <div className="p-5 text-center rounded-xl bg-violet-500/10 border border-violet-500/25">

                            <p className="font-bold text-violet-300">
                                External Schema
                            </p>

                            <p className="mt-2 text-xs text-slate-500">
                                User-specific views
                            </p>

                        </div>

                        <div className="text-center text-cyan-400 text-xl">
                            ↓
                        </div>

                        <div className="p-5 text-center rounded-xl bg-cyan-500/10 border border-cyan-500/25">

                            <p className="font-bold text-cyan-300">
                                Conceptual Schema
                            </p>

                            <p className="mt-2 text-xs text-slate-500">
                                Complete logical structure
                            </p>

                        </div>

                        <div className="text-center text-cyan-400 text-xl">
                            ↓
                        </div>

                        <div className="p-5 text-center rounded-xl bg-blue-500/10 border border-blue-500/25">

                            <p className="font-bold text-blue-300">
                                Internal Schema
                            </p>

                            <p className="mt-2 text-xs text-slate-500">
                                Physical storage structure
                            </p>

                        </div>

                    </div>

                </div>


                <ThreeSchemaVisualizer />

            </Section>


            {/* =====================================================
                10. EXTERNAL LEVEL
            ====================================================== */}

            <Section title="10. External / View Level">

                <p>
                    The <strong className="text-white">
                        external level
                    </strong>{" "}
                    describes how individual users or groups of users see
                    the database.
                </p>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">

                    {[
                        [
                            "🎓 Student",
                            "Name, subjects, marks, attendance",
                        ],
                        [
                            "👨‍🏫 Faculty",
                            "Students, courses, attendance and marks",
                        ],
                        [
                            "💰 Accountant",
                            "Fees, payments and financial information",
                        ],
                    ].map(([title, description]) => (

                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="font-bold text-violet-300">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400">
                                {description}
                            </p>

                        </div>

                    ))}

                </div>


                <div className="mt-6 p-5 rounded-xl bg-violet-500/5 border border-violet-500/20">

                    <p className="font-bold text-violet-300">
                        🔐 Security Benefit
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        A user does not necessarily need to see the complete
                        database. Different users can receive different views.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                11. CONCEPTUAL
            ====================================================== */}

            <Section title="11. Conceptual / Logical Level">

                <p>
                    The conceptual level describes the complete logical
                    structure of the database. It hides physical storage
                    details while describing entities, attributes,
                    relationships and constraints.
                </p>


                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4">

                    {[
                        ["Student", "Student ID, Name, Department"],
                        ["Course", "Course ID, Course Name"],
                        ["Enrollment", "Student-Course relationship"],
                    ].map(([title, description]) => (

                        <div
                            key={title}
                            className="p-5 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 text-center"
                        >

                            <h3 className="font-bold text-cyan-300">
                                {title}
                            </h3>

                            <p className="mt-3 text-xs text-slate-500">
                                {description}
                            </p>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                12. INTERNAL
            ====================================================== */}

            <Section title="12. Internal / Physical Level">

                <p>
                    The internal level describes how information is actually
                    stored inside the computer system.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                    {[
                        ["📄", "Files", "Physical database files"],
                        ["📦", "Pages", "Units of database storage"],
                        ["🔎", "Indexes", "Structures that help retrieval"],
                        ["💾", "Storage", "Disk or SSD storage"],
                    ].map(([icon, title, description]) => (

                        <div
                            key={title}
                            className="p-5 rounded-2xl bg-[#11182B] border border-[#27324D] text-center"
                        >

                            <div className="text-3xl">
                                {icon}
                            </div>

                            <h3 className="mt-3 font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-2 text-xs text-slate-500">
                                {description}
                            </p>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                13. DATA ABSTRACTION
            ====================================================== */}

            <Section title="13. Data Abstraction">

                <p>
                    <strong className="text-white">
                        Data abstraction
                    </strong>{" "}
                    means hiding unnecessary implementation details and
                    presenting only the information required by a user.
                </p>


                <div className="mt-7 space-y-4">

                    {[
                        [
                            "LEVEL 1",
                            "External Level",
                            "Users see only the part of the database relevant to them.",
                            "A student sees marks but does not see database storage details.",
                            "bg-violet-500/5 border-violet-500/20 text-violet-300",
                        ],
                        [
                            "LEVEL 2",
                            "Conceptual Level",
                            "Describes the complete logical organization of the database.",
                            "Student, Course and Enrollment relationships.",
                            "bg-cyan-500/5 border-cyan-500/20 text-cyan-300",
                        ],
                        [
                            "LEVEL 3",
                            "Internal Level",
                            "Describes how information is physically stored.",
                            "Files, pages, indexes and storage structures.",
                            "bg-blue-500/5 border-blue-500/20 text-blue-300",
                        ],
                    ].map(([level, title, description, example, styles]) => (

                        <div
                            key={title}
                            className={`p-6 rounded-2xl border ${styles}`}
                        >

                            <span className="text-xs font-bold">
                                {level}
                            </span>

                            <h3 className="mt-2 text-lg font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <p className="mt-3 text-xs">
                                Example: {example}
                            </p>

                        </div>

                    ))}

                </div>


                <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">

                    <p className="font-bold text-amber-300">
                        🧠 Memory Trick
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        External = What the user sees
                        <br />
                        Conceptual = What the database logically contains
                        <br />
                        Internal = How the database physically stores it
                    </p>

                </div>

            </Section>


            {/* =====================================================
                14. DATA INDEPENDENCE
            ====================================================== */}

            <Section title="14. Data Independence">

                <p>
                    Data independence is the ability to change the schema at
                    one level without requiring corresponding changes at a
                    higher level.
                </p>


                <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-5">

                    <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20">

                        <h3 className="text-xl font-bold text-blue-300">
                            Physical Data Independence
                        </h3>

                        <p className="mt-3 text-sm text-slate-400 leading-7">
                            It is the ability to change the internal or
                            physical storage level without requiring changes
                            to the conceptual schema.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020]">

                            <p className="text-xs text-slate-500">
                                Example
                            </p>

                            <p className="mt-2 text-sm text-slate-300">
                                Changing the physical storage organization
                                or adding an index while keeping the logical
                                database structure unchanged.
                            </p>

                        </div>

                    </div>


                    <div className="p-6 rounded-2xl bg-violet-500/5 border border-violet-500/20">

                        <h3 className="text-xl font-bold text-violet-300">
                            Logical Data Independence
                        </h3>

                        <p className="mt-3 text-sm text-slate-400 leading-7">
                            It is the ability to change the conceptual schema
                            without requiring changes to external views.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020]">

                            <p className="text-xs text-slate-500">
                                Example
                            </p>

                            <p className="mt-2 text-sm text-slate-300">
                                Adding a new attribute to the logical database
                                structure without changing every existing
                                user view.
                            </p>

                        </div>

                    </div>

                </div>


                <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">

                    <p className="font-bold text-amber-300">
                        🎯 GATE / Exam Point
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        Physical data independence is generally easier to
                        achieve than logical data independence.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                15. CLIENT SERVER
            ====================================================== */}

            <Section title="15. Client-Server Architecture">

                <p>
                    In a client-server database system, the client sends
                    requests while the server provides database services.
                </p>


                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div className="p-6 rounded-2xl bg-violet-500/5 border border-violet-500/20">

                        <h3 className="text-lg font-bold text-violet-300">
                            Client
                        </h3>

                        <ul className="mt-4 space-y-2 text-sm text-slate-400">

                            <li>• User interface</li>
                            <li>• Sends requests</li>
                            <li>• Displays results</li>
                            <li>• May contain application logic</li>

                        </ul>

                    </div>


                    <div className="p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">

                        <h3 className="text-lg font-bold text-cyan-300">
                            Server
                        </h3>

                        <ul className="mt-4 space-y-2 text-sm text-slate-400">

                            <li>• Processes database requests</li>
                            <li>• Manages database</li>
                            <li>• Provides security mechanisms</li>
                            <li>• Returns required results</li>

                        </ul>

                    </div>

                </div>


                <div className="mt-7 p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                    <p className="font-bold text-cyan-300">
                        Example
                    </p>

                    <p className="mt-3 text-sm text-slate-300 leading-7">
                        A desktop application running on a faculty computer
                        acts as the client. It sends a query to the database
                        server, which processes the request and returns the
                        required student records.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                16. DBMS COMPONENTS
            ====================================================== */}

            <Section title="16. Important DBMS Components">

                <p>
                    Several DBMS components work together to process queries,
                    manage storage, maintain transactions and protect data.
                </p>


                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                        [
                            "Query Processor",
                            "Interprets queries and determines how they should be executed.",
                            "Processes a request to find CSE students with marks above 80."
                        ],
                        [
                            "Storage Manager",
                            "Manages interaction between the database and physical storage.",
                            "Helps locate required database data."
                        ],
                        [
                            "Buffer Manager",
                            "Manages data pages between memory and secondary storage.",
                            "Loads required database pages into memory."
                        ],
                        [
                            "Transaction Manager",
                            "Helps maintain correct behavior for database transactions.",
                            "Ensures a bank transfer does not leave inconsistent data."
                        ],
                        [
                            "Authorization Manager",
                            "Controls which users can perform specific operations.",
                            "A student may read marks but cannot modify them."
                        ],
                        [
                            "Recovery Manager",
                            "Helps restore the database after failures.",
                            "Restores database state after a crash."
                        ],
                    ].map(([title, description, example]) => (

                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="text-lg font-bold text-cyan-300">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <div className="mt-4 p-4 rounded-xl bg-[#0B1020] border border-[#202A43]">

                                <p className="text-xs text-slate-500">
                                    Example
                                </p>

                                <p className="mt-1 text-sm text-slate-300">
                                    {example}
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                17. REAL WORLD ARCHITECTURE
            ====================================================== */}

            <Section title="17. Real-World 3-Tier Architecture Example">

                <p>
                    Most modern web applications can be understood using a
                    3-Tier architecture model.
                </p>


                <div className="mt-7 space-y-3">

                    <div className="p-6 rounded-2xl bg-violet-500/10 border border-violet-500/25">

                        <p className="text-xs text-violet-300">
                            TIER 1 — PRESENTATION
                        </p>

                        <h3 className="mt-2 font-bold text-white">
                            React / HTML / CSS / Mobile App
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Displays the user interface and collects input.
                        </p>

                    </div>


                    <div className="text-center text-cyan-400 text-xl">
                        ↓ HTTP Request
                    </div>


                    <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/25">

                        <p className="text-xs text-cyan-300">
                            TIER 2 — APPLICATION
                        </p>

                        <h3 className="mt-2 font-bold text-white">
                            Node.js / Express / Java / Python Backend
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Applies business logic, validates requests and
                            communicates with the database.
                        </p>

                    </div>


                    <div className="text-center text-cyan-400 text-xl">
                        ↓ Database Query
                    </div>


                    <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/25">

                        <p className="text-xs text-blue-300">
                            TIER 3 — DATABASE
                        </p>

                        <h3 className="mt-2 font-bold text-white">
                            MySQL / PostgreSQL / Other DBMS
                        </h3>

                        <p className="mt-2 text-sm text-slate-400">
                            Stores and retrieves the application's data.
                        </p>

                    </div>

                </div>


                <div className="mt-7 p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/20">

                    <p className="font-bold text-emerald-300">
                        💡 Example
                    </p>

                    <p className="mt-2 text-sm text-slate-300 leading-7">
                        When you log into a college portal, the browser
                        sends your credentials to the backend. The backend
                        validates them and queries the database. The result
                        travels back through the backend to the browser.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                18. ARCHITECTURE VS THREE SCHEMA
            ====================================================== */}

            <Section title="18. Tier Architecture vs Three-Schema Architecture">

                <p>
                    These two concepts are frequently confused. They solve
                    different problems.
                </p>


                <div className="mt-7 overflow-x-auto rounded-2xl border border-[#27324D]">

                    <table className="w-full min-w-[800px] text-sm">

                        <thead>

                            <tr className="bg-[#151D32]">

                                <th className="p-4 text-left text-cyan-300">
                                    Concept
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    Main Purpose
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    Example
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {[
                                [
                                    "1/2/3-Tier Architecture",
                                    "Describes application/system organization",
                                    "Client → Backend → Database",
                                ],
                                [
                                    "Three-Schema Architecture",
                                    "Describes levels of database abstraction",
                                    "External → Conceptual → Internal",
                                ],
                                [
                                    "Tier Architecture",
                                    "Focuses on application components",
                                    "Presentation and application servers",
                                ],
                                [
                                    "Three-Schema",
                                    "Focuses on database views and storage",
                                    "User view and physical storage",
                                ],
                            ].map(([concept, purpose, example]) => (

                                <tr
                                    key={concept}
                                    className="border-t border-[#27324D]"
                                >

                                    <td className="p-4 font-semibold text-white">
                                        {concept}
                                    </td>

                                    <td className="p-4 text-slate-400">
                                        {purpose}
                                    </td>

                                    <td className="p-4 text-slate-300">
                                        {example}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>


                <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">

                    <p className="font-bold text-amber-300">
                        🎯 Exam Tip
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        Remember: Tier architecture describes system
                        components, while three-schema architecture describes
                        database abstraction levels.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                19. ARCHITECTURE SECURITY
            ====================================================== */}

            <Section title="19. How 3-Tier Architecture Improves Security">

                <p>
                    One important benefit of 3-Tier architecture is that
                    clients do not normally communicate directly with the
                    database.
                </p>


                <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-4">

                    {[
                        [
                            "🔐",
                            "Authentication",
                            "Application layer can verify user identity."
                        ],
                        [
                            "🛡️",
                            "Authorization",
                            "Backend can determine which operations a user may perform."
                        ],
                        [
                            "🚧",
                            "Database Isolation",
                            "Database credentials and storage details can remain behind the backend."
                        ],
                    ].map(([icon, title, description]) => (

                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <div className="text-3xl">
                                {icon}
                            </div>

                            <h3 className="mt-3 font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                20. ADVANTAGES
            ====================================================== */}

            <Section title="20. Advantages of DBMS Architecture">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                    {[
                        "Separation of responsibilities",
                        "Improved security",
                        "Better scalability",
                        "Easier maintenance",
                        "Data abstraction",
                        "Data independence",
                        "Better organization",
                        "Improved performance management",
                        "Flexible application design",
                    ].map((item) => (

                        <div
                            key={item}
                            className="p-5 rounded-xl bg-[#11182B] border border-[#27324D]"
                        >

                            <p className="font-semibold text-emerald-300">
                                ✓ {item}
                            </p>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                21. IMPORTANT EXAM POINTS
            ====================================================== */}

            <section className="mb-6 sm:mb-8 p-6 sm:p-8 rounded-2xl border border-cyan-500/25 bg-cyan-500/5">

                <div className="flex items-center gap-3 mb-6">

                    <span className="text-2xl">
                        🎯
                    </span>

                    <h2 className="text-xl sm:text-2xl font-bold text-cyan-300">
                        Important Exam & GATE Points
                    </h2>

                </div>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {[
                        "1-Tier architecture keeps major components in one environment.",
                        "2-Tier architecture follows a client-server model.",
                        "3-Tier architecture separates presentation, application and database layers.",
                        "3-Tier architecture generally provides better scalability and security.",
                        "Three-schema architecture contains external, conceptual and internal levels.",
                        "External level represents user-specific views.",
                        "Conceptual level represents the overall logical structure.",
                        "Internal level represents physical storage details.",
                        "Data abstraction hides unnecessary implementation details.",
                        "Physical data independence deals with changes at the internal level.",
                        "Logical data independence deals with changes at the conceptual level.",
                        "Physical data independence is generally easier to achieve.",
                        "Tier architecture and three-schema architecture are different concepts.",
                        "The application layer can provide security and business logic.",
                    ].map((point, index) => (

                        <div
                            key={index}
                            className="flex gap-3 p-4 rounded-xl bg-[#0B1020] border border-[#27324D]"
                        >

                            <span className="text-cyan-400 font-bold shrink-0">
                                {index + 1}.
                            </span>

                            <p className="text-sm text-slate-300 leading-6">
                                {point}
                            </p>

                        </div>

                    ))}

                </div>

            </section>


            {/* =====================================================
                22. COMMON MISTAKES
            ====================================================== */}

            <Section title="22. Common Mistakes Students Make">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                        [
                            "3-Tier ≠ Three-Schema",
                            "3-Tier describes application/system layers, while three-schema describes database abstraction levels."
                        ],
                        [
                            "External ≠ Application Layer",
                            "External schema is a database view, not the same thing as the presentation tier."
                        ],
                        [
                            "Internal ≠ Backend",
                            "Internal schema describes physical database storage, not application backend code."
                        ],
                        [
                            "2-Tier ≠ 2 Database Levels",
                            "Two-tier architecture means client and server components."
                        ],
                        [
                            "Logical Independence ≠ Physical Independence",
                            "Logical independence deals with conceptual changes; physical independence deals with internal storage changes."
                        ],
                    ].map(([title, explanation]) => (

                        <div
                            key={title}
                            className="p-5 rounded-xl bg-red-500/5 border border-red-500/20"
                        >

                            <p className="font-bold text-red-300">
                                ⚠️ {title}
                            </p>

                            <p className="mt-2 text-sm text-slate-400 leading-6">
                                {explanation}
                            </p>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                23. MEMORY TRICKS
            ====================================================== */}

            <section className="mb-6 sm:mb-8 p-6 sm:p-8 rounded-2xl border border-violet-500/25 bg-violet-500/5">

                <h2 className="text-xl sm:text-2xl font-bold text-violet-300">
                    🧠 Memory Tricks
                </h2>


                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">

                        <p className="font-bold text-white">
                            1-2-3 Tier
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            1 = Together
                            <br />
                            2 = Client + Server
                            <br />
                            3 = UI + Application + Database
                        </p>

                    </div>


                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">

                        <p className="font-bold text-white">
                            Three Schema
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            External → Conceptual → Internal
                        </p>

                    </div>


                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">

                        <p className="font-bold text-white">
                            Data Abstraction
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            User sees less → DBMS hides more details.
                        </p>

                    </div>


                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">

                        <p className="font-bold text-white">
                            Data Independence
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            Change lower level → higher level should remain
                            unaffected.
                        </p>

                    </div>

                </div>

            </section>


            {/* =====================================================
                24. QUICK REVISION
            ====================================================== */}

            <section className="mb-6 sm:mb-8 p-6 sm:p-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/5">

                <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
                    ⚡ Complete Quick Revision
                </h2>


                <div className="mt-6 overflow-x-auto">

                    <table className="w-full min-w-[800px] text-sm">

                        <thead>

                            <tr className="bg-[#0B1020]">

                                <th className="p-4 text-left text-emerald-300">
                                    Concept
                                </th>

                                <th className="p-4 text-left text-emerald-300">
                                    Meaning
                                </th>

                                <th className="p-4 text-left text-emerald-300">
                                    Example
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {[
                                [
                                    "1-Tier",
                                    "Single environment",
                                    "Local application",
                                ],
                                [
                                    "2-Tier",
                                    "Client + Database Server",
                                    "Desktop DB application",
                                ],
                                [
                                    "3-Tier",
                                    "Presentation + Application + Database",
                                    "College web portal",
                                ],
                                [
                                    "External",
                                    "User-specific view",
                                    "Student marks view",
                                ],
                                [
                                    "Conceptual",
                                    "Logical database structure",
                                    "Student-Course relationship",
                                ],
                                [
                                    "Internal",
                                    "Physical storage",
                                    "Files and indexes",
                                ],
                                [
                                    "Data Abstraction",
                                    "Hide unnecessary details",
                                    "User view",
                                ],
                                [
                                    "Physical Independence",
                                    "Change physical storage independently",
                                    "Change indexing/storage",
                                ],
                                [
                                    "Logical Independence",
                                    "Change conceptual structure independently",
                                    "Add logical attribute",
                                ],
                            ].map(([concept, meaning, example]) => (

                                <tr
                                    key={concept}
                                    className="border-t border-[#27324D]"
                                >

                                    <td className="p-4 font-semibold text-white">
                                        {concept}
                                    </td>

                                    <td className="p-4 text-slate-400">
                                        {meaning}
                                    </td>

                                    <td className="p-4 text-slate-500">
                                        {example}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </section>


            {/* =====================================================
                25. SELF CHECK
            ====================================================== */}

            <Section title="25. Self-Check Before Moving Forward">

                <p>
                    Before starting the ER Model, make sure you can answer
                    these questions without looking at your notes.
                </p>


                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">

                    {[
                        "What is DBMS architecture?",
                        "Why is DBMS architecture required?",
                        "What is 1-Tier architecture?",
                        "What is 2-Tier architecture?",
                        "What is 3-Tier architecture?",
                        "What is the difference between 2-Tier and 3-Tier?",
                        "What are the three levels of three-schema architecture?",
                        "What is the external level?",
                        "What is the conceptual level?",
                        "What is the internal level?",
                        "What is data abstraction?",
                        "What is physical data independence?",
                        "What is logical data independence?",
                        "Which type of data independence is easier to achieve?",
                        "What is the difference between tier architecture and three-schema architecture?",
                        "How does 3-Tier architecture improve security?",
                    ].map((question, index) => (

                        <div
                            key={index}
                            className="flex items-start gap-3 p-4 rounded-xl bg-[#11182B] border border-[#27324D] min-h-[72px]"
                        >

                            <span className="w-7 h-7 shrink-0 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 flex items-center justify-center text-xs font-bold">
                                {index + 1}
                            </span>

                            <p className="text-sm sm:text-base text-slate-300">
                                {question}
                            </p>

                        </div>

                    ))}

                </div>

            </Section>


            {/* =====================================================
                26. FINAL CONCEPT MAP
            ====================================================== */}

            <Section title="26. DBMS Architecture Concept Map">

                <div className="mt-7 max-w-3xl mx-auto space-y-3">

                    <div className="p-5 text-center rounded-xl bg-violet-500/10 border border-violet-500/25">

                        <p className="font-bold text-violet-300">
                            User / Client
                        </p>

                    </div>

                    <div className="text-center text-cyan-400">
                        ↓
                    </div>

                    <div className="p-5 text-center rounded-xl bg-cyan-500/10 border border-cyan-500/25">

                        <p className="font-bold text-cyan-300">
                            Presentation Layer
                        </p>

                    </div>

                    <div className="text-center text-cyan-400">
                        ↓
                    </div>

                    <div className="p-5 text-center rounded-xl bg-emerald-500/10 border border-emerald-500/25">

                        <p className="font-bold text-emerald-300">
                            Application / Business Layer
                        </p>

                    </div>

                    <div className="text-center text-cyan-400">
                        ↓
                    </div>

                    <div className="p-5 text-center rounded-xl bg-blue-500/10 border border-blue-500/25">

                        <p className="font-bold text-blue-300">
                            Database Layer
                        </p>

                    </div>

                    <div className="text-center text-cyan-400">
                        ↓
                    </div>

                    <div className="p-5 text-center rounded-xl bg-[#11182B] border border-[#27324D]">

                        <p className="font-bold text-white">
                            Physical Storage
                        </p>

                    </div>

                </div>

            </Section>


            {/* =====================================================
                COMPLETION
            ====================================================== */}

            <div className="mb-4 p-7 sm:p-9 rounded-2xl text-center border border-emerald-500/20 bg-emerald-500/5">

                <div className="text-3xl">
                    🎓
                </div>

                <h2 className="mt-3 text-xl sm:text-2xl font-bold text-emerald-300">
                    DBMS Architecture Complete
                </h2>

                <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-7">

                    You now understand 1-Tier, 2-Tier and 3-Tier
                    architectures, three-schema architecture, data
                    abstraction, data independence and how modern
                    applications communicate with databases.

                </p>

                <p className="mt-4 max-w-2xl mx-auto text-sm text-slate-400 leading-7">

                    You are now ready to learn how real-world entities,
                    attributes and relationships are represented using the

                    <span className="text-cyan-300 font-semibold">
                        {" "}Entity-Relationship Model.
                    </span>

                </p>

                <p className="mt-5 text-sm text-cyan-300">
                    Next → ER Model
                </p>

            </div>


        </DatabaseTopicPage>
    );
}

export default DBMSArchitecture;
