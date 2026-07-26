// import { useEffect, useRef, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// function Navbar() {
//     const { pathname } = useLocation();
//     const navigate = useNavigate();

//     const { user, logout, loading } = useAuth();

//     const [menuOpen, setMenuOpen] = useState(false);
//     const [profileOpen, setProfileOpen] = useState(false);

//     const profileRef = useRef(null);

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (
//                 profileRef.current &&
//                 !profileRef.current.contains(event.target)
//             ) {
//                 setProfileOpen(false);
//             }
//         };

//         document.addEventListener("mousedown", handleClickOutside);

//         return () => {
//             document.removeEventListener(
//                 "mousedown",
//                 handleClickOutside
//             );
//         };
//     }, []);

//     useEffect(() => {
//         setMenuOpen(false);
//         setProfileOpen(false);
//     }, [pathname]);

//     const goToHome = () => {
//         setMenuOpen(false);
//         setProfileOpen(false);

//         if (pathname === "/") {
//             window.scrollTo({
//                 top: 0,
//                 left: 0,
//                 behavior: "smooth",
//             });
//         } else {
//             navigate("/");

//             setTimeout(() => {
//                 window.scrollTo({
//                     top: 0,
//                     left: 0,
//                     behavior: "smooth",
//                 });
//             }, 100);
//         }
//     };

//     const scrollToSection = (id) => {
//         setMenuOpen(false);
//         setProfileOpen(false);

//         if (pathname === "/") {
//             document.getElementById(id)?.scrollIntoView({
//                 behavior: "smooth",
//                 block: "start",
//             });
//         } else {
//             navigate("/");

//             setTimeout(() => {
//                 document.getElementById(id)?.scrollIntoView({
//                     behavior: "smooth",
//                     block: "start",
//                 });
//             }, 300);
//         }
//     };

//     const goToLogin = () => {
//         setMenuOpen(false);
//         navigate("/login");
//     };

//     const goToSignup = () => {
//         setMenuOpen(false);
//         navigate("/signup");
//     };

//     const goToProgress = () => {
//         setMenuOpen(false);
//         setProfileOpen(false);
//         navigate("/progress");
//     };

//     const goToQuizResults = () => {
//         setMenuOpen(false);
//         setProfileOpen(false);
//         navigate("/quiz-results");
//     };

//     const handleLogout = () => {
//         logout();
//         setMenuOpen(false);
//         setProfileOpen(false);
//         navigate("/");
//     };

//     const navButton =
//         "w-full md:w-auto text-left md:text-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent bg-transparent cursor-pointer";

//     const homeButton = `w-full md:w-auto text-left md:text-center px-4 py-2.5 md:py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
//         pathname === "/"
//             ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
//             : "text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent"
//     }`;

//     const userInitial =
//         user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

//     return (
//         <nav className="w-full bg-slate-950/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
//             <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14">

//                 <div className="h-16 flex items-center justify-between gap-3">

//                     {/* LOGO */}

//                     <button
//                         onClick={goToHome}
//                         className="flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer min-w-0 shrink-0"
//                     >
//                         <div className="w-9 h-9 bg-cyan-500 rounded-xl flex items-center justify-center shrink-0">
//                             <svg
//                                 width="19"
//                                 height="19"
//                                 viewBox="0 0 24 24"
//                                 fill="none"
//                                 stroke="#000"
//                                 strokeWidth="2.5"
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                             >
//                                 <path d="M12 2L2 7l10 5 10-5-10-5z" />
//                                 <path d="M2 17l10 5 10-5" />
//                                 <path d="M2 12l10 5 10-5" />
//                             </svg>
//                         </div>

//                         <span className="text-white font-bold text-sm sm:text-base tracking-tight whitespace-nowrap">
//                             DSA Crash Course
//                         </span>
//                     </button>

//                     {/* DESKTOP */}

//                     <div className="hidden md:flex items-center gap-3">

//                         <ul className="flex items-center gap-1 list-none m-0 p-0">
//                             <li>
//                                 <button
//                                     onClick={goToHome}
//                                     className={homeButton}
//                                 >
//                                     Home
//                                 </button>
//                             </li>

//                             <li>
//                                 <button
//                                     onClick={() =>
//                                         scrollToSection("topics")
//                                     }
//                                     className={navButton}
//                                 >
//                                     Topics
//                                 </button>
//                             </li>

//                             <li>
//                                 <button
//                                     onClick={() =>
//                                         scrollToSection("roadmap")
//                                     }
//                                     className={navButton}
//                                 >
//                                     Roadmap
//                                 </button>
//                             </li>

//                             <li>
//                                 <button
//                                     onClick={() =>
//                                         scrollToSection("quiz")
//                                     }
//                                     className={navButton}
//                                 >
//                                     Quiz
//                                 </button>
//                             </li>
//                         </ul>

//                         <div className="w-px h-7 bg-slate-800" />

//                         {!loading && (
//                             <>
//                                 {user ? (
//                                     <div
//                                         ref={profileRef}
//                                         className="relative"
//                                     >
//                                         {/* PROFILE BUTTON */}

//                                         <button
//                                             type="button"
//                                             onClick={() =>
//                                                 setProfileOpen(
//                                                     (open) => !open
//                                                 )
//                                             }
//                                             aria-expanded={profileOpen}
//                                             className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border transition cursor-pointer ${
//                                                 profileOpen
//                                                     ? "bg-slate-800 border-cyan-500/30"
//                                                     : "bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800"
//                                             }`}
//                                         >
//                                             <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm font-bold">
//                                                 {userInitial}
//                                             </div>

//                                             <div className="text-left max-w-28">
//                                                 <p className="text-sm text-white font-semibold truncate leading-tight">
//                                                     {user.name}
//                                                 </p>

//                                                 <p className="text-[10px] text-slate-500 mt-0.5">
//                                                     Student
//                                                 </p>
//                                             </div>

//                                             <svg
//                                                 width="15"
//                                                 height="15"
//                                                 viewBox="0 0 24 24"
//                                                 fill="none"
//                                                 stroke="currentColor"
//                                                 strokeWidth="2"
//                                                 strokeLinecap="round"
//                                                 strokeLinejoin="round"
//                                                 className={`text-slate-500 transition-transform ${
//                                                     profileOpen
//                                                         ? "rotate-180"
//                                                         : ""
//                                                 }`}
//                                             >
//                                                 <path d="m6 9 6 6 6-6" />
//                                             </svg>
//                                         </button>

//                                         {/* PROFILE DROPDOWN */}

//                                         {profileOpen && (
//                                             <div className="absolute right-0 top-[calc(100%+10px)] w-72 bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">

//                                                 {/* USER INFO */}

//                                                 <div className="p-4 bg-slate-900/60 border-b border-slate-800">
//                                                     <div className="flex items-center gap-3">
//                                                         <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-lg font-bold shrink-0">
//                                                             {userInitial}
//                                                         </div>

//                                                         <div className="min-w-0">
//                                                             <p className="text-white text-sm font-semibold truncate">
//                                                                 {user.name}
//                                                             </p>

//                                                             <p className="text-slate-500 text-xs truncate mt-1">
//                                                                 {user.email}
//                                                             </p>
//                                                         </div>
//                                                     </div>
//                                                 </div>

//                                                 {/* MENU */}

//                                                 <div className="p-2">
//                                                     <button
//                                                         onClick={goToProgress}
//                                                         className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
//                                                     >
//                                                         <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
//                                                             <svg
//                                                                 width="17"
//                                                                 height="17"
//                                                                 viewBox="0 0 24 24"
//                                                                 fill="none"
//                                                                 stroke="currentColor"
//                                                                 strokeWidth="2"
//                                                             >
//                                                                 <path d="M4 19V9" />
//                                                                 <path d="M10 19V5" />
//                                                                 <path d="M16 19v-7" />
//                                                                 <path d="M22 19V3" />
//                                                             </svg>
//                                                         </div>

//                                                         <div>
//                                                             <p className="text-sm font-medium">
//                                                                 My Progress
//                                                             </p>

//                                                             <p className="text-[11px] text-slate-500 mt-0.5">
//                                                                 Track your DSA journey
//                                                             </p>
//                                                         </div>
//                                                     </button>

//                                                     <button
//                                                         onClick={goToQuizResults}
//                                                         className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
//                                                     >
//                                                         <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
//                                                             <svg
//                                                                 width="17"
//                                                                 height="17"
//                                                                 viewBox="0 0 24 24"
//                                                                 fill="none"
//                                                                 stroke="currentColor"
//                                                                 strokeWidth="2"
//                                                             >
//                                                                 <path d="M9 11l3 3L22 4" />
//                                                                 <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
//                                                             </svg>
//                                                         </div>

//                                                         <div>
//                                                             <p className="text-sm font-medium">
//                                                                 Quiz Results
//                                                             </p>

//                                                             <p className="text-[11px] text-slate-500 mt-0.5">
//                                                                 Scores and attempts
//                                                             </p>
//                                                         </div>
//                                                     </button>
//                                                 </div>

//                                                 {/* LOGOUT */}

//                                                 <div className="p-2 border-t border-slate-800">
//                                                     <button
//                                                         onClick={handleLogout}
//                                                         className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-red-400 hover:bg-red-500/10 transition cursor-pointer"
//                                                     >
//                                                         <svg
//                                                             width="18"
//                                                             height="18"
//                                                             viewBox="0 0 24 24"
//                                                             fill="none"
//                                                             stroke="currentColor"
//                                                             strokeWidth="2"
//                                                             strokeLinecap="round"
//                                                             strokeLinejoin="round"
//                                                         >
//                                                             <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
//                                                             <path d="m16 17 5-5-5-5" />
//                                                             <path d="M21 12H9" />
//                                                         </svg>

//                                                         <span className="text-sm font-medium">
//                                                             Logout
//                                                         </span>
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>
//                                 ) : (
//                                     <div className="flex items-center gap-2">
//                                         <button
//                                             onClick={goToLogin}
//                                             className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
//                                         >
//                                             Login
//                                         </button>

//                                         <button
//                                             onClick={goToSignup}
//                                             className="px-4 py-2 rounded-lg text-sm font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition cursor-pointer"
//                                         >
//                                             Sign Up
//                                         </button>
//                                     </div>
//                                 )}
//                             </>
//                         )}
//                     </div>

//                     {/* MOBILE MENU BUTTON */}

//                     <button
//                         onClick={() =>
//                             setMenuOpen((open) => !open)
//                         }
//                         aria-label="Toggle navigation menu"
//                         aria-expanded={menuOpen}
//                         className="md:hidden w-10 h-10 rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-600 transition shrink-0"
//                     >
//                         {menuOpen ? (
//                             <svg
//                                 width="20"
//                                 height="20"
//                                 viewBox="0 0 24 24"
//                                 fill="none"
//                                 stroke="currentColor"
//                                 strokeWidth="2"
//                                 strokeLinecap="round"
//                             >
//                                 <path d="M18 6 6 18" />
//                                 <path d="m6 6 12 12" />
//                             </svg>
//                         ) : (
//                             <svg
//                                 width="20"
//                                 height="20"
//                                 viewBox="0 0 24 24"
//                                 fill="none"
//                                 stroke="currentColor"
//                                 strokeWidth="2"
//                                 strokeLinecap="round"
//                             >
//                                 <path d="M4 6h16" />
//                                 <path d="M4 12h16" />
//                                 <path d="M4 18h16" />
//                             </svg>
//                         )}
//                     </button>
//                 </div>

//                 {/* MOBILE DROPDOWN */}

//                 {menuOpen && (
//                     <div className="md:hidden border-t border-slate-800 py-3">
//                         <div className="flex flex-col gap-1">
//                             <button
//                                 onClick={goToHome}
//                                 className={homeButton}
//                             >
//                                 Home
//                             </button>

//                             <button
//                                 onClick={() =>
//                                     scrollToSection("topics")
//                                 }
//                                 className={navButton}
//                             >
//                                 Topics
//                             </button>

//                             <button
//                                 onClick={() =>
//                                     scrollToSection("roadmap")
//                                 }
//                                 className={navButton}
//                             >
//                                 Roadmap
//                             </button>

//                             <button
//                                 onClick={() =>
//                                     scrollToSection("quiz")
//                                 }
//                                 className={navButton}
//                             >
//                                 Quiz
//                             </button>

//                             {!loading && (
//                                 <div className="border-t border-slate-800 mt-2 pt-3">
//                                     {user ? (
//                                         <div className="space-y-2">

//                                             {/* USER CARD */}

//                                             <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-3 py-3">
//                                                 <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold shrink-0">
//                                                     {userInitial}
//                                                 </div>

//                                                 <div className="min-w-0">
//                                                     <p className="text-sm text-white font-semibold truncate">
//                                                         {user.name}
//                                                     </p>

//                                                     <p className="text-xs text-slate-500 truncate mt-0.5">
//                                                         {user.email}
//                                                     </p>
//                                                 </div>
//                                             </div>

//                                             {/* MOBILE PROFILE OPTIONS */}

//                                             <button
//                                                 onClick={goToProgress}
//                                                 className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
//                                             >
//                                                 <span className="text-cyan-400">
//                                                     ◫
//                                                 </span>
//                                                 My Progress
//                                             </button>

//                                             <button
//                                                 onClick={goToQuizResults}
//                                                 className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
//                                             >
//                                                 <span className="text-violet-400">
//                                                     ✓
//                                                 </span>
//                                                 Quiz Results
//                                             </button>

//                                             <button
//                                                 onClick={handleLogout}
//                                                 className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition cursor-pointer"
//                                             >
//                                                 <span>↪</span>
//                                                 Logout
//                                             </button>
//                                         </div>
//                                     ) : (
//                                         <div className="grid grid-cols-2 gap-2">
//                                             <button
//                                                 onClick={goToLogin}
//                                                 className="w-full px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 bg-slate-900 border border-slate-700 hover:text-white transition cursor-pointer"
//                                             >
//                                                 Login
//                                             </button>

//                                             <button
//                                                 onClick={goToSignup}
//                                                 className="w-full px-4 py-2.5 rounded-lg text-sm font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition cursor-pointer"
//                                             >
//                                                 Sign Up
//                                             </button>
//                                         </div>
//                                     )}
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </nav>
//     );
// }

// export default Navbar;







import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const { user, logout, loading } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const profileRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    useEffect(() => {
        setMenuOpen(false);
        setProfileOpen(false);
    }, [pathname]);

    const goToHome = () => {
        setMenuOpen(false);
        setProfileOpen(false);

        if (pathname === "/") {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth",
            });
        } else {
            navigate("/");

            setTimeout(() => {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "smooth",
                });
            }, 100);
        }
    };

    const scrollToSection = (id) => {
        setMenuOpen(false);
        setProfileOpen(false);

        if (pathname === "/") {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        } else {
            navigate("/");

            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 300);
        }
    };

    const goToLogin = () => {
        setMenuOpen(false);
        navigate("/login");
    };

    const goToSignup = () => {
        setMenuOpen(false);
        navigate("/signup");
    };

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        setProfileOpen(false);
        navigate("/");
    };

    const navButton =
        "w-full md:w-auto text-left md:text-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent bg-transparent cursor-pointer";

    const homeButton = `w-full md:w-auto text-left md:text-center px-4 py-2.5 md:py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
        pathname === "/"
            ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
            : "text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent"
    }`;

    const userInitial =
        user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";
    const isAdmin = user?.role === "admin";

    return (
        <nav className="w-full bg-slate-950/95 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14">

                <div className="h-16 flex items-center justify-between gap-3">

                    {/* LOGO */}

                    <button
                        onClick={goToHome}
                        className="flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer min-w-0 shrink-0"
                    >
                        <div className="w-9 h-9 bg-cyan-500 rounded-xl flex items-center justify-center shrink-0">
                            <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#000"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </div>

                        <span className="text-white font-bold text-sm sm:text-base tracking-tight whitespace-nowrap">
                            DSA Crash Course
                        </span>
                    </button>

                    {/* DESKTOP */}

                    <div className="hidden md:flex items-center gap-3">

                        <ul className="flex items-center gap-1 list-none m-0 p-0">
                            <li>
                                <button
                                    onClick={goToHome}
                                    className={homeButton}
                                >
                                    Home
                                </button>
                            </li>

                            <li>
                                <button
                                    onClick={() =>
                                        scrollToSection("topics")
                                    }
                                    className={navButton}
                                >
                                    Topics
                                </button>
                            </li>

                            <li>
                                <button
                                    onClick={() =>
                                        scrollToSection("roadmap")
                                    }
                                    className={navButton}
                                >
                                    Roadmap
                                </button>
                            </li>

                            <li>
                                <button
                                    onClick={() =>
                                        scrollToSection("quiz")
                                    }
                                    className={navButton}
                                >
                                    Quiz
                                </button>
                            </li>
                        </ul>

                        <div className="w-px h-7 bg-slate-800" />

                        {!loading && (
                            <>
                                {user ? (
                                    <div
                                        ref={profileRef}
                                        className="relative"
                                    >
                                        {/* PROFILE BUTTON */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setProfileOpen(
                                                    (open) => !open
                                                )
                                            }
                                            aria-expanded={profileOpen}
                                            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border transition cursor-pointer ${
                                                profileOpen
                                                    ? "bg-slate-800 border-cyan-500/30"
                                                    : "bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800"
                                            }`}
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm font-bold">
                                                {userInitial}
                                            </div>

                                            <div className="text-left max-w-28">
                                                <p className="text-sm text-white font-semibold truncate leading-tight">
                                                    {user.name}
                                                </p>

                                                <p className="text-[10px] text-slate-500 mt-0.5">
                                                    {isAdmin ? "Admin" : "Student"}
                                                </p>
                                            </div>

                                            <svg
                                                width="15"
                                                height="15"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className={`text-slate-500 transition-transform ${
                                                    profileOpen
                                                        ? "rotate-180"
                                                        : ""
                                                }`}
                                            >
                                                <path d="m6 9 6 6 6-6" />
                                            </svg>
                                        </button>

                                        {/* PROFILE DROPDOWN */}

                                        {profileOpen && (
                                            <div className="absolute right-0 top-[calc(100%+10px)] w-72 bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">

                                                {/* USER INFO */}

                                                <div className="p-4 bg-slate-900/60 border-b border-slate-800">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-lg font-bold shrink-0">
                                                            {userInitial}
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="text-white text-sm font-semibold truncate">
                                                                {user.name}
                                                            </p>

                                                            <p className="text-slate-500 text-xs truncate mt-1">
                                                                {user.email}
                                                            </p>
                                                            <p className="text-[10px] text-cyan-400 mt-1">
                                                                {isAdmin ? "Admin" : "Student"}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* MENU */}

                                                <div className="p-2">
                                                    {isAdmin && (
                                                        <button
                                                            onClick={() => {
                                                                navigate("/admin/dashboard");
                                                                setProfileOpen(false);
                                                            }}
                                                            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-cyan-400 hover:bg-cyan-500/10 transition cursor-pointer"
                                                        >
                                                            📊
                                                            <span className="text-sm font-medium">
                                                                Dashboard
                                                            </span>
                                                        </button>
                                                    )}
                                                </div>

                                                {/* LOGOUT */}

                                                <div className="p-2 border-t border-slate-800">
                                                    <button
                                                        onClick={handleLogout}
                                                        className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                                                    >
                                                        <svg
                                                            width="18"
                                                            height="18"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                                            <path d="m16 17 5-5-5-5" />
                                                            <path d="M21 12H9" />
                                                        </svg>

                                                        <span className="text-sm font-medium">
                                                            Logout
                                                        </span>
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={goToLogin}
                                            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                                        >
                                            Login
                                        </button>

                                        <button
                                            onClick={goToSignup}
                                            className="px-4 py-2 rounded-lg text-sm font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition cursor-pointer"
                                        >
                                            Sign Up
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* MOBILE MENU BUTTON */}

                    <button
                        onClick={() =>
                            setMenuOpen((open) => !open)
                        }
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        className="md:hidden w-10 h-10 rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-600 transition shrink-0"
                    >
                        {menuOpen ? (
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        ) : (
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            >
                                <path d="M4 6h16" />
                                <path d="M4 12h16" />
                                <path d="M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* MOBILE DROPDOWN */}

                {menuOpen && (
                    <div className="md:hidden border-t border-slate-800 py-3">
                        <div className="flex flex-col gap-1">
                            <button
                                onClick={goToHome}
                                className={homeButton}
                            >
                                Home
                            </button>

                            <button
                                onClick={() =>
                                    scrollToSection("topics")
                                }
                                className={navButton}
                            >
                                Topics
                            </button>

                            <button
                                onClick={() =>
                                    scrollToSection("roadmap")
                                }
                                className={navButton}
                            >
                                Roadmap
                            </button>

                            <button
                                onClick={() =>
                                    scrollToSection("quiz")
                                }
                                className={navButton}
                            >
                                Quiz
                            </button>

                            {!loading && (
                                <div className="border-t border-slate-800 mt-2 pt-3">
                                    {user ? (
                                        <div className="space-y-2">

                                            {/* USER CARD */}

                                            <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-3 py-3">
                                                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold shrink-0">
                                                    {userInitial}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-sm text-white font-semibold truncate">
                                                        {user.name}
                                                    </p>

                                                    <p className="text-xs text-slate-500 truncate mt-0.5">
                                                        {user.email}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* MOBILE PROFILE OPTIONS */}

                                            {isAdmin && (
                                                <button
                                                    onClick={() => {
                                                        navigate("/admin/dashboard");
                                                        setMenuOpen(false);
                                                    }}
                                                    className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm font-medium text-cyan-400 hover:bg-cyan-500/10 transition cursor-pointer"
                                                >
                                                    <span>📊</span>
                                                    Dashboard
                                                </button>
                                            )}
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                                            >
                                                <span>↪</span>
                                                Logout
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-2">
                                            <button
                                                onClick={goToLogin}
                                                className="w-full px-4 py-2.5 rounded-lg text-sm font-medium text-slate-300 bg-slate-900 border border-slate-700 hover:text-white transition cursor-pointer"
                                            >
                                                Login
                                            </button>

                                            <button
                                                onClick={goToSignup}
                                                className="w-full px-4 py-2.5 rounded-lg text-sm font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition cursor-pointer"
                                            >
                                                Sign Up
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;