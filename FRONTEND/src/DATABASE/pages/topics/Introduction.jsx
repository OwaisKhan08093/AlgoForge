


import DatabaseTopicPage, {
    Section,
} from "../DatabaseTopicPage";

import DBMSFlow from "../../components/visualization/DBMSFlow";



function Introduction() {
    return (
        <DatabaseTopicPage
            title="Introduction to DBMS"
            category="DBMS Fundamentals"
            description="Build a strong foundation in Database Management Systems. Learn what data, databases and DBMS are, why DBMS is required, how it works, its components, users, architectures, data models, abstraction, data independence and real-world applications."
            next={{
                title: "DBMS Architecture",
                path: "/dbms/dbms-architecture",
            }}
        >

            {/* =====================================================
                1. DATA
            ====================================================== */}

            <Section title="1. What is Data?">

                <p>
                    <strong className="text-white">Data</strong> refers
                    to raw facts, observations, measurements or values
                    that can be processed to obtain meaningful
                    information.
                </p>

                <p className="mt-4">
                    Data by itself may not provide complete meaning.
                    When data is processed, organized and interpreted,
                    it becomes useful information.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-7">

                    <div className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">📦</span>

                            <h3 className="text-lg font-bold text-cyan-300">
                                Raw Data
                            </h3>
                        </div>

                        <p className="mt-4 text-slate-300">
                            101, Omkar, CSE, 85, 102, Sara, IT, 91
                        </p>

                        <p className="mt-3 text-sm text-slate-500">
                            These are individual values without enough
                            context to understand the complete situation.
                        </p>

                    </div>

                    <div className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                        <div className="flex items-center gap-3">
                            <span className="text-2xl">💡</span>

                            <h3 className="text-lg font-bold text-emerald-300">
                                Information
                            </h3>
                        </div>

                        <p className="mt-4 text-slate-300">
                            Omkar is a CSE student who scored 85 marks.
                        </p>

                        <p className="mt-3 text-sm text-slate-500">
                            The raw values have been organized and
                            interpreted to produce meaningful information.
                        </p>

                    </div>

                </div>

                <div className="mt-6 p-5 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">

                    <p className="font-bold text-cyan-300">
                        ⭐ Remember
                    </p>

                    <p className="mt-2 text-slate-300">
                        Data = raw facts
                        <br />
                        Information = processed and meaningful data
                    </p>

                </div>

            </Section>


            {/* =====================================================
                2. DATABASE
            ====================================================== */}

            <Section title="2. What is a Database?">

                <p>
                    A <strong className="text-white">database</strong>
                    is an organized collection of related data that
                    can be stored, accessed, managed and updated
                    efficiently.
                </p>

                <p className="mt-4">
                    A database is designed so that applications and
                    users can retrieve required information without
                    manually searching through thousands of unrelated
                    files.
                </p>

                <h3 className="mt-7 text-lg font-bold text-cyan-300">
                    Example — College Database
                </h3>

                <p className="mt-3">
                    Suppose a college needs to maintain information
                    about students.
                </p>

                <div className="mt-5 overflow-x-auto rounded-2xl border border-[#27324D]">

                    <table className="w-full min-w-[700px] text-sm">

                        <thead>
                            <tr className="bg-[#151D32]">
                                <th className="text-left p-4 text-cyan-300">
                                    Student ID
                                </th>

                                <th className="text-left p-4 text-cyan-300">
                                    Name
                                </th>

                                <th className="text-left p-4 text-cyan-300">
                                    Department
                                </th>

                                <th className="text-left p-4 text-cyan-300">
                                    Semester
                                </th>

                                <th className="text-left p-4 text-cyan-300">
                                    Marks
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr className="border-t border-[#27324D]">
                                <td className="p-4">101</td>
                                <td className="p-4 text-slate-300">Omkar</td>
                                <td className="p-4 text-slate-300">CSE</td>
                                <td className="p-4 text-slate-300">3rd</td>
                                <td className="p-4 text-slate-300">85</td>
                            </tr>

                            <tr className="border-t border-[#27324D]">
                                <td className="p-4">102</td>
                                <td className="p-4 text-slate-300">Rahul</td>
                                <td className="p-4 text-slate-300">ECE</td>
                                <td className="p-4 text-slate-300">3rd</td>
                                <td className="p-4 text-slate-300">78</td>
                            </tr>

                            <tr className="border-t border-[#27324D]">
                                <td className="p-4">103</td>
                                <td className="p-4 text-slate-300">Sara</td>
                                <td className="p-4 text-slate-300">IT</td>
                                <td className="p-4 text-slate-300">3rd</td>
                                <td className="p-4 text-slate-300">91</td>
                            </tr>

                        </tbody>

                    </table>

                </div>

                <div className="mt-5 p-5 rounded-xl bg-[#11182B] border border-[#27324D]">

                    <p className="font-semibold text-emerald-300">
                        Example query requirement
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                        "Find all CSE students who scored more than 80."
                    </p>

                    <p className="mt-3 text-sm text-slate-500">
                        A DBMS allows an application to obtain this
                        information efficiently instead of manually
                        searching through files.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                3. DBMS
            ====================================================== */}

            <Section title="3. What is DBMS?">

                <p>
                    <strong className="text-white">
                        DBMS stands for Database Management System.
                    </strong>
                </p>

                <p className="mt-4">
                    It is software that provides facilities to create,
                    store, organize, retrieve, update, protect and
                    manage data stored in a database.
                </p>
                <DBMSFlow />

                

                <h3 className="mt-7 text-lg font-bold text-cyan-300">
                    Example
                </h3>

                <p className="mt-3">
                    When Omkar logs into a college portal and checks
                    his marks, the application sends a request to the
                    DBMS. The DBMS accesses the appropriate data and
                    returns the result to the application.
                </p>

            </Section>


            {/* =====================================================
                4. CRUD
            ====================================================== */}

            <Section title="4. Basic Operations Performed by DBMS">

                <p>
                    Database systems support several fundamental
                    operations. A common way to remember the basic
                    data operations is <strong className="text-cyan-300">
                    CRUD
                    </strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-7">

                    {[
                        [
                            "C",
                            "Create",
                            "Add new data.",
                            "Add a new student."
                        ],
                        [
                            "R",
                            "Read",
                            "Retrieve existing data.",
                            "View Omkar's marks."
                        ],
                        [
                            "U",
                            "Update",
                            "Modify existing data.",
                            "Change Omkar's phone number."
                        ],
                        [
                            "D",
                            "Delete",
                            "Remove data.",
                            "Delete an old student record."
                        ],
                    ].map(([letter, title, description, example]) => (
                        <div
                            key={title}
                            className="p-5 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-300 font-bold">
                                {letter}
                            </div>

                            <h3 className="mt-4 font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                {description}
                            </p>

                            <p className="mt-3 text-xs text-cyan-300">
                                Example: {example}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                5. WHY DBMS
            ====================================================== */}

            <Section title="5. Why Do We Need DBMS?">

                <p>
                    A small application may work with simple files,
                    but as the amount of data, number of users and
                    number of applications increase, managing files
                    manually becomes difficult.
                </p>

                <p className="mt-4">
                    DBMS provides systematic mechanisms for solving
                    these problems.
                </p>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">

                    {[
                        [
                            "Data Redundancy",
                            "The same data may be unnecessarily stored in multiple places.",
                            "Example: A student's phone number stored separately in admission, library and examination files."
                        ],
                        [
                            "Data Inconsistency",
                            "Different copies of the same information may contain different values.",
                            "Example: The admission file says 9876 while another file contains an old number."
                        ],
                        [
                            "Data Security",
                            "Not every user should be allowed to access every piece of information.",
                            "Example: Students can see their marks but should not modify them."
                        ],
                        [
                            "Data Sharing",
                            "Multiple applications and users may need access to the same database.",
                            "Example: Library, examination and attendance systems can use related student information."
                        ],
                        [
                            "Data Integrity",
                            "The database should contain valid and meaningful values.",
                            "Example: A student's marks should not be -50 or 500 when the valid range is 0–100."
                        ],
                        [
                            "Concurrent Access",
                            "Many users may access the same data at the same time.",
                            "Example: Hundreds of students checking results simultaneously."
                        ],
                        [
                            "Backup and Recovery",
                            "Data should be recoverable after hardware, software or other failures.",
                            "Example: Restoring examination records after a server failure."
                        ],
                        [
                            "Efficient Retrieval",
                            "Users should be able to retrieve required information efficiently.",
                            "Example: Finding all CSE students with marks above 80."
                        ],
                    ].map(([title, description, example]) => (
                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D] hover:border-cyan-500/30 transition-all"
                        >

                            <h3 className="font-bold text-cyan-300">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <div className="mt-4 p-3 rounded-lg bg-[#0B1020] border border-[#202A43]">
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
                6. FILE SYSTEM VS DBMS
            ====================================================== */}

            <Section title="6. File System vs DBMS">

                <p>
                    Before widespread use of database management
                    systems, organizations often stored data in
                    independent files. File systems are still useful
                    for many tasks, but they do not provide all the
                    facilities expected from a modern DBMS.
                </p>

                <div className="mt-7 overflow-x-auto rounded-2xl border border-[#27324D]">

                    <table className="w-full min-w-[850px] text-sm">

                        <thead>
                            <tr className="bg-[#151D32]">
                                <th className="p-4 text-left text-cyan-300">
                                    Factor
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    File System
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    DBMS
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    Example
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            {[
                                [
                                    "Redundancy",
                                    "Often higher",
                                    "Can be controlled",
                                    "Same student details in many files"
                                ],
                                [
                                    "Security",
                                    "Usually application-dependent",
                                    "Centralized access control",
                                    "Different permissions for students and admins"
                                ],
                                [
                                    "Concurrency",
                                    "More difficult to manage",
                                    "Supported using DBMS mechanisms",
                                    "Many users accessing results"
                                ],
                                [
                                    "Integrity",
                                    "Harder to enforce centrally",
                                    "Constraints can enforce rules",
                                    "Marks restricted to valid range"
                                ],
                                [
                                    "Backup",
                                    "Often handled separately",
                                    "DBMS provides backup/recovery mechanisms",
                                    "Recovering data after failure"
                                ],
                                [
                                    "Data Independence",
                                    "Low",
                                    "Higher",
                                    "Changing storage without changing applications"
                                ],
                            ].map(([factor, file, dbms, example]) => (
                                <tr
                                    key={factor}
                                    className="border-t border-[#27324D]"
                                >
                                    <td className="p-4 font-semibold text-white">
                                        {factor}
                                    </td>

                                    <td className="p-4 text-slate-400">
                                        {file}
                                    </td>

                                    <td className="p-4 text-slate-300">
                                        {dbms}
                                    </td>

                                    <td className="p-4 text-slate-500">
                                        {example}
                                    </td>
                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

            </Section>


            {/* =====================================================
                7. ADVANTAGES
            ====================================================== */}

            <Section title="7. Advantages of DBMS">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                    {[
                        [
                            "Reduced Redundancy",
                            "Helps reduce unnecessary duplication of data."
                        ],
                        [
                            "Improved Security",
                            "Allows controlled access to database resources."
                        ],
                        [
                            "Data Consistency",
                            "Helps maintain consistent information."
                        ],
                        [
                            "Data Sharing",
                            "Allows authorized users and applications to share data."
                        ],
                        [
                            "Integrity",
                            "Supports rules that help maintain valid data."
                        ],
                        [
                            "Backup & Recovery",
                            "Provides mechanisms to recover from failures."
                        ],
                        [
                            "Concurrency",
                            "Supports controlled access by multiple users."
                        ],
                        [
                            "Centralized Management",
                            "Database administration can be managed systematically."
                        ],
                        [
                            "Data Independence",
                            "Separates applications from certain storage details."
                        ],
                    ].map(([title, description]) => (
                        <div
                            key={title}
                            className="p-5 rounded-xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="font-semibold text-emerald-300">
                                ✓ {title}
                            </h3>

                            <p className="mt-2 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                8. LIMITATIONS
            ====================================================== */}

            <Section title="8. Limitations of DBMS">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                        [
                            "Cost",
                            "Enterprise database systems can require significant software, hardware and administrative resources.",
                            "Example: A large organization may need dedicated database servers and administrators."
                        ],
                        [
                            "Complexity",
                            "A DBMS contains many concepts and components and may be more complex than simple file storage.",
                            "Example: A beginner must understand schemas, transactions, queries and security."
                        ],
                        [
                            "Resource Requirements",
                            "Large systems can require considerable memory, CPU, storage and network resources.",
                            "Example: A large e-commerce system may need powerful database infrastructure."
                        ],
                        [
                            "Administration",
                            "Large databases may require skilled administrators for security, performance, backup and recovery.",
                            "Example: A DBA monitors a production database."
                        ],
                    ].map(([title, description, example]) => (
                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="font-bold text-amber-300">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400">
                                {description}
                            </p>

                            <p className="mt-4 text-xs text-slate-500">
                                Example: {example}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                9. DBMS ENVIRONMENT
            ====================================================== */}

            <Section title="9. DBMS Environment">

                <p>
                    A database environment includes the people,
                    applications, DBMS software, database and hardware
                    required to store and manage information.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

                    {[
                        ["👤", "Users", "People who interact with the system."],
                        ["💻", "Applications", "Programs that communicate with the DBMS."],
                        ["🗄️", "DBMS", "Software that manages database operations."],
                        ["💾", "Database", "Stored collection of organized data."],
                        ["🖥️", "Hardware", "Servers, storage devices and networking infrastructure."],
                    ].map(([icon, title, description]) => (
                        <div
                            key={title}
                            className="p-5 rounded-xl bg-[#11182B] border border-[#27324D] text-center"
                        >

                            <div className="text-3xl">
                                {icon}
                            </div>

                            <h3 className="mt-3 font-semibold text-white">
                                {title}
                            </h3>

                            <p className="mt-2 text-xs text-slate-500 leading-5">
                                {description}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                10. COMPONENTS
            ====================================================== */}

            <Section title="10. Main Components of a DBMS">

                <p>
                    A DBMS contains several components that work together
                    to process queries, manage storage and maintain
                    reliable database operations.
                </p>

                <div className="mt-7 space-y-4">

                    {[
                        [
                            "Query Processor",
                            "The query processor interprets database queries and helps determine how those queries should be executed.",
                            "Example: When a user asks for CSE students with marks above 80, the query processor helps process that request."
                        ],
                        [
                            "Storage Manager",
                            "The storage manager manages the interaction between the database and physical storage.",
                            "Example: It helps locate and retrieve required data from storage."
                        ],
                        [
                            "Buffer Manager",
                            "The buffer manager manages pages/data between main memory and secondary storage.",
                            "Example: Frequently needed database pages may be brought into memory for processing."
                        ],
                        [
                            "Transaction Manager",
                            "The transaction manager helps maintain correct database behavior when operations are grouped into transactions.",
                            "Example: A bank transfer should not leave the database in an inconsistent intermediate state."
                        ],
                        [
                            "Authorization and Security",
                            "Database systems provide mechanisms to control which users can access particular data or perform particular operations.",
                            "Example: A student may read their marks while an administrator may update them."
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
                                <span className="text-xs uppercase tracking-wider text-slate-500">
                                    Example
                                </span>

                                <p className="mt-1 text-sm text-slate-300">
                                    {example}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                11. TYPES OF DBMS
            ====================================================== */}

            <Section title="11. Types of DBMS">

                <p>
                    DBMSs can be classified according to the data model
                    they use to represent and organize information.
                </p>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                        [
                            "Hierarchical DBMS",
                            "Organizes data in a tree-like structure using parent-child relationships.",
                            "Example: An organization structure where one department contains multiple sub-departments."
                        ],
                        [
                            "Network DBMS",
                            "Represents data using a network structure where records can have multiple relationships.",
                            "Example: A student can be associated with multiple courses and a course can have multiple students."
                        ],
                        [
                            "Relational DBMS",
                            "Represents data using relations/tables and relationships between them.",
                            "Example: Students, Courses and Enrollments represented using tables."
                        ],
                        [
                            "Object-Oriented DBMS",
                            "Stores data using object-oriented concepts such as objects and classes.",
                            "Example: Complex application objects stored directly in an object-oriented database."
                        ],
                    ].map(([title, description, example]) => (
                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="text-lg font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <div className="mt-4 p-4 rounded-xl bg-[#0B1020]">
                                <p className="text-xs text-cyan-400">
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
                12. DATA MODEL
            ====================================================== */}

            <Section title="12. What is a Data Model?">

                <p>
                    A <strong className="text-white">data model</strong>
                    is a collection of concepts used to describe the
                    structure of a database, relationships between data,
                    constraints and the way data is represented.
                </p>

                <p className="mt-4">
                    Data models provide a way to describe the database
                    at an appropriate level of abstraction.
                </p>

                <div className="mt-7 p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                    <p className="text-sm text-slate-500">
                        Simple idea
                    </p>

                    <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">

                        <div className="px-5 py-3 rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                            Real World
                        </div>

                        <span className="text-cyan-400 text-xl">
                            →
                        </span>

                        <div className="px-5 py-3 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                            Data Model
                        </div>

                        <span className="text-cyan-400 text-xl">
                            →
                        </span>

                        <div className="px-5 py-3 rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                            Database
                        </div>

                    </div>

                </div>

                <h3 className="mt-7 text-lg font-bold text-cyan-300">
                    Example
                </h3>

                <p className="mt-3">
                    In a college system, the real-world entities might
                    include Student, Course and Teacher. A data model
                    describes these entities, their attributes and
                    relationships before they are implemented in the
                    database.
                </p>

            </Section>


            {/* =====================================================
                13. SCHEMA VS INSTANCE
            ====================================================== */}

            <Section title="13. Schema vs Instance">

                <p>
                    This is one of the most important basic DBMS
                    concepts and is frequently tested in examinations.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-7">

                    <div className="p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/20">

                        <h3 className="text-xl font-bold text-cyan-300">
                            Schema
                        </h3>

                        <p className="mt-3 text-sm text-slate-400 leading-6">
                            Schema describes the structure or design of
                            a database. It specifies things such as
                            relations, attributes and relationships.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020]">
                            <p className="text-xs text-slate-500">
                                Example
                            </p>

                            <code className="block mt-2 text-sm text-cyan-300">
                                STUDENT(ID, Name, Department, Marks)
                            </code>
                        </div>

                    </div>

                    <div className="p-6 rounded-2xl bg-violet-500/5 border border-violet-500/20">

                        <h3 className="text-xl font-bold text-violet-300">
                            Instance
                        </h3>

                        <p className="mt-3 text-sm text-slate-400 leading-6">
                            Instance represents the actual contents
                            of the database at a particular point in
                            time.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020]">
                            <p className="text-xs text-slate-500">
                                Example
                            </p>

                            <code className="block mt-2 text-sm text-violet-300">
                                101, Omkar, CSE, 85
                            </code>
                        </div>

                    </div>

                </div>

                <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">

                    <p className="font-bold text-amber-300">
                        🧠 Memory Trick
                    </p>

                    <p className="mt-2">
                        Schema = Structure
                        <br />
                        Instance = Current Data
                    </p>

                </div>

            </Section>


            {/* =====================================================
                14. DATA ABSTRACTION
            ====================================================== */}

            <Section title="14. Data Abstraction">

                <p>
                    Data abstraction means hiding unnecessary details
                    from users and presenting only the information
                    required at their level of interaction.
                </p>

                <p className="mt-4">
                    A database system can be understood using multiple
                    levels of abstraction.
                </p>

                <div className="mt-7 space-y-4">

                    <div className="p-6 rounded-2xl bg-violet-500/10 border border-violet-500/20">

                        <span className="text-xs text-violet-300 font-bold">
                            LEVEL 1
                        </span>

                        <h3 className="mt-2 text-lg font-bold text-white">
                            External / View Level
                        </h3>

                        <p className="mt-3 text-sm text-slate-400">
                            Describes the portion of the database that a
                            particular user or application needs to see.
                        </p>

                        <p className="mt-3 text-xs text-violet-300">
                            Example: A student sees marks and attendance,
                            while an accountant sees fee information.
                        </p>

                    </div>

                    <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">

                        <span className="text-xs text-cyan-300 font-bold">
                            LEVEL 2
                        </span>

                        <h3 className="mt-2 text-lg font-bold text-white">
                            Conceptual / Logical Level
                        </h3>

                        <p className="mt-3 text-sm text-slate-400">
                            Describes the overall logical structure of
                            the database and relationships among data.
                        </p>

                        <p className="mt-3 text-xs text-cyan-300">
                            Example: Student is related to Course through
                            Enrollment.
                        </p>

                    </div>

                    <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20">

                        <span className="text-xs text-blue-300 font-bold">
                            LEVEL 3
                        </span>

                        <h3 className="mt-2 text-lg font-bold text-white">
                            Internal / Physical Level
                        </h3>

                        <p className="mt-3 text-sm text-slate-400">
                            Describes how data is physically stored and
                            accessed.
                        </p>

                        <p className="mt-3 text-xs text-blue-300">
                            Example: Storage pages, files and indexes
                            used to store database data.
                        </p>

                    </div>

                </div>

            </Section>


            {/* =====================================================
                15. THREE SCHEMA ARCHITECTURE
            ====================================================== */}

            <Section title="15. Three-Schema Architecture">

                <p>
                    The three-schema architecture separates the user's
                    views, logical database structure and physical
                    storage details.
                </p>

                <div className="mt-7 p-6 rounded-2xl bg-[#11182B] border border-[#27324D]">

                    <div className="max-w-2xl mx-auto space-y-3">

                        <div className="p-5 text-center rounded-xl bg-violet-500/10 border border-violet-500/25">

                            <p className="font-bold text-violet-300">
                                External Schema
                            </p>

                            <p className="mt-2 text-xs text-slate-500">
                                Different user views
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
                                Overall logical structure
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

                <div className="mt-6 p-5 rounded-xl bg-[#11182B] border border-[#27324D]">

                    <p className="font-semibold text-cyan-300">
                        Example
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                        A student application may show only a student's
                        name and marks. The conceptual level contains
                        the complete logical database structure, while
                        the internal level handles how those records are
                        actually stored.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                16. DATA INDEPENDENCE
            ====================================================== */}

            <Section title="16. Data Independence">

                <p>
                    Data independence is the ability to change the
                    schema at one level without requiring changes at
                    the next higher level.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-7">

                    <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20">

                        <h3 className="text-xl font-bold text-blue-300">
                            Physical Data Independence
                        </h3>

                        <p className="mt-3 text-sm text-slate-400 leading-6">
                            It refers to the ability to change the
                            internal/physical storage level without
                            requiring changes to the conceptual level.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020]">
                            <p className="text-xs text-slate-500">
                                Example
                            </p>

                            <p className="mt-2 text-sm text-slate-300">
                                Changing the physical storage
                                organization while keeping the logical
                                database structure unchanged.
                            </p>
                        </div>

                    </div>

                    <div className="p-6 rounded-2xl bg-violet-500/5 border border-violet-500/20">

                        <h3 className="text-xl font-bold text-violet-300">
                            Logical Data Independence
                        </h3>

                        <p className="mt-3 text-sm text-slate-400 leading-6">
                            It refers to the ability to change the
                            conceptual schema without requiring changes
                            to external views.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020]">
                            <p className="text-xs text-slate-500">
                                Example
                            </p>

                            <p className="mt-2 text-sm text-slate-300">
                                Adding a new attribute to the logical
                                database structure without changing
                                every existing user view.
                            </p>
                        </div>

                    </div>

                </div>

                <div className="mt-6 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">

                    <p className="font-bold text-amber-300">
                        🎯 Exam Point
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        Physical data independence is generally easier
                        to achieve than logical data independence.
                    </p>

                </div>

            </Section>


            {/* =====================================================
                17. DBMS USERS
            ====================================================== */}

            <Section title="17. DBMS Users">

                <p>
                    Different people interact with a DBMS for different
                    purposes.
                </p>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                        [
                            "Database Administrator",
                            "Manages security, authorization, backup, recovery, performance and database maintenance.",
                            "Example: A DBA gives faculty permission to update marks."
                        ],
                        [
                            "Database Designer",
                            "Designs the database structure, entities, relationships and constraints.",
                            "Example: Designing Student, Course and Enrollment structures."
                        ],
                        [
                            "Application Developer",
                            "Creates applications that communicate with the database.",
                            "Example: Building a college student portal."
                        ],
                        [
                            "End User",
                            "Uses applications or database interfaces to access information.",
                            "Example: A student checking examination results."
                        ],
                    ].map(([title, description, example]) => (
                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="text-lg font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <p className="mt-4 text-xs text-cyan-300">
                                {example}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                18. DBA
            ====================================================== */}

            <Section title="18. Database Administrator — DBA">

                <p>
                    A <strong className="text-white">
                        Database Administrator (DBA)
                    </strong>
                    is responsible for managing and maintaining the
                    database environment.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                    {[
                        ["🔐", "Security", "Control access to database resources."],
                        ["👥", "Authorization", "Give users appropriate permissions."],
                        ["💾", "Backup", "Maintain copies of important data."],
                        ["♻️", "Recovery", "Restore database after failures."],
                        ["⚡", "Performance", "Monitor and improve database performance."],
                        ["🛠️", "Maintenance", "Maintain the database environment."],
                    ].map(([icon, title, description]) => (
                        <div
                            key={title}
                            className="p-5 rounded-xl bg-[#11182B] border border-[#27324D]"
                        >

                            <span className="text-2xl">
                                {icon}
                            </span>

                            <h3 className="mt-3 font-semibold text-white">
                                {title}
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                {description}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                19. DBMS VS RDBMS
            ====================================================== */}

            <Section title="19. DBMS vs RDBMS">

                <p>
                    <strong className="text-white">
                        RDBMS
                    </strong>{" "}
                    stands for Relational Database Management System.
                    It is a DBMS based on the relational model.
                </p>

                <div className="mt-7 overflow-x-auto rounded-2xl border border-[#27324D]">

                    <table className="w-full min-w-[800px] text-sm">

                        <thead>
                            <tr className="bg-[#151D32]">
                                <th className="p-4 text-left text-cyan-300">
                                    DBMS
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    RDBMS
                                </th>

                                <th className="p-4 text-left text-cyan-300">
                                    Example
                                </th>
                            </tr>
                        </thead>

                        <tbody>

                            {[
                                [
                                    "General database management system",
                                    "Relational database management system",
                                    "Tables and relations"
                                ],
                                [
                                    "May support different data models",
                                    "Uses the relational model",
                                    "Rows and columns"
                                ],
                                [
                                    "Term is broader",
                                    "Specific category of DBMS",
                                    "Relational databases"
                                ],
                                [
                                    "Relationship handling depends on model",
                                    "Relationships represented using relations and constraints",
                                    "Student-Course relationship"
                                ],
                            ].map(([dbms, rdbms, example]) => (
                                <tr
                                    key={dbms}
                                    className="border-t border-[#27324D]"
                                >

                                    <td className="p-4 text-slate-400">
                                        {dbms}
                                    </td>

                                    <td className="p-4 text-slate-300">
                                        {rdbms}
                                    </td>

                                    <td className="p-4 text-slate-500">
                                        {example}
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

            </Section>


            {/* =====================================================
                20. IMPORTANT TERMINOLOGY
            ====================================================== */}

            <Section title="20. Important DBMS Terminology">

                <div className="space-y-3">

                    {[
                        [
                            "Database",
                            "Organized collection of related data.",
                            "College student database."
                        ],
                        [
                            "DBMS",
                            "Software used to manage databases.",
                            "Database management software."
                        ],
                        [
                            "Table / Relation",
                            "A relation in the relational model, commonly represented as a table.",
                            "STUDENT table."
                        ],
                        [
                            "Tuple / Row",
                            "A single record in a relation.",
                            "101, Omkar, CSE."
                        ],
                        [
                            "Attribute / Column",
                            "A property of an entity represented in a relation.",
                            "Student_Name."
                        ],
                        [
                            "Schema",
                            "Structure/design of the database.",
                            "STUDENT(ID, Name, Marks)."
                        ],
                        [
                            "Instance",
                            "Actual contents of the database at a particular time.",
                            "Current rows in STUDENT."
                        ],
                        [
                            "Query",
                            "A request to retrieve or manipulate database data.",
                            "Find students with marks > 80."
                        ],
                        [
                            "Constraint",
                            "A rule that restricts valid data.",
                            "Marks must be within a valid range."
                        ],
                    ].map(([term, definition, example]) => (
                        <div
                            key={term}
                            className="grid grid-cols-1 lg:grid-cols-[180px_1fr_250px] gap-3 lg:gap-6 p-5 rounded-xl bg-[#11182B] border border-[#27324D]"
                        >

                            <p className="font-bold text-cyan-300">
                                {term}
                            </p>

                            <p className="text-sm text-slate-400">
                                {definition}
                            </p>

                            <p className="text-xs text-slate-500">
                                Example: {example}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                21. REAL WORLD APPLICATIONS
            ====================================================== */}

            <Section title="21. Real-World Applications of DBMS">

                <p>
                    Almost every large software system that needs to
                    store structured information uses some form of
                    database system.
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                    {[
                        [
                            "🏦 Banking",
                            "Accounts, transactions, loans and customers.",
                            "A bank retrieves an account balance from its database."
                        ],
                        [
                            "🛒 E-Commerce",
                            "Products, customers, carts, orders and payments.",
                            "An online store retrieves Omkar's order history."
                        ],
                        [
                            "🏥 Healthcare",
                            "Patients, doctors, appointments and medical records.",
                            "A hospital retrieves a patient's appointment details."
                        ],
                        [
                            "🎓 Education",
                            "Students, courses, attendance, marks and fees.",
                            "A college portal retrieves a student's semester result."
                        ],
                        [
                            "✈️ Airlines",
                            "Flights, passengers, schedules and reservations.",
                            "An airline checks seat availability for a flight."
                        ],
                        [
                            "📱 Social Platforms",
                            "Users, posts, comments, relationships and interactions.",
                            "A platform retrieves posts associated with a user."
                        ],
                    ].map(([title, description, example]) => (
                        <div
                            key={title}
                            className="p-6 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <h3 className="font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400">
                                {description}
                            </p>

                            <p className="mt-4 text-xs text-cyan-300">
                                {example}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                22. SIMPLE COMPLETE FLOW
            ====================================================== */}

            <Section title="22. Complete DBMS Flow">

                <p>
                    A simplified view of how a user request reaches
                    the database is:
                </p>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">

                    {[
                        ["01", "User", "Requests information"],
                        ["02", "Application", "Sends request"],
                        ["03", "DBMS", "Processes request"],
                        ["04", "Database", "Provides required data"],
                        ["05", "Result", "Returned to user"],
                    ].map(([number, title, description], index) => (
                        <div
                            key={title}
                            className="relative p-5 text-center rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >

                            <span className="text-xs text-cyan-400 font-bold">
                                {number}
                            </span>

                            <h3 className="mt-3 font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-2 text-xs text-slate-500">
                                {description}
                            </p>

                            {index < 4 && (
                                <span className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-cyan-400 text-xl z-10">
                                    →
                                </span>
                            )}

                        </div>
                    ))}

                </div>

                <div className="mt-6 p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">

                    <p className="text-sm text-slate-400">
                        Example:
                    </p>

                    <p className="mt-2 text-sm text-slate-300">
                        Omkar opens the college portal → requests his
                        marks → the application sends a database request
                        → DBMS processes it → database provides the
                        records → the result is displayed to Omkar.
                    </p>

                </div>

            </Section>




            {/* =====================================================
                23. YOUR FIRST SQL QUERY
            ====================================================== */}

            <Section title="23. Your First SQL Query">

                <p>
                    SQL is the language commonly used to communicate with
                    relational databases. You will study SQL in detail in
                    the dedicated SQL topic, but this small example shows
                    what a database query looks like.
                </p>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-5">

                    <div className="rounded-2xl border border-cyan-500/20 bg-[#0B1020] overflow-hidden">
                        <div className="px-5 py-3 border-b border-[#27324D]">
                            <p className="text-sm font-bold text-cyan-300">
                                Example Query
                            </p>
                        </div>

                        <pre className="p-5 overflow-x-auto text-sm leading-7 text-slate-300">
<code>{`SELECT Name, Marks
FROM Student
WHERE Marks > 80;`}</code>
                        </pre>
                    </div>

                    <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5">
                        <p className="text-sm font-bold text-violet-300">
                            What does it do?
                        </p>

                        <p className="mt-3 text-sm text-slate-300 leading-6">
                            It asks the database to return the Name and Marks
                            of students whose marks are greater than 80.
                        </p>

                        <div className="mt-5 p-4 rounded-xl bg-[#0B1020] border border-[#27324D]">
                            <p className="text-xs text-slate-500">
                                Result
                            </p>

                            <div className="mt-3 overflow-x-auto">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-[#27324D]">
                                            <th className="p-3 text-cyan-300">Name</th>
                                            <th className="p-3 text-cyan-300">Marks</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-[#27324D]">
                                            <td className="p-3 text-slate-300">Omkar</td>
                                            <td className="p-3 text-slate-300">85</td>
                                        </tr>
                                        <tr>
                                            <td className="p-3 text-slate-300">Sara</td>
                                            <td className="p-3 text-slate-300">91</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="mt-5 p-5 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <p className="font-bold text-amber-300">
                        🎯 Remember
                    </p>

                    <p className="mt-2 text-sm text-slate-300 leading-6">
                        A SQL query is a request made to the database. The DBMS
                        receives the request, processes it and returns the
                        required result.
                    </p>
                </div>

            </Section>


            {/* =====================================================
                24. DBMS QUICK CONCEPT MAP
            ====================================================== */}

            <Section title="24. DBMS Quick Concept Map">

                <p>
                    Keep this mental model in mind before moving to the next
                    DBMS topic. Each concept answers a different question
                    about how data is organized and managed.
                </p>

                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                    {[
                        [
                            "Database",
                            "Where the organized data is stored.",
                            "Student records"
                        ],
                        [
                            "DBMS",
                            "Software that manages the database.",
                            "MySQL, PostgreSQL"
                        ],
                        [
                            "RDBMS",
                            "A DBMS based on the relational model.",
                            "Tables and relationships"
                        ],
                        [
                            "Schema",
                            "The structure or design of the database.",
                            "Student(ID, Name, Marks)"
                        ],
                        [
                            "Instance",
                            "The actual database contents at a particular time.",
                            "Rows currently stored"
                        ],
                        [
                            "Query",
                            "A request to retrieve or manipulate data.",
                            "SELECT ... WHERE ..."
                        ],
                    ].map(([title, description, example]) => (
                        <div
                            key={title}
                            className="p-5 rounded-2xl bg-[#11182B] border border-[#27324D]"
                        >
                            <h3 className="text-lg font-bold text-white">
                                {title}
                            </h3>

                            <p className="mt-3 text-sm text-slate-400 leading-6">
                                {description}
                            </p>

                            <p className="mt-4 text-xs text-cyan-300">
                                Example: {example}
                            </p>
                        </div>
                    ))}

                </div>

                <div className="mt-6 p-5 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
                    <p className="font-bold text-cyan-300">
                        🧠 One-line memory trick
                    </p>

                    <p className="mt-2 text-sm text-slate-300 leading-6">
                        Database = data, DBMS = manager, RDBMS = relational
                        DBMS, Schema = structure, Instance = current data,
                        Query = request.
                    </p>
                </div>

            </Section>


            {/* =====================================================
                25. IMPORTANT EXAM POINTS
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
                        "DBMS is software used to manage databases.",
                        "Database is an organized collection of related data.",
                        "Data is raw; information is processed and meaningful.",
                        "Schema describes database structure.",
                        "Instance represents database contents at a particular time.",
                        "Three-schema architecture has external, conceptual and internal levels.",
                        "Data abstraction hides unnecessary implementation details.",
                        "Data independence allows changes at one level without requiring corresponding changes at a higher level.",
                        "Physical data independence deals with changes at the internal level.",
                        "Logical data independence deals with changes at the conceptual level.",
                        "DBA manages security, authorization, backup, recovery and maintenance.",
                        "RDBMS is based on the relational model.",
                        "DBMS helps handle redundancy, consistency, security, integrity and concurrent access.",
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
                26. COMMON MISTAKES
            ====================================================== */}

            <Section title="26. Common Mistakes Students Make">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                        [
                            "Database ≠ DBMS",
                            "A database contains data. DBMS is the software used to manage that data."
                        ],
                        [
                            "Schema ≠ Instance",
                            "Schema is the structure; instance is the current contents."
                        ],
                        [
                            "DBMS ≠ RDBMS",
                            "RDBMS is a specific type of DBMS based on the relational model."
                        ],
                        [
                            "Data ≠ Information",
                            "Data consists of raw facts; information is processed and meaningful."
                        ],
                        [
                            "DBA ≠ End User",
                            "A DBA manages the database environment while an end user primarily consumes database services."
                        ],
                    ].map(([title, explanation]) => (
                        <div
                            key={title}
                            className="p-5 rounded-xl bg-red-500/5 border border-red-500/20"
                        >

                            <p className="font-bold text-red-300">
                                ⚠️ {title}
                            </p>

                            <p className="mt-2 text-sm text-slate-400">
                                {explanation}
                            </p>

                        </div>
                    ))}

                </div>

            </Section>


            {/* =====================================================
                27. MEMORY TRICKS
            ====================================================== */}

            <section className="mb-6 sm:mb-8 p-6 sm:p-8 rounded-2xl border border-violet-500/25 bg-violet-500/5">

                <h2 className="text-xl sm:text-2xl font-bold text-violet-300">
                    🧠 Memory Tricks
                </h2>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">
                        <p className="font-bold text-white">
                            Schema vs Instance
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            Schema = Structure
                            <br />
                            Instance = Information currently inside it
                        </p>
                    </div>

                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">
                        <p className="font-bold text-white">
                            CRUD
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            Create → Read → Update → Delete
                        </p>
                    </div>

                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">
                        <p className="font-bold text-white">
                            Three Levels
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            External → Conceptual → Internal
                        </p>
                    </div>

                    <div className="p-5 rounded-xl bg-[#0B1020] border border-[#27324D]">
                        <p className="font-bold text-white">
                            Data Independence
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            Change lower level → higher level should remain unaffected.
                        </p>
                    </div>

                </div>

            </section>


            {/* =====================================================
                28. QUICK REVISION
            ====================================================== */}

            <section className="mb-6 sm:mb-8 p-6 sm:p-8 rounded-2xl border border-emerald-500/25 bg-emerald-500/5">

                <h2 className="text-xl sm:text-2xl font-bold text-emerald-300">
                    ⚡ Complete Quick Revision
                </h2>

                <div className="mt-6 overflow-x-auto">

                    <table className="w-full min-w-[750px] text-sm">

                        <thead>
                            <tr className="bg-[#0B1020]">
                                <th className="p-4 text-left text-emerald-300">
                                    Term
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
                                ["Data", "Raw facts", "101, Omkar, CSE"],
                                ["Information", "Meaningful processed data", "Omkar scored 85"],
                                ["Database", "Organized collection of data", "College database"],
                                ["DBMS", "Software managing database", "Database management system"],
                                ["Schema", "Database structure", "STUDENT(ID, Name)"],
                                ["Instance", "Current database contents", "Rows currently stored"],
                                ["DBA", "Database administrator", "Manages permissions"],
                                ["RDBMS", "Relational DBMS", "Table-based database system"],
                                ["External Level", "User-specific view", "Student marks view"],
                                ["Conceptual Level", "Logical structure", "Student-Course relationships"],
                                ["Internal Level", "Physical storage", "Storage structures"],
                            ].map(([term, meaning, example]) => (
                                <tr
                                    key={term}
                                    className="border-t border-[#27324D]"
                                >

                                    <td className="p-4 font-semibold text-white">
                                        {term}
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
                29. SELF CHECK
            ====================================================== */}

            <Section title="29. Self-Check Before Moving Forward">

                <p>
                    Before starting DBMS Architecture, make sure you
                    can answer these questions without looking at your
                    notes.
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">

                    {[
                        "What is data?",
                        "What is information?",
                        "What is a database?",
                        "What is DBMS?",
                        "Why do we need DBMS?",
                        "What problems exist in traditional file systems?",
                        "What are the major advantages of DBMS?",
                        "What are the limitations of DBMS?",
                        "What are the main components of a DBMS?",
                        "What is a data model?",
                        "What is the difference between schema and instance?",
                        "What are the three levels of data abstraction?",
                        "What is data independence?",
                        "What is the difference between physical and logical data independence?",
                        "Who is a DBA?",
                        "What is the difference between DBMS and RDBMS?",
                        "Where are database systems used in real life?",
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
                COMPLETION
            ====================================================== */}

            <div className="mb-4 p-7 sm:p-9 rounded-2xl text-center border border-emerald-500/20 bg-emerald-500/5">

                <div className="text-3xl">
                    🎓
                </div>

                <h2 className="mt-3 text-xl sm:text-2xl font-bold text-emerald-300">
                    Introduction Complete
                </h2>

                <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-slate-400 leading-7">
                    You now have the foundation required to continue
                    with DBMS Architecture, ER Modeling, Relational
                    Models, Keys, SQL, Normalization, Transactions,
                    Concurrency Control and Indexing.
                </p>

                <p className="mt-4 text-sm text-cyan-300">
                    Next → DBMS Architecture
                </p>

            </div>

        </DatabaseTopicPage>
    );
}

export default Introduction;