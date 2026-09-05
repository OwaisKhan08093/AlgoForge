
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

//     const handleLogout = () => {
//         logout();
//         setMenuOpen(false);
//         setProfileOpen(false);
//         navigate("/");
//     };

//     const navButton =
//     "w-full md:w-auto text-left md:text-center px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 border border-transparent bg-transparent cursor-pointer transition-all duration-300 ease-out hover:text-white hover:bg-slate-800/70 hover:border-cyan-500/30 hover:-translate-y-1 hover:scale-105  hover:shadow-[0_10px_25px_rgba(34,211,238,0.15)]";

//     const homeButton = `w-full md:w-auto text-left md:text-center px-4 py-2.5 md:py-2 rounded-xl text-sm font-medium transition-all duration-300 ease-out ${
//         pathname === "/"
//             ? "bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_30px_rgba(34,211,238,0.20)]"
//             : "text-slate-400 border border-transparent hover:text-white hover:bg-slate-800/70 hover:border-cyan-500/30 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_10px_25px_rgba(34,211,238,0.15)]"
//     }`;

//     const userInitial =
//         user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";
//     const isAdmin = user?.role === "admin";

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
//                             AlgoForge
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
//                                                     {isAdmin ? "Admin" : "Student"}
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
//                                                             <p className="text-[10px] text-cyan-400 mt-1">
//                                                                 {isAdmin ? "Admin" : "Student"}
//                                                             </p>
//                                                         </div>
//                                                     </div>
//                                                 </div>

//                                                 {/* MENU */}

//                                                 <div className="p-2">
//                                                     {isAdmin && (
//                                                         <button
//                                                             onClick={() => {
//                                                                 navigate("/admin/dashboard");
//                                                                 setProfileOpen(false);
//                                                             }}
//                                                             className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-cyan-400 hover:bg-cyan-500/10 transition cursor-pointer"
//                                                         >
//                                                             📊
//                                                             <span className="text-sm font-medium">
//                                                                 Dashboard
//                                                             </span>
//                                                         </button>
//                                                     )}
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

//                                             {isAdmin && (
//                                                 <button
//                                                     onClick={() => {
//                                                         navigate("/admin/dashboard");
//                                                         setMenuOpen(false);
//                                                     }}
//                                                     className="w-full flex items-center gap-3 text-left px-4 py-3 rounded-xl text-sm font-medium text-cyan-400 hover:bg-cyan-500/10 transition cursor-pointer"
//                                                 >
//                                                     <span>📊</span>
//                                                     Dashboard
//                                                 </button>
//                                             )}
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



// ---------------------------------



