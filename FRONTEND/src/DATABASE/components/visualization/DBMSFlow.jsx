import { useState } from "react";

const steps = [
    {
        id: "user",
        icon: "👤",
        title: "User",
        description:
            "The user requests information or performs an operation through an application.",
        example: "Example: Omkar wants to see his DBMS marks.",
    },
    {
        id: "application",
        icon: "🌐",
        title: "Application",
        description:
            "The application receives the user's request and prepares a database request.",
        example: "Example: The college portal receives Omkar's request.",
    },
    {
        id: "query",
        icon: "🔎",
        title: "Query",
        description:
            "A database query describes what data needs to be retrieved or modified.",
        example: "Example: SELECT Name, Marks FROM Student WHERE ID = 101;",
    },
    {
        id: "dbms",
        icon: "⚙️",
        title: "DBMS",
        description:
            "The DBMS processes the request and manages communication with the database.",
        example:
            "Example: The DBMS determines how to retrieve Omkar's required record.",
    },
    {
        id: "database",
        icon: "🗄️",
        title: "Database",
        description:
            "The database contains the stored data required to answer the request.",
        example: "Example: Student records are stored in the database.",
    },
    {
        id: "result",
        icon: "📄",
        title: "Result",
        description:
            "The requested information is returned through the application to the user.",
        example: "Example: Omkar's name and marks are displayed.",
    },
];

function DBMSFlow() {
    const [activeStep, setActiveStep] = useState("user");

    const active = steps.find((step) => step.id === activeStep);

    return (
        <section className="my-10 rounded-3xl border border-cyan-500/20 bg-[#0B1020] p-5 sm:p-7 lg:p-9">

            {/* HEADER */}
            <div className="text-center max-w-3xl mx-auto">

                <span className="inline-flex items-center px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-semibold">
                    INTERACTIVE VISUALIZATION
                </span>

                <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-white">
                    How Does a DBMS Work?
                </h2>

                <p className="mt-3 text-sm sm:text-base text-slate-400 leading-7">
                    Follow the journey of a request from the user to the
                    database and back to the user.
                </p>

            </div>

            {/* FLOW */}
            <div className="mt-10">

                <div className="flex flex-col lg:flex-row items-center justify-center gap-3 lg:gap-2">

                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className="flex flex-col lg:flex-row items-center w-full lg:w-auto"
                        >

                            <button
                                onClick={() => setActiveStep(step.id)}
                                className={`
                                    w-full lg:w-[145px]
                                    min-h-[115px]
                                    p-4
                                    rounded-2xl
                                    border
                                    transition-all
                                    duration-200
                                    ${
                                        activeStep === step.id
                                            ? "border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10 scale-[1.02]"
                                            : "border-slate-700 bg-slate-900 hover:border-cyan-500/40 hover:bg-slate-800"
                                    }
                                `}
                            >

                                <div className="text-3xl">
                                    {step.icon}
                                </div>

                                <p
                                    className={`mt-2 font-bold ${
                                        activeStep === step.id
                                            ? "text-cyan-300"
                                            : "text-white"
                                    }`}
                                >
                                    {step.title}
                                </p>

                                <p className="mt-1 text-[11px] text-slate-500">
                                    Click to explore
                                </p>

                            </button>

                            {index < steps.length - 1 && (
                                <div className="flex items-center justify-center py-2 lg:px-2 lg:py-0">

                                    <span className="text-cyan-400 text-xl rotate-90 lg:rotate-0">
                                        →
                                    </span>

                                </div>
                            )}

                        </div>
                    ))}

                </div>

            </div>

            {/* ACTIVE EXPLANATION */}
            {active && (
                <div className="mt-8 max-w-4xl mx-auto">

                    <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 sm:p-7">

                        <div className="flex items-start gap-4">

                            <div className="w-12 h-12 shrink-0 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-2xl">
                                {active.icon}
                            </div>

                            <div>

                                <p className="text-xs uppercase tracking-widest text-cyan-400 font-bold">
                                    Step
                                </p>

                                <h3 className="mt-1 text-xl font-bold text-white">
                                    {active.title}
                                </h3>

                            </div>

                        </div>

                        <p className="mt-5 text-sm sm:text-base text-slate-300 leading-7">
                            {active.description}
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#070B16] border border-slate-800">

                            <p className="text-xs uppercase tracking-wider text-slate-500">
                                Example
                            </p>

                            <p className="mt-2 text-sm text-cyan-300 leading-6">
                                {active.example}
                            </p>

                        </div>

                    </div>

                </div>
            )}

            {/* FLOW SUMMARY */}
            <div className="mt-8 text-center">

                <p className="text-xs uppercase tracking-widest text-slate-500">
                    Remember the flow
                </p>

                <p className="mt-2 text-sm sm:text-base font-semibold text-slate-300">
                    User → Application → Query → DBMS → Database → Result
                </p>

            </div>

        </section>
    );
}

export default DBMSFlow;