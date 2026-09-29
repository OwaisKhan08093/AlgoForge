import { useState } from "react";
import { Routes, Route, Outlet,useLocation,} from "react-router-dom";

import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Roadmap from "./pages/Roadmap";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";






import Strings from "./pages/topics/Strings";
import Searching from "./pages/topics/Searching";
import Arrays from "./pages/topics/Arrays";
import Sorting from "./pages/topics/Sorting";
import Stack from "./pages/topics/Stack";
import Queue from "./pages/topics/Queue";
import LinkedList from "./pages/topics/LinkedList";
import Recursion from "./pages/topics/Recursion";
import Backtracking from "./pages/topics/Backtracking";
import Trees from "./pages/topics/Trees";
import BST from "./pages/topics/BST";
import Heap from "./pages/topics/Heap";
import Hashing from "./pages/topics/Hashing";
import Graphs from "./pages/topics/Graphs";
import MST from "./pages/topics/MST";
import Dkst from "./pages/topics/Dkst";
import FloydWarshall from "./pages/topics/Floydwarshall";
import BellmanFord from "./pages/topics/BellmanFord";
import DynamicProgramming from "./pages/topics/Dynamicprogramming";
import GreedyAlgorithms from "./pages/topics/GreedyAlgorithms";
import Trie from "./pages/topics/Trie";
import CppStl from "./pages/topics/CppStl";
import ProgrammingMath from "./pages/topics/ProgrammingMath";
import ComplexityAnalyzer from "./pages/ComplexityAnalyzer";

import IntroOverlay from "./components/IntroOverlay";
import ScrollToTop from "./components/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

import AIButton from "./components/ai/AIButton";
import AIChat from "./components/ai/AIChat";

import Dashboard from "./admin/pages/Dashboard";
import Users from "./admin/pages/Users";

import LoginHistory from "./admin/pages/LoginHistory";
import ActiveSessions from "./admin/pages/ActiveSessions";

function ProtectedLayout() {
    return (
        <ProtectedRoute>
            <Outlet />
        </ProtectedRoute>
    );
}

/* ─────────────────────────────────────────────────────────
   Routes where AI ChatBot is allowed (Learning Pages only)
───────────────────────────────────────────────────────── */
const LEARNING_ROUTES = [
    "/",
    "/topics",
    "/roadmap",
    "/arrays",
    "/strings",
    "/searching",
    "/sorting",
    "/stack",
    "/queue",
    "/linked-list",
    "/recursion",
    "/backtracking",
    "/trees",
    "/bst",
    "/heap",
    "/hashing",
    "/graphs",
    "/mst",
    "/dijkstra",
    "/floyd-warshall",
    "/bellman-ford",
    "/dynamic-programming",
    "/greedy",
    "/trie",
    "/cpp-stl",
    "/programming-math",
    "/complexity-analyzer",
];

