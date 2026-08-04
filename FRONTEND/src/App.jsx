// import { useState } from "react";
// import { Routes, Route, Outlet,useLocation,} from "react-router-dom";

// import Home from "./pages/Home";
// import Quiz from "./pages/Quiz";
// import Roadmap from "./pages/Roadmap";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import ForgotPassword from "./pages/ForgotPassword";
// import ResetPassword from "./pages/ResetPassword";

// import Strings from "./pages/topics/Strings";
// import Searching from "./pages/topics/Searching";
// import Arrays from "./pages/topics/Arrays";
// import Sorting from "./pages/topics/Sorting";
// import Stack from "./pages/topics/Stack";
// import Queue from "./pages/topics/Queue";
// import LinkedList from "./pages/topics/LinkedList";
// import Recursion from "./pages/topics/Recursion";
// import Backtracking from "./pages/topics/Backtracking";
// import Trees from "./pages/topics/Trees";
// import BST from "./pages/topics/BST";
// import Heap from "./pages/topics/Heap";
// import Hashing from "./pages/topics/Hashing";
// import Graphs from "./pages/topics/Graphs";
// import MST from "./pages/topics/MST";
// import Dkst from "./pages/topics/Dkst";
// import FloydWarshall from "./pages/topics/Floydwarshall";
// import DynamicProgramming from "./pages/topics/Dynamicprogramming";
// import GreedyAlgorithms from "./pages/topics/GreedyAlgorithms";
// import Trie from "./pages/topics/Trie";

// import ScrollToTop from "./components/ScrollToTop";
// import ProtectedRoute from "./components/ProtectedRoute";
// import AdminRoute from "./components/AdminRoute";

// import AIButton from "./components/ai/AIButton";
// import AIChat from "./components/ai/AIChat";

// import Dashboard from "./admin/pages/Dashboard";
// import Users from "./admin/pages/Users";

// import LoginHistory from "./admin/pages/LoginHistory";
// import ActiveSessions from "./admin/pages/ActiveSessions";

// function ProtectedLayout() {
//     return (
//         <ProtectedRoute>
//             <Outlet />
//         </ProtectedRoute>
//     );
// }

// function App() {
//     const [openAI, setOpenAI] = useState(false);
//     const location = useLocation();

//     const isAdminRoute = location.pathname.startsWith("/admin");

//     return (
//         <>
//             <ScrollToTop />

//             <Routes>

//                 {/* ================= PUBLIC ROUTES ================= */}

//                 <Route path="/" element={<Home />} />
//                 <Route path="/topics" element={<Home />} />

//                 <Route path="/login" element={<Login />} />
//                 <Route path="/signup" element={<Signup />} />

//                 <Route
//                     path="/forgot-password"
//                     element={<ForgotPassword />}
//                 />

//                 <Route
//                     path="/reset-password/:token"
//                     element={<ResetPassword />}
//                 />
//                 <Route path="/arrays" element={<Arrays />} />
//                 <Route path="/strings" element={<Strings />} />

//                 {/* ================= PROTECTED ROUTES ================= */}

//                 <Route element={<ProtectedLayout />}>

//                     {/* ================= ADMIN ROUTES ================= */}

//                     <Route
//                         path="/admin/dashboard"
//                         element={
//                             <AdminRoute>
//                                 <Dashboard />
//                             </AdminRoute>
//                         }
//                     />

//                     <Route
//                         path="/admin/users"
//                         element={
//                             <AdminRoute>
//                                 <Users />
//                             </AdminRoute>
//                         }
//                     />
//                     <Route path="/admin/login-history" element={<LoginHistory />} />
//                     <Route
//                         path="/admin/active-sessions"
//                         element={
//                             <AdminRoute>
//                                 <ActiveSessions />
//                             </AdminRoute>
//                         }
//                     />

//                     {/* ================= STUDENT ROUTES ================= */}

//                     <Route path="/roadmap" element={<Roadmap />} />

//                     <Route path="/quiz" element={<Quiz />} />
//                     <Route path="/quiz/:topicId" element={<Quiz />} />

//                     <Route path="/searching" element={<Searching />} />
//                     <Route path="/sorting" element={<Sorting />} />
//                     <Route path="/stack" element={<Stack />} />
//                     <Route path="/queue" element={<Queue />} />
//                     <Route path="/linked-list" element={<LinkedList />} />
//                     <Route path="/recursion" element={<Recursion />} />
//                     <Route path="/backtracking" element={<Backtracking />} />
//                     <Route path="/trees" element={<Trees />} />
//                     <Route path="/bst" element={<BST />} />
//                     <Route path="/heap" element={<Heap />} />
//                     <Route path="/hashing" element={<Hashing />} />
//                     <Route path="/graphs" element={<Graphs />} />
//                     <Route path="/mst" element={<MST />} />
//                     <Route path="/dijkstra" element={<Dkst />} />
//                     <Route
//                         path="/floyd-warshall"
//                         element={<FloydWarshall />}
//                     />
//                     <Route
//                         path="/dynamic-programming"
//                         element={<DynamicProgramming />}
//                     />
//                     <Route
//                         path="/greedy"
//                         element={<GreedyAlgorithms />}
//                     />
//                     <Route path="/trie" element={<Trie />} />

//                 </Route>

//             </Routes>

//             {/* ================= AI ASSISTANT ================= */}

//             {!isAdminRoute && (
//                 <>
//                     <AIButton
//                         isOpen={openAI}
//                         onClick={() => setOpenAI(true)}
//                     />

//                     <AIChat
//                         isOpen={openAI}
//                         onClose={() => setOpenAI(false)}
//                         topic="General DSA"
//                     />
//                 </>
//             )}

//         </>
//     );
// }

// export default App;



function App() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "Arial",
      }}
    >
      <h1>🚧 Website Under Maintenance</h1>
      <p>We'll be back soon. Thank you for your patience.</p>
    </div>
  );
}

export default App;