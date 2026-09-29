// import { Link } from "react-router-dom";

// function TopicCard({ title, description }) {
//     return (
//         <div className="relative bg-slate-800/80 backdrop-blur-lg p-8 rounded-3xl border border-slate-700 hover:border-cyan-400 transition duration-500 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

//             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 hover:opacity-100 transition duration-500"></div>

//             <div className="relative z-10 flex flex-col h-full">

//                 <div>
//                     <h2 className="text-3xl font-bold text-cyan-400 mb-5">
//                         {title}
//                     </h2>

//                     <p className="text-slate-300 leading-8 text-lg min-h-[140px]">
//                         {description}
//                     </p>
//                 </div>

//                 {title === "Arrays" && (
//                     <a
//                         href="/arrays"
//                         className="mt-8 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold transition duration-300 inline-block text-center"
//                     >
//                         Explore
//                     </a>
//                 )}

//             </div>

//         </div>
//     );
// }

// export default TopicCard;

import { Link } from "react-router-dom";

const routeMap = {
    "Arrays":               "/arrays",
    "Strings":              "/strings",
    "Searching Algorithms": "/searching",
    "Sorting Algorithms":   "/sorting",
    "Stack":                "/stack",
    "Queue":                "/queue",
    "Linked List":          "/linked-list",
    "Recursion":            "/recursion",
    "Backtracking":         "/backtracking",
    "Trees":                "/trees",
    "BST":                  "/bst",
    "Heap":                 "/heap",
    "Hashing":              "/hashing",
    "Graphs":               "/graphs",
    "MST Algorithms":       "/mst",
    "Dijkstra Algorithm":   "/dijkstra",
    "Floyd Warshall":       "/floyd-warshall",
    "Bellman-Ford":         "/bellman-ford",
    "Bellman-Ford Algorithm": "/bellman-ford",
    "Dynamic Programming":  "/dynamic-programming",
    "Greedy Algorithms":    "/greedy",
    "Trie":                 "/trie",
    "Programming Mathematics": "/programming-math",
    "Programming Math":     "/programming-math",
};

function TopicCard({ title, description }) {
    const route = routeMap[title];

    return (
        <div className="relative bg-slate-800/80 backdrop-blur-lg p-8 rounded-3xl border border-slate-700 hover:border-cyan-400 transition duration-500 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 overflow-hidden h-full flex flex-col justify-between">

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 hover:opacity-100 transition duration-500"></div>

            <div className="relative z-10 flex flex-col h-full">

                <div>
                    <h2 className="text-3xl font-bold text-cyan-400 mb-5">
                        {title}
                    </h2>

                    <p className="text-slate-300 leading-8 text-lg min-h-[140px]">
                        {description}
                    </p>
                </div>

                {route ? (
                    <Link
                        to={route}
                        className="mt-8 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold transition duration-300 inline-block text-center"
                    >
                        Explore
                    </Link>
                ) : (
                    <button
                        disabled
                        className="mt-8 bg-slate-700 text-slate-500 px-6 py-3 rounded-xl font-semibold cursor-not-allowed inline-block text-center"
                    >
                        Coming Soon
                    </button>
                )}

            </div>

        </div>
    );
}

export default TopicCard;