function App() {
    const [openAI, setOpenAI] = useState(false);
    const location = useLocation();

    const currentPath = location.pathname.replace(/\/+$/, "") || "/";
    const isChatBotAllowed =
        LEARNING_ROUTES.includes(currentPath) ||
        currentPath.startsWith("/quiz");

    return (
        <>
            <IntroOverlay />
            <ScrollToTop />

            <Routes>

                {/* ================= PUBLIC ROUTES ================= */}

                <Route path="/" element={<Home />} />
                <Route path="/topics" element={<Home />} />

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route
                    path="/reset-password/:token"
                    element={<ResetPassword />}
                />
                <Route path="/arrays" element={<Arrays />} />
                <Route path="/strings" element={<Strings />} />

                {/* ================= PROTECTED ROUTES ================= */}

                <Route element={<ProtectedLayout />}>

                    {/* ================= ADMIN ROUTES ================= */}

                    <Route
                        path="/admin/dashboard"
                        element={
                            <AdminRoute>
                                <Dashboard />
                            </AdminRoute>
                        }
                    />

                    <Route
                        path="/admin/users"
                        element={
                            <AdminRoute>
                                <Users />
                            </AdminRoute>
                        }
                    />
                    <Route path="/admin/login-history" element={<LoginHistory />} />
                    <Route
                        path="/admin/active-sessions"
                        element={
                            <AdminRoute>
                                <ActiveSessions />
                            </AdminRoute>
                        }
                    />

                    {/* ================= STUDENT ROUTES ================= */}

                    <Route path="/roadmap" element={<Roadmap />} />

                    <Route path="/quiz" element={<Quiz />} />
                    <Route path="/quiz/:topicId" element={<Quiz />} />

                    <Route path="/searching" element={<Searching />} />
                    <Route path="/sorting" element={<Sorting />} />
                    <Route path="/stack" element={<Stack />} />
                    <Route path="/queue" element={<Queue />} />
                    <Route path="/linked-list" element={<LinkedList />} />
                    <Route path="/recursion" element={<Recursion />} />
                    <Route path="/backtracking" element={<Backtracking />} />
                    <Route path="/trees" element={<Trees />} />
                    <Route path="/bst" element={<BST />} />
                    <Route path="/heap" element={<Heap />} />
                    <Route path="/hashing" element={<Hashing />} />
                    <Route path="/graphs" element={<Graphs />} />
                    <Route path="/mst" element={<MST />} />
                    <Route path="/dijkstra" element={<Dkst />} />
                    <Route
                        path="/floyd-warshall"
                        element={<FloydWarshall />}
                    />
                    <Route
                        path="/bellman-ford"
                        element={<BellmanFord />}
                    />
                    <Route
                        path="/dynamic-programming"
                        element={<DynamicProgramming />}
                    />
                    <Route
                        path="/greedy"
                        element={<GreedyAlgorithms />}
                    />
                    <Route path="/trie" element={<Trie />} />
                    <Route path="/cpp-stl" element={<CppStl />} />
                    <Route
                        path="/programming-math"
                        element={<ProgrammingMath />}
                    />
                    <Route
                        path="/complexity-analyzer"
                        element={<ComplexityAnalyzer />}
                    />

                </Route>

            </Routes>

            {/* ================= AI ASSISTANT (LEARNING PAGES ONLY) ================= */}

            {isChatBotAllowed && (
                <>
                    <AIButton
                        isOpen={openAI}
                        onClick={() => setOpenAI(true)}
                    />

                    <AIChat
                        isOpen={openAI}
                        onClose={() => setOpenAI(false)}
                        topic="General DSA"
                    />
                </>
            )}

        </>
    );
}

export default App;








// function App() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         margin: 0,
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background:
//           "linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)",
//         fontFamily: "'Poppins', sans-serif",
//         color: "#fff",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           maxWidth: "650px",
//           width: "100%",
//           textAlign: "center",
//           background: "rgba(255,255,255,0.08)",
//           border: "1px solid rgba(255,255,255,0.12)",
//           backdropFilter: "blur(14px)",
//           borderRadius: "24px",
//           padding: "60px 40px",
//           boxShadow: "0 25px 60px rgba(0,0,0,0.45)",
//         }}
//       >
//         <div
//           style={{
//             fontSize: "70px",
//             marginBottom: "20px",
//           }}
//         >
//           🚧
//         </div>

//         <h1
//           style={{
//             fontSize: "42px",
//             margin: 0,
//             fontWeight: "700",
//           }}
//         >
//           Website Under Maintenance
//         </h1>

//         <p
//           style={{
//             marginTop: "20px",
//             fontSize: "18px",
//             color: "#cbd5e1",
//             lineHeight: "1.8",
//           }}
//         >
//           We're currently improving the platform to bring you a faster,
//           smoother, and more enjoyable experience.
//         </p>

//         <div
//           style={{
//             marginTop: "35px",
//             display: "inline-block",
//             padding: "14px 30px",
//             borderRadius: "999px",
//             background: "#3b82f6",
//             fontWeight: "600",
//             fontSize: "16px",
//             boxShadow: "0 0 25px rgba(59,130,246,.45)",
//           }}
//         >
//           🚀 We'll Be Back Soon
//         </div>

//         <p
//           style={{
//             marginTop: "35px",
//             fontSize: "15px",
//             color: "#94a3b8",
//           }}
//         >
//           Thank you for your patience and support.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default App;