import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar({ hideSpacer = false, theme, navbarTheme, pageTheme } = {}) {
    const { pathname } = useLocation();
    const isHome = pathname === "/" || pathname === "/topics";
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);
    // Dark page (Home) gets Light Navbar (isDark = false).
    // Light pages (Internal documentation/topics) get Dark Navbar (isDark = true).
    const [isDark, setIsDark] = useState(!isHome);

    /* =========================================================
       LOCK PAGE SCROLL WHEN MENU IS OPEN
    ========================================================= */

    useEffect(() => {
        document.body.style.overflow = menuOpen
            ? "hidden"
            : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);


    /* =========================================================
       CLOSE MENU AFTER ROUTE CHANGE
    ========================================================= */

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);


    /* =========================================================
       NAVBAR COLOR BASED ON CURRENT SECTION / PAGE THEME
    ========================================================= */

    useEffect(() => {
        // 1. Explicit prop overrides if provided
        if (navbarTheme === "light" || pageTheme === "dark" || theme === "dark-page" || theme === "navbar-light") {
            setIsDark(false);
            return;
        }
        if (navbarTheme === "dark" || pageTheme === "light" || theme === "light-page" || theme === "navbar-dark") {
            setIsDark(true);
            return;
        }

        const handleScroll = () => {
            const sections =
                document.querySelectorAll(
                    "[data-navbar-theme]"
                );

            if (sections.length > 0) {
                // For pages with defined section themes (e.g. Home):
                let activeTheme = isHome ? "dark" : "light";

                sections.forEach((section) => {
                    const rect =
                        section.getBoundingClientRect();

                    /*
                        Navbar is approximately 90px
                        from the top of the viewport.
                    */
                    if (
                        rect.top <= 100 &&
                        rect.bottom >= 100
                    ) {
                        activeTheme =
                            section.dataset.navbarTheme;
                    }
                });

                // When active page section is "light", navbar must be DARK (isDark = true)
                // When active page section is "dark", navbar must be LIGHT (isDark = false)
                setIsDark(activeTheme === "light");
            } else {
                // For pages without [data-navbar-theme] sections:
                // DARK PAGE (e.g. Home) -> LIGHT NAVBAR (isDark = false)
                // LIGHT PAGE (e.g. Roadmap, Quiz, Topic pages) -> DARK NAVBAR (isDark = true)
                setIsDark(!isHome);
            }
        };

        handleScroll();

        window.addEventListener(
            "scroll",
            handleScroll,
            {
                passive: true,
            }
        );

        return () => {
            window.removeEventListener(
                "scroll",
                handleScroll
            );
        };

    }, [pathname, isHome, theme, navbarTheme, pageTheme]);


    /* =========================================================
       CLOSE MENU
    ========================================================= */

    const closeMenu = () => {
        setMenuOpen(false);
    };


    /* =========================================================
       TOGGLE MENU
    ========================================================= */

    const toggleMenu = () => {
        setMenuOpen((prev) => !prev);
    };


    /* =========================================================
       HOME
    ========================================================= */

    const goHome = () => {

        closeMenu();

        if (pathname === "/") {

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });

        } else {

            navigate("/");

        }
    };


    /* =========================================================
       SECTION SCROLL
    ========================================================= */

    const scrollToSection = (id) => {

        closeMenu();

        if (pathname === "/") {

            document
                .getElementById(id)
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });

        } else {

            navigate("/");

            setTimeout(() => {

                document
                    .getElementById(id)
                    ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });

            }, 400);
        }
    };


    /* =========================================================
       TOPIC
    ========================================================= */

    const goTopic = (route) => {

        closeMenu();

        navigate(route);
    };


    /* =========================================================
       AUTH
    ========================================================= */

    const goSignup = () => {

        closeMenu();

        navigate("/signup");
    };


    const goLogin = () => {

        closeMenu();

        navigate("/login");
    };


    const handleLogout = () => {

        logout();

        closeMenu();

        navigate("/");
    };

    const displayName =
        user?.name ||
        user?.displayName ||
        user?.email?.split("@")[0] ||
        "User";

    const userEmail = user?.email || "";

    const userAvatar =
        user?.picture ||
        user?.avatar ||
        user?.photoURL ||
        user?.image ||
        null;

    const getInitials = (name, email) => {
        if (name && typeof name === "string" && name.trim()) {
            const parts = name.trim().split(/\s+/);
            if (parts.length >= 2) {
                return (parts[0][0] + parts[1][0]).toUpperCase();
            }
            return parts[0].slice(0, 2).toUpperCase();
        }
        if (email && typeof email === "string") {
            return email.slice(0, 2).toUpperCase();
        }
        return "U";
    };

    const initials = getInitials(
        user?.name || user?.displayName,
        user?.email
    );


    return (
        <>
            <style>{`

                /* =====================================================
                   WRAPPER
                ===================================================== */

                .dsa-navbar-wrapper {
                    position: fixed;

                    top: 0;
                    left: 0;

                    width: 100%;

                    z-index: 99999;

                    pointer-events: none;
                }


                /* =====================================================
                   RESERVED SPACER (INTERNAL PAGES)
                ===================================================== */

                .dsa-navbar-spacer {
                    display: block;
                    width: 100%;
                    height: 86px;
                    pointer-events: none;
                    flex-shrink: 0;
                }

                @media (max-width: 900px) {
                    .dsa-navbar-spacer {
                        height: 78px;
                    }
                }

                @media (max-width: 600px) {
                    .dsa-navbar-spacer {
                        height: 72px;
                    }
                }


                /* =====================================================
                   NAVBAR
                ===================================================== */

                .dsa-navbar {
                    position: relative;

                    width: 666px;
                    max-width: calc(100vw - 16px);
                    height: 70px;

                    margin: 16px auto 0;

                    padding:
                        0 10px 0 28px;

                    display: flex;
                    flex-direction: column;

                    box-sizing: border-box;

                    background: #ffffff;
                    color: #111111;

                    border-radius: 999px;

                    overflow: hidden;

                    pointer-events: auto;

                    box-shadow:
                        0 8px 35px
                        rgba(0, 0, 0, 0.14);

                    isolation: isolate;

                    transition:
                        width 0.8s
                        cubic-bezier(
                            0.76,
                            0,
                            0.24,
                            1
                        ),

                        height 0.8s
                        cubic-bezier(
                            0.76,
                            0,
                            0.24,
                            1
                        ),

                        border-radius 0.8s
                        cubic-bezier(
                            0.76,
                            0,
                            0.24,
                            1
                        ),

                        background-color 0.55s ease,

                        color 0.55s ease,

                        box-shadow 0.55s ease;
                }


                /* =====================================================
                   DARK THEME
                ===================================================== */

                .dsa-navbar.dark-theme {

                    background:
                        #080907;

                    color:
                        #F1F0EA;

                    box-shadow:
                        0 10px 40px
                        rgba(0, 0, 0, 0.42);
                }


                /* =====================================================
                   OPEN NAVBAR
                ===================================================== */

                /* =====================================================
                   OPEN NAVBAR (BASE GEOMETRY)
                ===================================================== */

                .dsa-navbar.open {
                    width: calc(100% - 80px);
                    max-width: 1380px;
                    height: 520px;
                    padding: 0 44px 26px;
                    border-radius: 28px;
                    overflow: hidden;
                    position: relative;
                }

                /* Counteract .dsa-home page zoom (0.9) so opened Navbar on Home
                   matches the exact full expanded height (520px) and visual width (1380px) of the Topic-page Navbar */
                .dsa-home .dsa-navbar.open,
                .dsa-navbar.is-home.open {
                    height: calc(520px / 0.9);
                    width: calc(100% - (80px / 0.9));
                    max-width: calc(1380px / 0.9);
                }

                /* =====================================================
                   OPEN NAVBAR: LIGHT THEME (when closed is light)
                ===================================================== */

                .dsa-navbar.open:not(.dark-theme) {
                    background: #ffffff;
                    color: #111111;
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18), 0 8px 35px rgba(0, 0, 0, 0.12);
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-watermark {
                    opacity: 0.06;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-menu {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-menu-icon span {
                    background: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-logo-solid {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-logo-outline {
                    color: transparent;
                    -webkit-text-stroke: 1.2px #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-logo-sub {
                    color: #777777;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-cta {
                    background: #111111;
                    color: #ffffff;
                    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.15);
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-cta span {
                    color: #ffffff;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-section-label,
                .dsa-navbar.open:not(.dark-theme) .dsa-explore-label {
                    color: #777777;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic:not(:last-child) {
                    border-right: 1px solid rgba(0, 0, 0, 0.08);
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic-number {
                    color: #888888;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic-title {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic:hover .dsa-topic-title {
                    color: #000000;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic-description {
                    color: #666666;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-topic:hover .dsa-topic-description {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-explore-button {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-explore-button:hover {
                    color: #000000;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-user-card {
                    background: rgba(0, 0, 0, 0.04);
                    border: 1px solid rgba(0, 0, 0, 0.08);
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-user-name {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-user-email {
                    color: #666666;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-logout-button {
                    border: 1px solid rgba(0, 0, 0, 0.16);
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-logout-button:hover {
                    border-color: rgba(0, 0, 0, 0.35);
                    background: rgba(0, 0, 0, 0.05);
                    color: #000000;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-footer {
                    border-top: 1px solid rgba(0, 0, 0, 0.08);
                    color: #777777;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-footer-brand {
                    color: #111111;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-footer-dot,
                .dsa-navbar.open:not(.dark-theme) .dsa-footer-tagline,
                .dsa-navbar.open:not(.dark-theme) .dsa-footer-right {
                    color: #777777;
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-footer-pipe {
                    color: rgba(0, 0, 0, 0.15);
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-footer-right span:hover {
                    color: #111111;
                }

                /* =====================================================
                   OPEN NAVBAR: DARK THEME (when closed is dark)
                ===================================================== */

                .dsa-navbar.dark-theme.open {
                    background: #080907;
                    color: #F1F0EA;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255, 255, 255, 0.03);
                }

                .dsa-navbar.dark-theme.open .dsa-navbar-watermark {
                    opacity: 0.14;
                }

                .dsa-navbar.dark-theme.open .dsa-navbar-menu {
                    color: #E5E7EB;
                }

                .dsa-navbar.dark-theme.open .dsa-menu-icon span {
                    background: #E5E7EB;
                }

                .dsa-navbar.dark-theme.open .dsa-logo-solid {
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-logo-outline {
                    color: transparent;
                    -webkit-text-stroke: 1.2px #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-logo-sub {
                    color: #6B7280;
                }

                .dsa-navbar.dark-theme.open .dsa-navbar-cta {
                    background: #F1F0EA;
                    color: #080907;
                    box-shadow: 0 0 20px rgba(255, 255, 255, 0.12);
                }

                .dsa-navbar.dark-theme.open .dsa-navbar-cta span {
                    color: #080907;
                }

                .dsa-navbar.dark-theme.open .dsa-section-label,
                .dsa-navbar.dark-theme.open .dsa-explore-label {
                    color: #9CA3AF;
                }

                .dsa-navbar.dark-theme.open .dsa-topic {
                    color: #F1F0EA;
                }

                .dsa-navbar.dark-theme.open .dsa-topic:not(:last-child) {
                    border-right: 1px solid rgba(255, 255, 255, 0.08);
                }

                .dsa-navbar.dark-theme.open .dsa-topic-number {
                    color: #6B7280;
                }

                .dsa-navbar.dark-theme.open .dsa-topic-title {
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-topic:hover .dsa-topic-title {
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-topic-description {
                    color: #8E95A5;
                }

                .dsa-navbar.dark-theme.open .dsa-topic:hover .dsa-topic-description {
                    color: #CBD5E1;
                }

                .dsa-navbar.dark-theme.open .dsa-explore-button {
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-explore-button:hover {
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-user-card {
                    background: rgba(255, 255, 255, 0.04);
                    border: 1px solid rgba(255, 255, 255, 0.12);
                }

                .dsa-navbar.dark-theme.open .dsa-user-name {
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-user-email {
                    color: #6B7280;
                }

                .dsa-navbar.dark-theme.open .dsa-logout-button {
                    border: 1px solid rgba(255, 255, 255, 0.22);
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-logout-button:hover {
                    border-color: rgba(255, 255, 255, 0.6);
                    background: rgba(255, 255, 255, 0.06);
                    color: #FFFFFF;
                }

                .dsa-navbar.dark-theme.open .dsa-navbar-footer {
                    border-top: 1px solid rgba(255, 255, 255, 0.07);
                    color: #6B7280;
                }

                .dsa-navbar.dark-theme.open .dsa-footer-brand {
                    color: #D1D5DB;
                }

                .dsa-navbar.dark-theme.open .dsa-footer-dot,
                .dsa-navbar.dark-theme.open .dsa-footer-tagline,
                .dsa-navbar.dark-theme.open .dsa-footer-right {
                    color: #6B7280;
                }

                .dsa-navbar.dark-theme.open .dsa-footer-pipe {
                    color: rgba(255, 255, 255, 0.15);
                }

                .dsa-navbar.dark-theme.open .dsa-footer-right span:hover {
                    color: #FFFFFF;
                }

                /* =====================================================
                   WATERMARK BACKGROUND (SUBTLE GEOMETRIC WIREFRAME)
                ===================================================== */

                .dsa-navbar-watermark {
                    position: absolute;
                    right: 0px;
                    bottom: -15px;
                    width: 360px;
                    height: 360px;
                    pointer-events: none;
                    z-index: 1;
                }

                .dsa-navbar-watermark svg {
                    width: 100%;
                    height: 100%;
                }

                /* =====================================================
                   EDITORIAL DECORATIVE TYPOGRAPHY
                ===================================================== */

                .dsa-navbar-editorial-bg {
                    position: absolute;
                    right: -4px;
                    bottom: 40px;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    pointer-events: none;
                    user-select: none;
                    z-index: 1;
                    font-family: 'Outfit', sans-serif;
                    font-size: clamp(52px, 6.2vw, 86px);
                    font-weight: 900;
                    line-height: 0.82;
                    letter-spacing: -0.055em;
                    text-transform: uppercase;
                    text-align: right;
                    white-space: nowrap;
                }

                .dsa-navbar-editorial-bg span {
                    display: block;
                }

                /* Light theme: solid lines use muted text color, final line is outlined */
                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-editorial-bg .dsa-editorial-solid {
                    color: rgba(17, 17, 17, 0.28);
                }

                .dsa-navbar.open:not(.dark-theme) .dsa-navbar-editorial-bg .dsa-editorial-outline {
                    color: transparent;
                    -webkit-text-stroke: 1.8px rgba(17, 17, 17, 0.42);
                }

                /* Dark theme: solid lines use muted text color, final line is outlined */
                .dsa-navbar.dark-theme.open .dsa-navbar-editorial-bg .dsa-editorial-solid {
                    color: rgba(241, 240, 234, 0.28);
                }

                .dsa-navbar.dark-theme.open .dsa-navbar-editorial-bg .dsa-editorial-outline {
                    color: transparent;
                    -webkit-text-stroke: 1.8px rgba(241, 240, 234, 0.50);
                }

                /* =====================================================
                   TOPIC-PAGE OPENED NAVBAR: SPECIFIC POSITION & SCALE
                   Fits precisely within the empty area between Explore/Sign-up and Footer
                ===================================================== */

                .dsa-navbar.open:not(.is-home) .dsa-navbar-editorial-bg {
                    bottom: 46px;
                    right: 0;
                    font-size: clamp(38px, 4.0vw, 52px);
                    line-height: 0.82;
                    letter-spacing: -0.05em;
                }

                /* =====================================================
                   TOP BAR
                ===================================================== */

                .dsa-navbar-top {
                    position: relative;
                    width: 100%;
                    height: 70px;
                    min-height: 70px;
                    flex: 0 0 70px;
                    display: grid;
                    grid-template-columns: 1fr auto 1fr;
                    align-items: center;
                    z-index: 20;
                }

                /* =====================================================
                   MENU / CLOSE BUTTON
                ===================================================== */

                .dsa-navbar-menu {
                    justify-self: start;
                    align-self: center;
                    height: 44px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin: 0;
                    padding: 0 4px;
                    background: transparent;
                    color: #111111;
                    border: none;
                    outline: none;
                    cursor: pointer;
                    font-family: 'Inter', sans-serif;
                    font-size: 12px;
                    font-weight: 600;
                    letter-spacing: 0.12em;
                    line-height: 1;
                    white-space: nowrap;
                    text-transform: uppercase;
                    transition: color 0.3s ease, opacity 0.25s ease, transform 0.25s ease;
                }

                .dsa-navbar.dark-theme:not(.open) .dsa-navbar-menu {
                    color: #F1EFE8;
                }

                .dsa-navbar-menu:hover {
                    opacity: 0.8;
                    transform: translateY(-0.5px);
                }

                /* =====================================================
                   MENU ICON
                ===================================================== */

                .dsa-menu-icon {
                    position: relative;
                    width: 13px;
                    height: 13px;
                    display: block;
                    flex-shrink: 0;
                    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .dsa-navbar-menu:hover .dsa-menu-icon {
                    transform: rotate(90deg);
                }

                .dsa-menu-icon span {
                    position: absolute;
                    left: 0;
                    top: 6px;
                    width: 13px;
                    height: 1.5px;
                    background: #111111;
                    transform-origin: center;
                    transition: background 0.45s ease;
                }

                .dsa-navbar.dark-theme:not(.open) .dsa-menu-icon span {
                    background: #F1EFE8;
                }

                .dsa-menu-icon span:first-child {
                    transform: rotate(45deg);
                }

                .dsa-menu-icon span:last-child {
                    transform: rotate(-45deg);
                }

                /* =====================================================
                   LOGO / BRAND
                ===================================================== */

                .dsa-navbar-logo {
                    justify-self: center;
                    align-self: center;
                    height: 52px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    margin: 0;
                    padding: 0;
                    background: transparent;
                    color: #111111;
                    border: none;
                    outline: none;
                    cursor: pointer;
                    line-height: 1;
                    white-space: nowrap;
                    text-transform: uppercase;
                    transition: opacity 0.25s ease, transform 0.25s ease;
                }

                .dsa-navbar-logo:hover {
                    opacity: 0.9;
                    transform: scale(1.01);
                }

                /* Closed state logo styling */
                .dsa-navbar:not(.open) .dsa-navbar-logo {
                    font-family: 'Outfit', sans-serif;
                    font-size: 21px;
                    font-weight: 800;
                    letter-spacing: -0.025em;
                }

                .dsa-navbar.dark-theme:not(.open) .dsa-navbar-logo {
                    color: #F1EFE8;
                }

                /* Open state logo styling */
                .dsa-logo-brand-wrap {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'Outfit', sans-serif;
                    font-size: 26px;
                    font-weight: 800;
                    letter-spacing: -0.015em;
                    line-height: 1;
                }

                .dsa-logo-solid {
                    color: #111111;
                }

                .dsa-logo-outline {
                    color: transparent;
                    -webkit-text-stroke: 1.2px #111111;
                    margin-left: 0.5px;
                }

                .dsa-logo-sub {
                    font-family: 'Inter', sans-serif;
                    font-size: 8.5px;
                    font-weight: 600;
                    letter-spacing: 0.38em;
                    color: #777777;
                    text-transform: uppercase;
                    margin-top: 4px;
                    margin-left: 0.38em;
                    line-height: 1;
                }

                /* =====================================================
                   CTA AREA
                ===================================================== */

                .dsa-navbar-cta-area {
                    justify-self: end;
                    align-self: center;
                    height: 100%;
                    display: flex;
                    align-items: center;
                }

                /* =====================================================
                   CTA (CONTINUE LEARNING)
                ===================================================== */

                .dsa-navbar-cta {
                    min-width: 175px;
                    height: 40px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    margin: 0;
                    padding: 0 22px;
                    border: none;
                    outline: none;
                    border-radius: 999px;
                    background: #111111;
                    color: #ffffff;
                    cursor: pointer;
                    font-family: 'Inter', sans-serif;
                    font-size: 13px;
                    font-weight: 600;
                    letter-spacing: -0.01em;
                    line-height: 1;
                    white-space: nowrap;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
                                background-color 0.45s ease,
                                color 0.45s ease,
                                box-shadow 0.25s ease;
                }

                .dsa-navbar.dark-theme:not(.open) .dsa-navbar-cta {
                    background: #F1F0EA;
                    color: #080907;
                }

                .dsa-navbar-cta:hover {
                    transform: translateY(-1.5px);
                    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.25);
                }

                .dsa-navbar.cta span,
                .dsa-navbar-cta span {
                    display: inline-block;
                    font-size: 13.5px;
                    line-height: 1;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .dsa-navbar-cta:hover span {
                    transform: translate(2.5px, -2px);
                }

                /* =====================================================
                   CONTENT
                ===================================================== */

                .dsa-navbar-content {
                    flex: 1;
                    min-height: 0;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(16px);
                    position: relative;
                    z-index: 2;
                    transition: opacity 0.35s ease,
                                transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
                }

                .dsa-navbar.open .dsa-navbar-content {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(0);
                    transition-delay: 0.22s;
                }

                /* =====================================================
                   SECTION LABELS WITH GLOWING BLUE ACCENT LINE
                ===================================================== */

                .dsa-section-label {
                    margin-top: 14px;
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #777777;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.22em;
                    line-height: 1;
                    text-transform: uppercase;
                }

                .dsa-accent-line {
                    display: inline-block;
                    width: 36px;
                    height: 1.5px;
                    background: linear-gradient(90deg, #3B82F6 0%, rgba(59, 130, 246, 0) 100%);
                    border-radius: 2px;
                }

                /* =====================================================
                   TOPIC GRID (4 COLUMNS WITH VERTICAL DIVIDERS)
                ===================================================== */

                .dsa-topic-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 0;
                    position: relative;
                    z-index: 2;
                }

                .dsa-topic {
                    padding: 0 28px 0 0;
                    margin: 0;
                    background: transparent;
                    color: #111111;
                    border: none;
                    outline: none;
                    text-align: left;
                    cursor: pointer;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    opacity: 0;
                    transform: translateY(18px);
                    transition: opacity 0.5s ease,
                                transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
                }

                .dsa-topic:not(:last-child) {
                    border-right: 1px solid rgba(0, 0, 0, 0.08);
                }

                .dsa-topic:not(:first-child) {
                    padding-left: 32px;
                }

                .dsa-navbar.open .dsa-topic:nth-child(1) {
                    opacity: 1;
                    transform: translateY(0);
                    transition-delay: 0.28s;
                }

                .dsa-navbar.open .dsa-topic:nth-child(2) {
                    opacity: 1;
                    transform: translateY(0);
                    transition-delay: 0.34s;
                }

                .dsa-navbar.open .dsa-topic:nth-child(3) {
                    opacity: 1;
                    transform: translateY(0);
                    transition-delay: 0.40s;
                }

                .dsa-navbar.open .dsa-topic:nth-child(4) {
                    opacity: 1;
                    transform: translateY(0);
                    transition-delay: 0.46s;
                }

                .dsa-topic:hover {
                    transform: translateY(-2px);
                }

                /* =====================================================
                   TOPIC NUMBER & DASH
                ===================================================== */

                .dsa-topic-num-row {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 8px;
                }

                .dsa-topic-number {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.08em;
                    color: #888888;
                    transition: color 0.3s ease;
                }

                .dsa-topic-dash {
                    display: inline-block;
                    width: 20px;
                    height: 1px;
                    background: rgba(59, 130, 246, 0.4);
                    transition: background 0.3s ease, width 0.3s ease;
                }

                .dsa-topic:hover .dsa-topic-number {
                    color: #3B82F6;
                }

                .dsa-topic:hover .dsa-topic-dash {
                    background: #3B82F6;
                    width: 26px;
                }

                /* =====================================================
                   TOPIC TITLE & ELECTRIC BLUE ARROW
                ===================================================== */

                .dsa-topic-title {
                    font-family: 'Outfit', sans-serif;
                    font-size: 28px;
                    font-weight: 700;
                    letter-spacing: -0.035em;
                    line-height: 1.1;
                    color: #111111;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    margin-top: 2px;
                    transition: color 0.3s ease;
                }

                .dsa-topic-arrow {
                    color: #3B82F6;
                    font-size: 18px;
                    font-weight: 700;
                    display: inline-block;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .dsa-topic:hover .dsa-topic-arrow {
                    transform: translate(3px, -3px);
                }

                /* =====================================================
                   TOPIC DESCRIPTION
                ===================================================== */

                .dsa-topic-description {
                    margin-top: 10px;
                    color: #666666;
                    font-family: 'Inter', sans-serif;
                    font-size: 12.5px;
                    line-height: 1.45;
                    font-weight: 400;
                    max-width: 230px;
                    transition: color 0.3s ease;
                }

                /* =====================================================
                   EXPLORE SECTION LABEL
                ===================================================== */

                .dsa-explore-label {
                    margin-top: 20px;
                    margin-bottom: 12px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #777777;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px;
                    font-weight: 600;
                    letter-spacing: 0.22em;
                    line-height: 1;
                    text-transform: uppercase;
                }

                /* =====================================================
                   EXPLORE & USER SECTION
                ===================================================== */

                .dsa-explore {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 24px;
                    position: relative;
                    z-index: 2;
                }

                .dsa-explore-links {
                    display: flex;
                    align-items: center;
                    gap: 36px;
                }

                .dsa-explore-button {
                    position: relative;
                    padding: 0 0 6px 0;
                    margin: 0;
                    background: transparent;
                    color: #111111;
                    border: none;
                    outline: none;
                    cursor: pointer;
                    font-family: 'Outfit', sans-serif;
                    font-size: 22px;
                    font-weight: 700;
                    letter-spacing: -0.025em;
                    line-height: 1;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    transition: color 0.3s ease;
                }

                .dsa-explore-arrow {
                    color: #3B82F6;
                    font-size: 16px;
                    font-weight: 700;
                    display: inline-block;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .dsa-explore-button:hover .dsa-explore-arrow {
                    transform: translate(2.5px, -2.5px);
                }

                .dsa-explore-button::after {
                    content: "";
                    position: absolute;
                    left: 0;
                    bottom: 0;
                    width: 100%;
                    height: 2.5px;
                    background: #3B82F6;
                    border-radius: 2px;
                    transform: scaleX(0);
                    transform-origin: left;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .dsa-explore-button.active::after,
                .dsa-explore-button:hover::after {
                    transform: scaleX(1);
                }

                /* =====================================================
                   USER PROFILE & LOGOUT
                ===================================================== */

                .dsa-user-section {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-left: auto;
                }

                .dsa-user-card {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 4px 16px 4px 4px;
                    background: rgba(0, 0, 0, 0.04);
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    border-radius: 999px;
                    transition: border-color 0.25s ease;
                }

                .dsa-user-avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    overflow: hidden;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-family: 'Inter', sans-serif;
                    font-size: 11.5px;
                    font-weight: 700;
                    flex-shrink: 0;
                    background: #3B82F6;
                    color: #FFFFFF;
                }

                .dsa-user-avatar-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .dsa-user-avatar-fallback {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    letter-spacing: 0.02em;
                }

                .dsa-user-details {
                    display: flex;
                    flex-direction: column;
                    text-align: left;
                    min-width: 0;
                    max-width: 180px;
                }

                .dsa-user-name {
                    font-family: 'Outfit', sans-serif;
                    font-size: 11.5px;
                    font-weight: 700;
                    color: #111111;
                    letter-spacing: 0.04em;
                    text-transform: uppercase;
                    line-height: 1.25;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .dsa-user-email {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 9.5px;
                    color: #666666;
                    line-height: 1.2;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .dsa-logout-button {
                    position: relative;
                    padding: 6px 18px;
                    background: transparent;
                    border: 1px solid rgba(0, 0, 0, 0.16);
                    border-radius: 999px;
                    color: #111111;
                    font-family: 'Inter', sans-serif;
                    font-size: 12px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    outline: none;
                }

                .dsa-logout-button:hover {
                    border-color: rgba(0, 0, 0, 0.35);
                    background: rgba(0, 0, 0, 0.05);
                    color: #000000;
                    transform: translateY(-0.5px);
                }

                /* =====================================================
                   FOOTER
                ===================================================== */

                .dsa-navbar-footer {
                    margin-top: auto;
                    padding-top: 16px;
                    border-top: 1px solid rgba(0, 0, 0, 0.08);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 11px;
                    letter-spacing: 0.04em;
                    position: relative;
                    z-index: 2;
                }

                .dsa-footer-left {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .dsa-footer-brand {
                    color: #111111;
                    font-weight: 600;
                }

                .dsa-footer-dot {
                    color: #777777;
                }

                .dsa-footer-tagline {
                    color: #777777;
                }

                .dsa-footer-right {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    color: #777777;
                }

                .dsa-footer-pipe {
                    color: rgba(0, 0, 0, 0.15);
                    font-size: 10px;
                }

                .dsa-footer-right span {
                    cursor: pointer;
                    transition: color 0.2s ease;
                }

                .dsa-footer-right span:hover {
                    color: #111111;
                }

                /* =====================================================
                   TABLET
                ===================================================== */

                @media (max-width: 900px) {

                    .dsa-navbar {
                        width: calc(100% - 30px);
                        height: 66px;
                        margin-top: 12px;
                        padding-left: 20px;
                    }

                    .dsa-navbar.open {
                        width: calc(100% - 24px);
                        height: calc(100vh - 24px);
                        margin-top: 12px;
                        padding: 0 24px 24px;
                        border-radius: 26px;
                        overflow-y: auto;
                    }

                    .dsa-navbar-top {
                        height: 66px;
                        min-height: 66px;
                        flex-basis: 66px;
                    }

                    .dsa-navbar:not(.open) .dsa-navbar-logo {
                        font-size: 17px;
                    }

                    .dsa-logo-brand-wrap {
                        font-size: 20px;
                    }

                    .dsa-logo-sub {
                        font-size: 7.5px;
                    }

                    .dsa-navbar-cta {
                        min-width: 140px;
                        font-size: 11.5px;
                    }

                    .dsa-topic-grid {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 20px;
                    }

                    .dsa-topic {
                        border-right: none !important;
                        padding: 0 !important;
                    }

                    .dsa-explore {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 18px;
                    }

                    .dsa-explore-links {
                        gap: 28px;
                    }

                    .dsa-user-section {
                        margin-left: 0;
                        width: 100%;
                        justify-content: space-between;
                    }

                    .dsa-navbar-editorial-bg,
                    .dsa-navbar.open:not(.is-home) .dsa-navbar-editorial-bg {
                        right: 4px;
                        bottom: 46px;
                        font-size: clamp(32px, 4.4vw, 46px);
                        line-height: 0.84;
                    }
                }

                /* =====================================================
                   MOBILE
                ===================================================== */

                @media (max-width: 600px) {

                    .dsa-navbar-editorial-bg {
                        display: none;
                    }

                    .dsa-navbar {
                        width: calc(100% - 20px);
                        height: 62px;
                        margin-top: 10px;
                        padding: 0 7px 0 16px;
                    }

                    .dsa-navbar.open {
                        width: calc(100% - 16px);
                        height: calc(100vh - 16px);
                        margin-top: 8px;
                        padding: 0 18px 18px;
                    }

                    .dsa-navbar-top {
                        height: 62px;
                        min-height: 62px;
                        flex-basis: 62px;
                    }

                    .dsa-navbar-menu {
                        font-size: 11px;
                        gap: 6px;
                    }

                    .dsa-navbar:not(.open) .dsa-navbar-logo {
                        font-size: 15px;
                    }

                    .dsa-logo-brand-wrap {
                        font-size: 18px;
                    }

                    .dsa-logo-sub {
                        font-size: 7px;
                        letter-spacing: 0.25em;
                    }

                    .dsa-navbar-cta {
                        min-width: auto;
                        height: 36px;
                        padding: 0 12px;
                        font-size: 10.5px;
                    }

                    .dsa-topic-grid {
                        grid-template-columns: 1fr;
                        gap: 18px;
                    }

                    .dsa-topic-title {
                        font-size: 22px;
                    }

                    .dsa-explore {
                        gap: 16px;
                    }

                    .dsa-explore-links {
                        gap: 20px;
                        flex-wrap: wrap;
                    }

                    .dsa-explore-button {
                        font-size: 18px;
                    }

                    .dsa-navbar-footer {
                        flex-direction: column;
                        align-items: flex-start;
                        gap: 10px;
                    }
                }

                @media (max-width: 360px) {
                    .dsa-navbar {
                        width: calc(100% - 14px);
                        max-width: calc(100vw - 14px);
                        padding: 0 4px 0 8px;
                    }

                    .dsa-navbar-top {
                        gap: 3px;
                    }

                    .dsa-navbar-menu {
                        font-size: 10px;
                        gap: 4px;
                        padding: 0 2px;
                    }

                    .dsa-navbar:not(.open) .dsa-navbar-logo {
                        font-size: 13px;
                    }

                    .dsa-logo-brand-wrap {
                        font-size: 14.5px;
                    }

                    .dsa-logo-sub {
                        font-size: 6px;
                        letter-spacing: 0.16em;
                    }

                    .dsa-navbar-cta {
                        padding: 0 8px;
                        font-size: 9.5px;
                        gap: 4px;
                    }
                }

            `}</style>


            {/* =====================================================
                NAVBAR
            ===================================================== */}

            <div className="dsa-navbar-wrapper">

                <nav
                    className={`
                        dsa-navbar
                        ${menuOpen ? "open" : ""}
                        ${isDark ? "dark-theme" : ""}
                        ${isHome ? "is-home" : ""}
                    `}
                >

                    {/* =================================================
                        TOP BAR
                    ================================================= */}

                    <div className="dsa-navbar-top">

                        {/* MENU */}

                        <button
                            type="button"
                            className="dsa-navbar-menu"
                            onClick={toggleMenu}
                        >

                            <span className="dsa-menu-icon">
                                <span />
                                <span />
                            </span>

                            <span>
                                {menuOpen
                                    ? "CLOSE"
                                    : "MENU"}
                            </span>

                        </button>


                        {/* LOGO */}

                        <button
                            type="button"
                            className="dsa-navbar-logo"
                            onClick={goHome}
                        >
                            {menuOpen ? (
                                <>
                                    <div className="dsa-logo-brand-wrap">
                                        <span className="dsa-logo-solid">ALGO</span>
                                        <span className="dsa-logo-outline">FORGE</span>
                                    </div>
                                    <div className="dsa-logo-sub">
                                        LEARN . PRACTICE . MASTER
                                    </div>
                                </>
                            ) : (
                                "AlgoForge"
                            )}
                        </button>


                        {/* CTA */}

                        <div className="dsa-navbar-cta-area">

                            <button
                                type="button"
                                className="dsa-navbar-cta"
                                onClick={
                                    user
                                        ? goHome
                                        : goSignup
                                }
                            >

                                {user
                                    ? "Continue Learning"
                                    : "Start Learning"}

                                <span>↗</span>

                            </button>

                        </div>

                    </div>


                    {/* =================================================
                        OPEN MENU
                    ================================================= */}

                    <div className="dsa-navbar-content">



                        {/* WATERMARK GRAPHIC BEHIND TOPICS/EXPLORE */}
                        <div className="dsa-navbar-watermark" aria-hidden="true">
                            <svg viewBox="0 0 380 380" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M190 30L340 310H250L190 190L130 310H40L190 30Z" stroke="#3B82F6" strokeWidth="1.2" strokeOpacity="0.35" />
                                <path d="M190 30L190 190" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.25" />
                                <path d="M130 310L250 310" stroke="#3B82F6" strokeWidth="1" strokeOpacity="0.25" />
                                <path d="M190 190L340 310" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.2" />
                                <path d="M190 190L40 310" stroke="#3B82F6" strokeWidth="0.8" strokeOpacity="0.2" />
                                <path d="M100 230L280 230" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.3" />
                                <path d="M190 80L290 280H230L190 200L150 280H90L190 80Z" stroke="#6366F1" strokeWidth="0.8" strokeOpacity="0.25" />
                                <circle cx="190" cy="30" r="3.5" fill="#3B82F6" fillOpacity="0.6" />
                                <circle cx="190" cy="190" r="3.5" fill="#3B82F6" fillOpacity="0.6" />
                                <circle cx="40" cy="310" r="3.5" fill="#3B82F6" fillOpacity="0.6" />
                                <circle cx="340" cy="310" r="3.5" fill="#3B82F6" fillOpacity="0.6" />
                                <circle cx="130" cy="310" r="2.5" fill="#3B82F6" fillOpacity="0.5" />
                                <circle cx="250" cy="310" r="2.5" fill="#3B82F6" fillOpacity="0.5" />
                            </svg>
                        </div>

                        {/* LEARN */}

                        <div className="dsa-section-label">
                            <span>LEARN</span>
                            <span className="dsa-accent-line" />
                        </div>


                        {/* TOPICS */}

                        <div className="dsa-topic-grid">

                            <button
                                type="button"
                                className="dsa-topic"
                                onClick={() =>
                                    goTopic("/arrays")
                                }
                            >

                                <div className="dsa-topic-num-row">
                                    <span className="dsa-topic-number">
                                        01
                                    </span>
                                    <span className="dsa-topic-dash" />
                                </div>

                                <span className="dsa-topic-title">
                                    Arrays <span className="dsa-topic-arrow">↗</span>
                                </span>

                                <span className="dsa-topic-description">
                                    Build the foundation
                                    of data structures
                                    and algorithms.
                                </span>

                            </button>


                            <button
                                type="button"
                                className="dsa-topic"
                                onClick={() =>
                                    goTopic("/linked-list")
                                }
                            >

                                <div className="dsa-topic-num-row">
                                    <span className="dsa-topic-number">
                                        02
                                    </span>
                                    <span className="dsa-topic-dash" />
                                </div>

                                <span className="dsa-topic-title">
                                    Linked List <span className="dsa-topic-arrow">↗</span>
                                </span>

                                <span className="dsa-topic-description">
                                    Understand nodes,
                                    pointers and
                                    connections.
                                </span>

                            </button>


                            <button
                                type="button"
                                className="dsa-topic"
                                onClick={() =>
                                    goTopic("/trees")
                                }
                            >

                                <div className="dsa-topic-num-row">
                                    <span className="dsa-topic-number">
                                        03
                                    </span>
                                    <span className="dsa-topic-dash" />
                                </div>

                                <span className="dsa-topic-title">
                                    Trees <span className="dsa-topic-arrow">↗</span>
                                </span>

                                <span className="dsa-topic-description">
                                    Explore hierarchical
                                    structures and
                                    traversal.
                                </span>

                            </button>


                            <button
                                type="button"
                                className="dsa-topic"
                                onClick={() =>
                                    goTopic("/graphs")
                                }
                            >

                                <div className="dsa-topic-num-row">
                                    <span className="dsa-topic-number">
                                        04
                                    </span>
                                    <span className="dsa-topic-dash" />
                                </div>

                                <span className="dsa-topic-title">
                                    Graphs <span className="dsa-topic-arrow">↗</span>
                                </span>

                                <span className="dsa-topic-description">
                                    Master traversal,
                                    connections and
                                    shortest paths.
                                </span>

                            </button>

                        </div>


                        {/* EXPLORE */}

                        <div className="dsa-explore-label">
                            <span>EXPLORE</span>
                            <span className="dsa-accent-line" />
                        </div>


                        <div className="dsa-explore">

                            <div className="dsa-explore-links">
                                <button
                                    type="button"
                                    className={`dsa-explore-button ${pathname.includes("roadmap") || (isHome && !pathname.includes("quiz")) ? "active" : ""}`}
                                    onClick={() =>
                                        scrollToSection(
                                            "roadmap"
                                        )
                                    }
                                >
                                    Roadmap <span className="dsa-explore-arrow">↗</span>
                                </button>

                                <button
                                    type="button"
                                    className={`dsa-explore-button ${pathname === "/topics" ? "active" : ""}`}
                                    onClick={() =>
                                        scrollToSection(
                                            "topics"
                                        )
                                    }
                                >
                                    Topics <span className="dsa-explore-arrow">↗</span>
                                </button>

                                <button
                                    type="button"
                                    className={`dsa-explore-button ${pathname.includes("quiz") ? "active" : ""}`}
                                    onClick={() =>
                                        scrollToSection(
                                            "quiz"
                                        )
                                    }
                                >
                                    Quiz <span className="dsa-explore-arrow">↗</span>
                                </button>

                                {!user && (
                                    <button
                                        type="button"
                                        className="dsa-explore-button"
                                        onClick={goLogin}
                                    >
                                        Login <span className="dsa-explore-arrow">↗</span>
                                    </button>
                                )}
                            </div>

                            {user ? (
                                <div className="dsa-user-section">
                                    <div className="dsa-user-card">
                                        <div className="dsa-user-avatar">
                                            {userAvatar ? (
                                                <img
                                                    src={userAvatar}
                                                    alt={displayName}
                                                    className="dsa-user-avatar-img"
                                                    referrerPolicy="no-referrer"
                                                    onError={(e) => {
                                                        e.target.style.display = "none";
                                                    }}
                                                />
                                            ) : null}
                                            <span
                                                className="dsa-user-avatar-fallback"
                                                style={{
                                                    display: userAvatar
                                                        ? "none"
                                                        : "flex",
                                                }}
                                            >
                                                {initials}
                                            </span>
                                        </div>

                                        <div className="dsa-user-details">
                                            <span className="dsa-user-name">
                                                {displayName}
                                            </span>
                                            <span className="dsa-user-email">
                                                {userEmail}
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        className="dsa-logout-button"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <div className="dsa-user-section">
                                    <button
                                        type="button"
                                        className="dsa-logout-button"
                                        onClick={goSignup}
                                    >
                                        Sign Up
                                    </button>
                                </div>
                            )}

                        </div>


                        {/* EDITORIAL DECORATIVE TYPOGRAPHY */}
                        <div className="dsa-navbar-editorial-bg" aria-hidden="true">
                            <span className="dsa-editorial-solid">LEARN.</span>
                            <span className="dsa-editorial-solid">PRACTICE.</span>
                            <span className="dsa-editorial-outline">MASTER.</span>
                        </div>


                        {/* FOOTER */}

                        <div className="dsa-navbar-footer">

                            <div className="dsa-footer-left">

                                <span className="dsa-footer-brand">
                                    AlgoForge
                                </span>

                                <span className="dsa-footer-dot">
                                    ·
                                </span>

                                <span className="dsa-footer-tagline">
                                    Learn. Practice. Master.
                                </span>

                            </div>


                            <div className="dsa-footer-right">

                                <span>
                                    2026
                                </span>

                                <span className="dsa-footer-pipe">|</span>

                                <span onClick={() => { closeMenu(); navigate("/privacy"); }}>
                                    Privacy
                                </span>

                                <span className="dsa-footer-pipe">|</span>

                                <span onClick={() => { closeMenu(); navigate("/terms"); }}>
                                    Terms
                                </span>

                            </div>

                        </div>

                    </div>

                </nav>

            </div>

            {/* Reserved vertical space for floating navbar on internal pages */}
            {!isHome && !hideSpacer && (
                <div
                    className="dsa-navbar-spacer"
                    aria-hidden="true"
                />
            )}
        </>
    );
}

export default Navbar;