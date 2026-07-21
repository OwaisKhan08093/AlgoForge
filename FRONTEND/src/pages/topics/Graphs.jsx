


import { useState, useRef, useEffect } from "react";
import Navbar from "../../components/Navbar";

// ─── Primitive Components ────────────────────────────────────────────────────

const SectionTitle = ({ children, subtitle }) => (
  <div className="mb-3 sm:mb-5 lg:mb-6">
    <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-1 sm:mb-2">{children}</h2>
    {subtitle && <p className="text-slate-500 text-sm">{subtitle}</p>}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-slate-900 border border-slate-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 lg:p-6 min-w-0 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children }) => (
  <h3 className="text-sm sm:text-lg lg:text-xl font-semibold text-cyan-300 mb-2 sm:mb-3">{children}</h3>
);

const NoteBox = ({ children }) => (
  <div className="bg-slate-800 border-l-4 border-yellow-400 rounded p-4 my-4 text-yellow-200 text-sm">
    📝 {children}
  </div>
);

const TipBox = ({ children }) => (
  <div className="bg-slate-800 border-l-4 border-cyan-400 rounded p-4 my-4 text-cyan-200 text-sm">
    💡 {children}
  </div>
);

const BulletList = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
        <span className="text-cyan-400 mt-0.5">▸</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Section = ({ children, className = "" }) => (
  <section className={`mb-7 sm:mb-10 lg:mb-16 ${className}`}>{children}</section>
);

const ComplexityBar = () => {
  const items = [
    { label: "Adj List Space", value: "O(V+E)", color: "bg-cyan-500", pct: 45 },
    { label: "Adj Matrix Space", value: "O(V²)", color: "bg-yellow-500", pct: 75 },
    { label: "BFS/DFS Time", value: "O(V+E)", color: "bg-green-500", pct: 45 },
    { label: "Edge Lookup", value: "O(1) Matrix / O(deg) List", color: "bg-purple-500", pct: 30 },
  ];
  return (
    <Card>
      <CardTitle>Complexity at a Glance</CardTitle>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>{item.label}</span>
              <span className="text-cyan-300 font-mono">{item.value}</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-2 ${item.color} rounded-full transition-all duration-700`}
                style={{ width: `${item.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

// ─── Graph Representations Visualizer ───────────────────────────────────────

const REPR_NODES = [
  { id: 0, x: 120, y: 90 },
  { id: 1, x: 280, y: 60 },
  { id: 2, x: 420, y: 100 },
  { id: 3, x: 150, y: 230 },
  { id: 4, x: 310, y: 260 },
  { id: 5, x: 470, y: 220 },
];
const REPR_EDGES = [
  [0, 1], [0, 3], [1, 2], [1, 4], [2, 5], [3, 4], [4, 5],
];

const GraphReprVisualizer = () => {
  const [mode, setMode] = useState("list");
  const [activeEdge, setActiveEdge] = useState(null);

  const adjList = Array.from({ length: 6 }, () => []);
  REPR_EDGES.forEach(([u, v]) => {
    adjList[u].push(v);
    adjList[v].push(u);
  });

  const adjMatrix = Array.from({ length: 6 }, () => Array(6).fill(0));
  REPR_EDGES.forEach(([u, v]) => {
    adjMatrix[u][v] = 1;
    adjMatrix[v][u] = 1;
  });

  const isEdgeActive = (u, v) =>
    activeEdge && ((activeEdge[0] === u && activeEdge[1] === v) || (activeEdge[0] === v && activeEdge[1] === u));

  return (
    <Card>
      <CardTitle>Graph Representation Visualizer</CardTitle>
      <p className="text-slate-400 text-sm mb-4">Click an edge to highlight its entry in the chosen representation.</p>
      <div className="flex gap-2 mb-4">
        {["list", "matrix"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-4 py-1.5 rounded text-sm font-semibold transition-colors ${
              mode === m ? "bg-cyan-500 text-slate-950" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}
          >
            {m === "list" ? "Adjacency List" : "Adjacency Matrix"}
          </button>
        ))}
      </div>

      <div className="overflow-hidden flex justify-center">
        <svg viewBox="0 0 600 310" className="w-full max-w-[420px] lg:max-w-[460px] h-auto max-h-[210px] sm:max-h-[250px] lg:max-h-[280px]" style={{ background: "#020617", borderRadius: 8 }}>
          {REPR_EDGES.map(([u, v], i) => {
            const n1 = REPR_NODES[u], n2 = REPR_NODES[v];
            const active = isEdgeActive(u, v);
            return (
              <line
                key={i}
                x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                stroke={active ? "#22d3ee" : "#475569"}
                strokeWidth={active ? 3 : 1.5}
                className="cursor-pointer"
                onClick={() => setActiveEdge(active ? null : [u, v])}
              />
            );
          })}
          {REPR_NODES.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={22} fill="#1e293b" stroke="#334155" strokeWidth={1.5} />
              <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#94a3b8" fontSize={13} fontWeight="bold">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-4">
        {mode === "list" ? (
          <div>
            <p className="text-xs text-slate-400 mb-2 font-mono">// Adjacency List</p>
            <div className="space-y-1">
              {adjList.map((neighbors, i) => (
                <div
                  key={i}
                  className={`font-mono text-sm px-3 py-1 rounded transition-colors ${
                    activeEdge && (activeEdge[0] === i || activeEdge[1] === i)
                      ? "bg-cyan-900/60 text-cyan-300"
                      : "text-slate-400"
                  }`}
                >
                  {i}: [{neighbors.filter(n => !activeEdge || activeEdge[0] === i || activeEdge[1] === i ? true : true).join(", ")}]
                  {activeEdge && (activeEdge[0] === i || activeEdge[1] === i) && (
                    <span className="text-cyan-400 ml-2">← highlighted</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-hidden">
            <p className="text-xs text-slate-400 mb-2 font-mono">// Adjacency Matrix</p>
            <table className="text-xs font-mono">
              <thead>
                <tr>
                  <th className="w-8 text-slate-500"></th>
                  {[0,1,2,3,4,5].map(c => <th key={c} className="w-8 text-slate-400 text-center">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {adjMatrix.map((row, r) => (
                  <tr key={r}>
                    <td className="text-slate-400 text-center pr-2">{r}</td>
                    {row.map((val, c) => {
                      const highlighted = activeEdge &&
                        ((activeEdge[0] === r && activeEdge[1] === c) || (activeEdge[0] === c && activeEdge[1] === r));
                      return (
                        <td
                          key={c}
                          className={`w-8 text-center py-0.5 rounded transition-colors ${
                            highlighted ? "bg-cyan-500 text-slate-950 font-bold" : val ? "text-green-400" : "text-slate-600"
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-slate-400 mb-1 font-mono">// C: Adjacency List</p>
          <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`#define V 6
#define MAX 10

struct Node { int dest, next; };
struct Node adj[MAX*2];
int head[V];
int edgeCnt = 0;

void addEdge(int u, int v) {
  adj[edgeCnt] = (struct Node){v, head[u]};
  head[u] = edgeCnt++;
  adj[edgeCnt] = (struct Node){u, head[v]};
  head[v] = edgeCnt++;
}`}</pre>
        </div>
        <div>
          <p className="text-xs text-slate-400 mb-1 font-mono">// C: Adjacency Matrix</p>
          <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`#define V 6
int graph[V][V];

void addEdge(int u, int v) {
  graph[u][v] = 1;
  graph[v][u] = 1; // undirected
}

// For weighted:
// graph[u][v] = weight;`}</pre>
        </div>
      </div>
    </Card>
  );
};

// ─── BFS Visualizer ──────────────────────────────────────────────────────────

const BFS_NODES = [
  { id: 0, x: 350, y: 55 },
  { id: 1, x: 200, y: 140 },
  { id: 2, x: 500, y: 140 },
  { id: 3, x: 120, y: 250 },
  { id: 4, x: 280, y: 250 },
  { id: 5, x: 420, y: 250 },
  { id: 6, x: 580, y: 250 },
];
const BFS_EDGES = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
const BFS_ADJ = Array.from({length:7},()=>[]);
BFS_EDGES.forEach(([u,v])=>{BFS_ADJ[u].push(v);BFS_ADJ[v].push(u);});

const BFSVisualizer = () => {
  const [visited, setVisited] = useState({});
  const [current, setCurrent] = useState(null);
  const [queue, setQueue] = useState([]);
  const [log, setLog] = useState([]);
  const [startNode, setStartNode] = useState(0);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("Select a start node and click ▶ Run");
  const stopRef = useRef(false);

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const reset = () => {
    stopRef.current = true;
    setVisited({}); setCurrent(null); setQueue([]); setLog([]); setStep(0);
    setStatus("Select a start node and click ▶ Run");
    setRunning(false);
  };

  const runBFS = async () => {
    stopRef.current = false;
    setRunning(true);
    const vis = {}; let q = [startNode]; let s = 0;
    vis[startNode] = true;
    setVisited({...vis}); setQueue([...q]);
    setLog([`Enqueue: ${startNode}`]);
    await sleep(650);

    while (q.length > 0 && !stopRef.current) {
      const node = q.shift(); s++;
      setCurrent(node); setStep(s);
      setStatus(`Step ${s}: Processing node ${node}`);
      setQueue([...q]);
      await sleep(650);

      for (const nb of BFS_ADJ[node]) {
        if (!vis[nb]) {
          vis[nb] = true; q.push(nb);
          setVisited({...vis}); setQueue([...q]);
          setLog(l => [...l, `Dequeue: ${node} → Enqueue: ${nb}`]);
          await sleep(400);
        }
      }
      if (!stopRef.current) {
        setVisited(v => ({...v, [node]: 'done'}));
      }
    }
    if (!stopRef.current) {
      setCurrent(null); setStatus("BFS complete ✓"); setRunning(false);
    }
  };

  const nodeColor = (id) => {
    if (id === current) return "#eab308";
    if (visited[id] === 'done') return "#22c55e";
    if (visited[id]) return "#0891b2";
    return "#1e293b";
  };

  return (
    <Card>
      <CardTitle>BFS Visualizer</CardTitle>
      <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-4 items-center">
        <span className="text-slate-400 text-sm">Start:</span>
        {[0,1,2,3,4,5,6].map(n => (
          <button key={n} disabled={running}
            onClick={() => { reset(); setStartNode(n); }}
            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full text-[9px] sm:text-xs font-bold transition-colors ${
              startNode === n ? "bg-cyan-500 text-slate-950" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}>{n}</button>
        ))}
        <button onClick={runBFS} disabled={running}
          className="px-3 py-1.5 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white text-sm rounded font-semibold">▶ Run</button>
        <button onClick={() => { stopRef.current = true; setRunning(false); setStatus("Stopped."); }}
          disabled={!running}
          className="px-3 py-1.5 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm rounded font-semibold">⏹ Stop</button>
        <button onClick={reset} disabled={running}
          className="px-3 py-1.5 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 text-white text-sm rounded font-semibold">↺ Reset</button>
        <span className="text-slate-400 text-xs ml-2">Step: {step}</span>
      </div>

      <div className="overflow-hidden flex justify-center">
        <svg viewBox="0 0 700 310" className="w-full max-w-[420px] lg:max-w-[470px] h-auto max-h-[190px] sm:max-h-[230px] lg:max-h-[260px]" style={{ background: "#020617", borderRadius: 8 }}>
          {BFS_EDGES.map(([u,v],i) => {
            const n1=BFS_NODES[u],n2=BFS_NODES[v];
            return <line key={i} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="#334155" strokeWidth={1.5}/>;
          })}
          {BFS_NODES.map(n => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={26} fill={nodeColor(n.id)} stroke="#475569" strokeWidth={1.5} style={{transition:"fill 0.3s"}}/>
              <text x={n.x} y={n.y+5} textAnchor="middle" fill="#f8fafc" fontSize={14} fontWeight="bold">{n.id}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-1 items-center min-h-8">
        <span className="text-slate-400 text-xs mr-1">Queue:</span>
        {queue.length === 0
          ? <span className="text-slate-600 text-xs">empty</span>
          : queue.map((n,i) => (
            <span key={i} className="bg-cyan-900 text-cyan-300 font-mono text-xs px-2 py-0.5 rounded">{n}</span>
          ))}
      </div>
      <div className="mt-2 font-mono text-xs text-cyan-400 bg-slate-950 px-3 py-2 rounded">{status}</div>

      <div className="mt-2 sm:mt-3 space-y-0.5">
        {log.map((l,i) => <p key={i} className="text-xs text-slate-500 font-mono">{l}</p>)}
      </div>

      <div className="mt-3 flex gap-3 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span> Current</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-cyan-600 inline-block"></span> In Queue</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span> Visited</span>
      </div>
    </Card>
  );
};

// ─── DFS Visualizer ──────────────────────────────────────────────────────────

const DFSVisualizer = () => {
  const [visited, setVisited] = useState({});
  const [current, setCurrent] = useState(null);
  const [stack, setStack] = useState([]);
  const [startNode, setStartNode] = useState(0);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("Select a start node and click ▶ Run");
  const stopRef = useRef(false);

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const reset = () => {
    stopRef.current = true;
    setVisited({}); setCurrent(null); setStack([]); setStep(0);
    setStatus("Select a start node and click ▶ Run"); setRunning(false);
  };

  const runDFS = async () => {
    stopRef.current = false; setRunning(true);
    const vis = {}; let stk = [startNode]; let s = 0;
    setStack([...stk]);

    while (stk.length > 0 && !stopRef.current) {
      const node = stk.pop(); s++;
      if (vis[node]) { setStack([...stk]); continue; }
      vis[node] = true;
      setCurrent(node); setVisited({...vis}); setStack([...stk]); setStep(s);
      setStatus(`Step ${s}: Visiting node ${node} (DFS)`);
      await sleep(650);

      const neighbors = [...BFS_ADJ[node]].reverse();
      for (const nb of neighbors) {
        if (!vis[nb]) { stk.push(nb); }
      }
      setStack([...stk]);
      if (!stopRef.current) setVisited(v => ({...v, [node]: 'done'}));
      await sleep(300);
    }
    if (!stopRef.current) { setCurrent(null); setStatus("DFS complete ✓"); setRunning(false); }
  };

  const nodeColor = (id) => {
    if (id === current) return "#eab308";
    if (visited[id] === 'done') return "#22c55e";
    if (visited[id]) return "#7c3aed";
    return "#1e293b";
  };

  return (
    <Card>
      <CardTitle>DFS Visualizer</CardTitle>
      <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-4 items-center">
        <span className="text-slate-400 text-sm">Start:</span>
        {[0,1,2,3,4,5,6].map(n => (
          <button key={n} disabled={running}
            onClick={() => { reset(); setStartNode(n); }}
            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full text-[9px] sm:text-xs font-bold transition-colors ${
              startNode === n ? "bg-purple-500 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}>{n}</button>
        ))}
        <button onClick={runDFS} disabled={running}
          className="px-3 py-1.5 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white text-sm rounded font-semibold">▶ Run</button>
        <button onClick={() => { stopRef.current = true; setRunning(false); setStatus("Stopped."); }}
          disabled={!running}
          className="px-3 py-1.5 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm rounded font-semibold">⏹ Stop</button>
        <button onClick={reset} disabled={running}
          className="px-3 py-1.5 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 text-white text-sm rounded font-semibold">↺ Reset</button>
        <span className="text-slate-400 text-xs ml-2">Step: {step}</span>
      </div>

      <div className="overflow-hidden flex justify-center">
        <svg viewBox="0 0 700 310" className="w-full max-w-[420px] lg:max-w-[470px] h-auto max-h-[190px] sm:max-h-[230px] lg:max-h-[260px]" style={{ background: "#020617", borderRadius: 8 }}>
          {BFS_EDGES.map(([u,v],i) => {
            const n1=BFS_NODES[u],n2=BFS_NODES[v];
            return <line key={i} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke="#334155" strokeWidth={1.5}/>;
          })}
          {BFS_NODES.map(n => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={26} fill={nodeColor(n.id)} stroke="#475569" strokeWidth={1.5} style={{transition:"fill 0.3s"}}/>
              <text x={n.x} y={n.y+5} textAnchor="middle" fill="#f8fafc" fontSize={14} fontWeight="bold">{n.id}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="mt-3 flex gap-1 items-end min-h-10">
        <span className="text-slate-400 text-xs mr-1 self-center">Stack (top→):</span>
        <div className="flex flex-col-reverse gap-1">
          {stack.map((n,i) => (
            <span key={i} className="bg-purple-900 text-purple-300 font-mono text-xs px-2 py-0.5 rounded">{n}</span>
          ))}
        </div>
      </div>
      <div className="mt-2 font-mono text-xs text-cyan-400 bg-slate-950 px-3 py-2 rounded">{status}</div>

      <div className="mt-3 flex gap-3 text-xs">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span> Current</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-purple-600 inline-block"></span> In Stack</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span> Visited</span>
      </div>
    </Card>
  );
};

// ─── Dijkstra Visualizer ─────────────────────────────────────────────────────

const DJ_NODES = [
  { id: 0, x: 120, y: 80 },
  { id: 1, x: 340, y: 60 },
  { id: 2, x: 560, y: 100 },
  { id: 3, x: 130, y: 250 },
  { id: 4, x: 350, y: 280 },
  { id: 5, x: 560, y: 240 },
];
const DJ_EDGES = [
  [0,1,4],[0,3,2],[1,2,5],[1,4,10],[2,5,3],[3,4,3],[4,5,7],[3,1,8],[4,2,6],
];

const DijkstraVisualizer = () => {
  const INF = 999;
  const [dist, setDist] = useState({});
  const [prev, setPrev] = useState({});
  const [settled, setSettled] = useState({});
  const [current, setCurrent] = useState(null);
  const [pathEdges, setPathEdges] = useState([]);
  const [startNode, setStartNode] = useState(0);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("Select a source node and click ▶ Run");
  const stopRef = useRef(false);

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const reset = () => {
    stopRef.current = true;
    setDist({}); setPrev({}); setSettled({}); setCurrent(null); setPathEdges([]);
    setStep(0); setStatus("Select a source node and click ▶ Run"); setRunning(false);
  };

  const runDijkstra = async () => {
    stopRef.current = false; setRunning(true);
    const d = {}; const p = {}; const vis = {}; let s = 0;
    for (let i = 0; i < 6; i++) { d[i] = INF; p[i] = null; }
    d[startNode] = 0;
    setDist({...d}); setPrev({...p});

    const adjW = Array.from({length:6},()=>[]);
    DJ_EDGES.forEach(([u,v,w])=>{ adjW[u].push([v,w]); adjW[v].push([u,w]); });

    for (let iter = 0; iter < 6 && !stopRef.current; iter++) {
      let u = -1;
      for (let i = 0; i < 6; i++) {
        if (!vis[i] && (u === -1 || d[i] < d[u])) u = i;
      }
      if (d[u] === INF || u === -1) break;
      vis[u] = true; s++;
      setCurrent(u); setSettled({...vis}); setStep(s);
      setStatus(`Step ${s}: Relaxing node ${u} (dist=${d[u]})`);
      await sleep(700);

      for (const [v, w] of adjW[u]) {
        if (!vis[v] && d[u] + w < d[v]) {
          d[v] = d[u] + w; p[v] = u;
          setDist({...d}); setPrev({...p});
          await sleep(350);
        }
      }
      if (!stopRef.current) setSettled(s2 => ({...s2, [u]:'done'}));
    }
    if (!stopRef.current) { setCurrent(null); setStatus("Dijkstra's complete ✓"); setRunning(false); }
  };

  const isPathEdge = (u, v) => pathEdges.some(([a,b]) => (a===u&&b===v)||(a===v&&b===u));
  const nodeColor = (id) => {
    if (id === current) return "#eab308";
    if (settled[id] === 'done') return "#22c55e";
    if (settled[id]) return "#0891b2";
    return "#1e293b";
  };
  const edgeColor = (u, v) => isPathEdge(u,v) ? "#22d3ee" : "#334155";

  return (
    <Card>
      <CardTitle>Dijkstra's Shortest Path Visualizer</CardTitle>
      <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-4 items-center">
        <span className="text-slate-400 text-sm">Source:</span>
        {[0,1,2,3,4,5].map(n => (
          <button key={n} disabled={running}
            onClick={() => { reset(); setStartNode(n); }}
            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full text-[9px] sm:text-xs font-bold transition-colors ${
              startNode === n ? "bg-cyan-500 text-slate-950" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
            }`}>{n}</button>
        ))}
        <button onClick={runDijkstra} disabled={running}
          className="px-3 py-1.5 bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white text-sm rounded font-semibold">▶ Run</button>
        <button onClick={() => { stopRef.current = true; setRunning(false); setStatus("Stopped."); }}
          disabled={!running}
          className="px-3 py-1.5 bg-red-700 hover:bg-red-600 disabled:opacity-50 text-white text-sm rounded font-semibold">⏹ Stop</button>
        <button onClick={reset} disabled={running}
          className="px-3 py-1.5 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 text-white text-sm rounded font-semibold">↺ Reset</button>
        <span className="text-slate-400 text-xs ml-2">Step: {step}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
        <div className="sm:col-span-2 overflow-hidden flex justify-center">
          <svg viewBox="0 0 700 340" className="w-full max-w-[420px] lg:max-w-[470px] h-auto max-h-[190px] sm:max-h-[230px] lg:max-h-[260px]" style={{ background: "#020617", borderRadius: 8 }}>
            {DJ_EDGES.map(([u,v,w],i) => {
              const n1=DJ_NODES[u],n2=DJ_NODES[v];
              const mx=(n1.x+n2.x)/2, my=(n1.y+n2.y)/2;
              const active = isPathEdge(u,v);
              return (
                <g key={i}>
                  <line x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y} stroke={edgeColor(u,v)} strokeWidth={active?2.5:1.5}/>
                  <text x={mx} y={my-6} textAnchor="middle" fill="#64748b" fontSize={11}>{w}</text>
                </g>
              );
            })}
            {DJ_NODES.map(n => (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={26} fill={nodeColor(n.id)} stroke="#475569" strokeWidth={1.5} style={{transition:"fill 0.3s"}}/>
                <text x={n.x} y={n.y+5} textAnchor="middle" fill="#f8fafc" fontSize={14} fontWeight="bold">{n.id}</text>
                {dist[n.id] !== undefined && (
                  <text x={n.x} y={n.y+42} textAnchor="middle" fill="#22d3ee" fontSize={11} fontFamily="monospace">
                    {dist[n.id] === INF ? "∞" : dist[n.id]}
                  </text>
                )}
              </g>
            ))}
          </svg>
        </div>

        <div>
          <p className="text-xs text-slate-400 mb-2">Distance Table</p>
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="text-slate-500">
                <th className="text-left py-1">Node</th>
                <th className="text-left py-1">Dist</th>
                <th className="text-left py-1">Prev</th>
              </tr>
            </thead>
            <tbody>
              {[0,1,2,3,4,5].map(n => (
                <tr key={n} className={`transition-colors ${n === current ? "text-yellow-400" : settled[n]==='done' ? "text-green-400" : "text-slate-400"}`}>
                  <td className="py-0.5">{n}</td>
                  <td className="py-0.5">{dist[n] === undefined ? "∞" : dist[n] === INF ? "∞" : dist[n]}</td>
                  <td className="py-0.5">{prev[n] === null || prev[n] === undefined ? "—" : prev[n]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-2 font-mono text-xs text-cyan-400 bg-slate-950 px-3 py-2 rounded">{status}</div>
    </Card>
  );
};

// ─── Quiz Component ───────────────────────────────────────────────────────────

const QUIZ = [
  { q: "Which data structure does BFS use internally?", opts: ["Stack","Queue","Priority Queue","Heap"], ans: 1, exp: "BFS uses a Queue (FIFO) to explore nodes level by level." },
  { q: "Which data structure does DFS use internally?", opts: ["Queue","Array","Stack","Hash Map"], ans: 2, exp: "DFS uses a Stack (LIFO) — either explicit or via recursion call stack." },
  { q: "Time complexity of BFS/DFS on a graph with V vertices and E edges?", opts: ["O(V²)","O(V+E)","O(E log V)","O(V log E)"], ans: 1, exp: "BFS and DFS both run in O(V+E) — each vertex and edge is processed once." },
  { q: "Space complexity of an adjacency matrix for V vertices?", opts: ["O(V+E)","O(E)","O(V)","O(V²)"], ans: 3, exp: "Adjacency matrix requires a V×V grid = O(V²) space regardless of edges." },
  { q: "Space complexity of an adjacency list for V vertices and E edges?", opts: ["O(V²)","O(V+E)","O(E²)","O(V·E)"], ans: 1, exp: "Adjacency list stores each vertex once and each edge once: O(V+E)." },
  { q: "Dijkstra's algorithm fails when the graph has:", opts: ["Cycles","Negative weight edges","Disconnected components","Weighted edges"], ans: 1, exp: "Dijkstra's greedy assumption breaks with negative weights. Use Bellman-Ford instead." },
  { q: "Topological sort is only valid for:", opts: ["Any graph","Undirected graphs","Directed Acyclic Graphs (DAGs)","Weighted graphs"], ans: 2, exp: "Topological sort requires a DAG. Cycles make a linear ordering impossible." },
  { q: "Kruskal's MST algorithm works by:", opts: ["Starting from a vertex and expanding","Sorting all edges by weight and using Union-Find","Running DFS and marking tree edges","Using BFS with priority queue"], ans: 1, exp: "Kruskal's sorts edges by weight, then greedily adds edges that don't form a cycle using Union-Find." },
  { q: "Prim's MST algorithm works by:", opts: ["Sorting all edges globally","Starting from a vertex and expanding the MST greedily","Topological ordering of edges","DFS post-order traversal"], ans: 1, exp: "Prim's builds the MST one vertex at a time, always picking the minimum weight edge to an unvisited vertex." },
  { q: "What is the in-degree of a node in a directed graph?", opts: ["Number of edges going out","Number of edges coming in","Total edges connected","Number of neighbors"], ans: 1, exp: "In-degree = number of incoming edges to a node. Out-degree = outgoing." },
  { q: "Floyd-Warshall finds:", opts: ["Single-source shortest paths","MST","All-pairs shortest paths","Topological order"], ans: 2, exp: "Floyd-Warshall computes shortest paths between ALL pairs of vertices in O(V³)." },
  { q: "Which algorithm can detect negative weight cycles?", opts: ["Dijkstra's","Kruskal's","Bellman-Ford","Prim's"], ans: 2, exp: "Bellman-Ford detects negative weight cycles by checking if distances still decrease after V-1 relaxations." },
  { q: "DFS-based cycle detection in a directed graph uses how many colors?", opts: ["2","3","4","1"], ans: 1, exp: "3-color marking: WHITE (unvisited), GRAY (in recursion stack), BLACK (fully processed). GRAY→GRAY edge = cycle." },
  { q: "A bipartite graph can be checked using:", opts: ["DFS with 3-coloring","BFS with 2-coloring","Kruskal's algorithm","Floyd-Warshall"], ans: 1, exp: "BFS 2-coloring: assign alternating colors. If any edge connects same-color nodes, the graph is not bipartite." },
  { q: "Connected components in an undirected graph can be found using:", opts: ["Only BFS","Only DFS","BFS or DFS","Only Union-Find"], ans: 2, exp: "Either BFS or DFS can find connected components. Start a new traversal for each unvisited node." },
  { q: "A tree is a special case of a graph that is:", opts: ["Directed and cyclic","Undirected, connected, and acyclic","Weighted and complete","Directed and complete"], ans: 1, exp: "A tree is an undirected, connected, acyclic graph with exactly V-1 edges." },
  { q: "For dense graphs (E ≈ V²), which representation is preferred?", opts: ["Adjacency List","Adjacency Matrix","Edge List","Hash Map"], ans: 1, exp: "Adjacency Matrix has O(1) edge lookup and is memory-efficient when E ≈ V²." },
  { q: "For sparse graphs (E << V²), which representation is preferred?", opts: ["Adjacency Matrix","Edge List only","Adjacency List","V×V bit array"], ans: 2, exp: "Adjacency List uses O(V+E) space, much better than O(V²) for sparse graphs." },
  { q: "Kahn's algorithm for topological sort uses:", opts: ["DFS post-order","BFS with in-degree array","Bellman-Ford relaxation","Prim's expansion"], ans: 1, exp: "Kahn's uses a queue of zero-in-degree nodes and repeatedly removes them, decrementing neighbors' in-degrees." },
  { q: "A DAG stands for:", opts: ["Directed Acyclic Graph","Dense Adjacency Grid","Dynamic Array Graph","Dual Adjacency Graph"], ans: 0, exp: "DAG = Directed Acyclic Graph. Used in build systems, task scheduling, and compilers." },
  { q: "Time complexity of Dijkstra's with a binary heap (priority queue)?", opts: ["O(V²)","O(V+E)","O((V+E) log V)","O(E log E)"], ans: 2, exp: "With a min-heap, Dijkstra's runs in O((V+E) log V) — each vertex is extracted once and each edge relaxed once." },
  { q: "Time complexity of Kruskal's MST?", opts: ["O(V²)","O(E log E)","O(V+E)","O(V log V)"], ans: 1, exp: "Kruskal's sorts E edges in O(E log E), then uses near-O(1) Union-Find per edge." },
  { q: "Time complexity of Bellman-Ford?", opts: ["O(V+E)","O(V·E)","O(E log V)","O(V²)"], ans: 1, exp: "Bellman-Ford relaxes all E edges V-1 times = O(V·E). Slower than Dijkstra's but handles negative weights." },
  { q: "Which traversal visits all nodes at depth d before depth d+1?", opts: ["DFS","BFS","Post-order DFS","Topological sort"], ans: 1, exp: "BFS explores layer by layer (same depth first), making it ideal for finding shortest unweighted paths." },
  { q: "In DFS, a back edge in a directed graph indicates:", opts: ["Tree edge","A cycle","Cross edge","Forward edge"], ans: 1, exp: "A back edge points to an ancestor in the DFS tree, indicating a cycle exists in the directed graph." },
  { q: "Prim's vs Kruskal's: which is better for dense graphs?", opts: ["Kruskal's","Prim's with adjacency matrix O(V²)","Both are identical","Neither works on dense graphs"], ans: 1, exp: "Prim's with adjacency matrix runs O(V²) on dense graphs, beating Kruskal's O(E log E) when E is large." },
  { q: "What is the minimum number of edges in a connected undirected graph with V vertices?", opts: ["V","V-1","V+1","V²/2"], ans: 1, exp: "A connected graph needs at least V-1 edges (a spanning tree). Fewer edges = disconnected." },
  { q: "A complete graph Kₙ has how many edges?", opts: ["n","n-1","n(n-1)/2","n²"], ans: 2, exp: "In a complete graph, every vertex is connected to every other: n(n-1)/2 undirected edges." },
  { q: "Union-Find (Disjoint Set Union) is used in:", opts: ["BFS","DFS","Kruskal's MST","Dijkstra's"], ans: 2, exp: "Kruskal's uses Union-Find to efficiently check if adding an edge creates a cycle (same component)." },
  { q: "Which algorithm can find shortest path in an unweighted graph optimally?", opts: ["Dijkstra's","Bellman-Ford","BFS","DFS"], ans: 2, exp: "BFS finds shortest path (fewest edges) in O(V+E) for unweighted graphs — no need for Dijkstra's." },
];

const QuizSection = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answered, setAnswered] = useState(false);

  const q = QUIZ[current];
  const totalQ = QUIZ.length;

  const handleSelect = (i) => {
    if (answered) return;
    setSelected(i); setAnswered(true);
    if (i === q.ans) setScore(s => s + 1);
  };

  const next = () => {
    if (current + 1 >= totalQ) { setShowResult(true); return; }
    setCurrent(c => c + 1); setSelected(null); setAnswered(false);
  };

  const restart = () => {
    setCurrent(0); setSelected(null); setScore(0); setShowResult(false); setAnswered(false);
  };

  if (showResult) return (
    <Card>
      <CardTitle>Quiz Complete!</CardTitle>
      <div className="text-center py-8">
        <div className="text-5xl font-bold text-cyan-400 mb-2">{score}/{totalQ}</div>
        <div className="text-slate-400 mb-6">{score >= 24 ? "Excellent! Graph master! 🏆" : score >= 18 ? "Good work! Keep practicing 💪" : "Keep studying — you'll get there! 📚"}</div>
        <button onClick={restart} className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-semibold">Retry Quiz</button>
      </div>
    </Card>
  );

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <CardTitle>Quiz — Q{current+1}/{totalQ}</CardTitle>
        <span className="text-cyan-400 font-mono text-sm">Score: {score}</span>
      </div>
      <div className="h-1 bg-slate-700 rounded mb-4">
        <div className="h-1 bg-cyan-500 rounded transition-all" style={{width:`${((current)/totalQ)*100}%`}}/>
      </div>
      <p className="text-slate-200 mb-4 font-medium">{q.q}</p>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-3 mb-3 sm:mb-4">
        {q.opts.map((opt, i) => {
          let cls = "border border-slate-700 text-slate-300 hover:border-cyan-600";
          if (answered) {
            if (i === q.ans) cls = "border border-green-500 bg-green-900/30 text-green-300";
            else if (i === selected) cls = "border border-red-500 bg-red-900/30 text-red-300";
            else cls = "border border-slate-700 text-slate-500";
          }
          return (
            <button key={i} onClick={() => handleSelect(i)}
              className={`w-full text-left px-2 sm:px-4 py-2 sm:py-3 rounded-lg text-[9px] sm:text-sm leading-tight transition-all ${cls}`}>
              {String.fromCharCode(65+i)}. {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-4 bg-slate-800 border border-slate-600 rounded p-3 text-sm text-slate-300">
          {selected === q.ans ? "✅ Correct! " : "❌ Incorrect. "}{q.exp}
          <div className="mt-3 text-right">
            <button onClick={next} className="px-5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-semibold text-sm">
              {current+1 >= totalQ ? "See Results" : "Next →"}
            </button>
          </div>
        </div>
      )}
    </Card>
  );
};

// ─── Main Graph Component ─────────────────────────────────────────────────────

export default function Graph() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />

      <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

        {/* ── HERO ── */}
        <div className="mb-6 sm:mb-9 lg:mb-12 border-b border-slate-800 pb-6 sm:pb-9 lg:pb-12">
          <p className="text-cyan-500 text-xs font-bold tracking-widest uppercase mb-3 font-mono">
            Data Structures · Non-Linear
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white mb-3 sm:mb-5 leading-tight">
            Graphs
          </h1>

          <p className="text-[11px] sm:text-sm lg:text-lg text-slate-400 leading-5 sm:leading-6 lg:leading-8 max-w-3xl mb-4 sm:mb-8">
            Graphs are the most general non-linear data structure — vertices connected by edges,
            with or without direction or weight. They power{" "}
            <span className="text-cyan-400 font-semibold">
              social networks, GPS, compilers, recommendation systems, and the internet
            </span>.
          </p>

          <div className="flex flex-wrap gap-3">
            {[
              ["BFS / DFS", "O(V+E)"],
              ["Adj. List Space", "O(V+E)"],
              ["Adj. Matrix Space", "O(V²)"],
              ["Dijkstra", "Shortest Path"],
              ["MST", "Prim / Kruskal"],
            ].map(([op, value]) => (
              <div
                key={op}
                className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 flex items-center gap-2"
              >
                <span className="text-slate-400 text-xs">{op}</span>
                <span className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold px-2 py-0.5 rounded-full">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* At a Glance */}
        <Section>
          <SectionTitle>At a Glance</SectionTitle>
          <div className="mb-6"><ComplexityBar /></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardTitle>Core Terminology</CardTitle>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["Vertex","A node in the graph"],
                  ["Edge","A connection between 2 vertices"],
                  ["Degree","# of edges at a vertex"],
                  ["Path","Sequence of vertices via edges"],
                  ["Cycle","Path that starts and ends at same vertex"],
                  ["Connected","Every vertex reachable from any other"],
                  ["Weighted","Edges have numeric values"],
                  ["Directed","Edges have a direction (→)"],
                ].map(([k,v]) => (
                  <div key={k} className="bg-slate-800 rounded p-2">
                    <div className="text-cyan-400 font-mono text-xs font-bold">{k}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{v}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <CardTitle>Graph Diagrams</CardTitle>
              <pre className="text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs font-mono bg-slate-950 p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`// Undirected Graph
  0 --- 1 --- 2
  |     |
  3 --- 4

// Directed Graph (Digraph)
  0 --> 1 --> 2
  |     ^
  v     |
  3 --> 4

// Weighted Directed
  0 --4--> 1 --5--> 2
  |               ^
  2--> 3 --3--> 4`}</pre>
            </Card>
          </div>
        </Section>

        {/* Representations */}
        <Section>
          <SectionTitle>Graph Representations — Interactive Visualizer</SectionTitle>
          <GraphReprVisualizer />
        </Section>

        {/* BFS */}
        <Section>
          <SectionTitle>BFS Visualizer</SectionTitle>
          <BFSVisualizer />
        </Section>

        {/* DFS */}
        <Section>
          <SectionTitle>DFS Visualizer</SectionTitle>
          <DFSVisualizer />
        </Section>

        {/* Dijkstra */}
        <Section>
          <SectionTitle>Shortest Path — Dijkstra's Visualizer</SectionTitle>
          <DijkstraVisualizer />
        </Section>

        {/* Graph Types */}
        <Section>
          <SectionTitle>Graph Types</SectionTitle>
          <Card className="mb-6">
            <CardTitle>Comparison Table</CardTitle>
            <div className="overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-slate-700">
                    <th className="pb-2 text-cyan-400">Type</th>
                    <th className="pb-2 text-cyan-400">Definition</th>
                    <th className="pb-2 text-cyan-400">Key Property</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  {[
                    ["Undirected","Edges have no direction","Edge (u,v) = (v,u)"],
                    ["Directed (Digraph)","Edges have direction","(u,v) ≠ (v,u)"],
                    ["Weighted","Edges carry numeric values","Used in Dijkstra's, MST"],
                    ["Unweighted","All edges equal","BFS finds shortest path"],
                    ["Cyclic","Contains at least one cycle","DFS detects via back edge"],
                    ["Acyclic (DAG)","No cycles","Topological sort possible"],
                    ["Connected","Every vertex reachable","One DFS/BFS reaches all"],
                    ["Disconnected","Some vertices isolated","Multiple DFS starts needed"],
                    ["Complete","Every pair connected","n(n-1)/2 edges"],
                    ["Bipartite","2-colorable, no odd cycles","BFS 2-coloring check"],
                  ].map(([t,d,k]) => (
                    <tr key={t} className="border-b border-slate-800">
                      <td className="py-2 pr-4 font-mono text-cyan-300 text-xs">{t}</td>
                      <td className="py-2 pr-4 text-xs">{d}</td>
                      <td className="py-2 text-xs text-slate-400">{k}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <Card>
            <CardTitle>Visual Diagrams</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <pre className="text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs font-mono bg-slate-950 p-3 rounded max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`// Directed vs Undirected
Directed (Digraph):
  A --> B --> C
  ^           |
  |           v
  D <--------- E

Undirected:
  A --- B --- C
  |           |
  D --------- E`}</pre>
              <pre className="text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs font-mono bg-slate-950 p-3 rounded max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`// Weighted vs DAG
Weighted Graph:
  A --3-- B --7-- C
   \     /
    5   2
     \ /
      D

DAG (no cycles, directed):
  A --> B --> D
  |     ^
  v     |
  C ----+`}</pre>
            </div>
          </Card>
        </Section>

        {/* Algorithms Code */}
        <Section>
          <SectionTitle>Graph Algorithms — Code</SectionTitle>
          <div className="space-y-6">

            <Card>
              <CardTitle>BFS — Iterative (C++)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-4 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`#include <bits/stdc++.h>
using namespace std;

void bfs(vector<vector<int>>& adj, int start, int V) {
    vector<bool> visited(V, false);
    queue<int> q;
    visited[start] = true;
    q.push(start);

    while (!q.empty()) {
        int node = q.front(); q.pop();
        cout << node << " ";
        for (int nb : adj[node]) {
            if (!visited[nb]) {
                visited[nb] = true;
                q.push(nb);
            }
        }
    }
}
// Time: O(V+E)  Space: O(V)`}</pre>
            </Card>

            <Card>
              <CardTitle>DFS — Iterative & Recursive (C++)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-4 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`// DFS Iterative
void dfsIterative(vector<vector<int>>& adj, int start, int V) {
    vector<bool> visited(V, false);
    stack<int> stk;
    stk.push(start);
    while (!stk.empty()) {
        int node = stk.top(); stk.pop();
        if (visited[node]) continue;
        visited[node] = true;
        cout << node << " ";
        for (int nb : adj[node]) {
            if (!visited[nb]) stk.push(nb);
        }
    }
}

// DFS Recursive
void dfsRecursive(vector<vector<int>>& adj, int node,
                  vector<bool>& visited) {
    visited[node] = true;
    cout << node << " ";
    for (int nb : adj[node]) {
        if (!visited[nb]) dfsRecursive(adj, nb, visited);
    }
}
// Time: O(V+E)  Space: O(V) stack`}</pre>
            </Card>

            <Card>
              <CardTitle>Dijkstra's Shortest Path (C++ with STL)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-4 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`#include <bits/stdc++.h>
using namespace std;

vector<int> dijkstra(vector<vector<pair<int,int>>>& adj,
                     int src, int V) {
    vector<int> dist(V, INT_MAX);
    // min-heap: {dist, node}
    priority_queue<pair<int,int>,
                   vector<pair<int,int>>,
                   greater<pair<int,int>>> pq;
    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue; // stale entry
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}
// Time: O((V+E) log V)  Space: O(V+E)`}</pre>
            </Card>

            <Card>
              <CardTitle>Cycle Detection (C++)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-4 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`// Undirected: BFS/DFS parent tracking
bool hasCycleUndirected(vector<vector<int>>& adj, int V) {
    vector<bool> visited(V, false);
    for (int i = 0; i < V; i++) {
        if (!visited[i]) {
            queue<pair<int,int>> q; // {node, parent}
            visited[i] = true;
            q.push({i, -1});
            while (!q.empty()) {
                auto [u, par] = q.front(); q.pop();
                for (int v : adj[u]) {
                    if (!visited[v]) { visited[v]=true; q.push({v,u}); }
                    else if (v != par) return true; // cycle!
                }
            }
        }
    }
    return false;
}

// Directed: 3-color DFS
// 0=WHITE(unvisited), 1=GRAY(in stack), 2=BLACK(done)
bool dfsColor(vector<vector<int>>& adj, int u, vector<int>& color) {
    color[u] = 1; // GRAY
    for (int v : adj[u]) {
        if (color[v] == 1) return true; // back edge = cycle
        if (color[v] == 0 && dfsColor(adj, v, color)) return true;
    }
    color[u] = 2; // BLACK
    return false;
}
bool hasCycleDirected(vector<vector<int>>& adj, int V) {
    vector<int> color(V, 0);
    for (int i = 0; i < V; i++)
        if (color[i] == 0 && dfsColor(adj, i, color)) return true;
    return false;
}`}</pre>
            </Card>

          </div>
        </Section>

        {/* Topological Sort */}
        <Section>
          <SectionTitle>Topological Sort</SectionTitle>
          <NoteBox>Topological sort only works on DAGs — if a cycle exists, it is impossible.</NoteBox>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardTitle>Kahn's Algorithm (BFS + In-degree)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-4 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`vector<int> topoKahn(vector<vector<int>>& adj, int V) {
    vector<int> indegree(V, 0);
    for (int u = 0; u < V; u++)
        for (int v : adj[u]) indegree[v]++;

    queue<int> q;
    for (int i = 0; i < V; i++)
        if (indegree[i] == 0) q.push(i);

    vector<int> order;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (--indegree[v] == 0) q.push(v);
        }
    }
    // If order.size() != V, cycle detected!
    return order;
}
// Time: O(V+E)`}</pre>
            </Card>
            <Card>
              <CardTitle>DFS-based Topological Sort</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-4 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`void dfsTopo(vector<vector<int>>& adj, int u,
             vector<bool>& visited, stack<int>& stk) {
    visited[u] = true;
    for (int v : adj[u])
        if (!visited[v]) dfsTopo(adj, v, visited, stk);
    stk.push(u); // post-order push
}

vector<int> topoDFS(vector<vector<int>>& adj, int V) {
    vector<bool> visited(V, false);
    stack<int> stk;
    for (int i = 0; i < V; i++)
        if (!visited[i]) dfsTopo(adj, i, visited, stk);

    vector<int> order;
    while (!stk.empty()) {
        order.push_back(stk.top()); stk.pop();
    }
    return order;
}
// Time: O(V+E)`}</pre>
            </Card>
          </div>
        </Section>

        {/* MST */}
        <Section>
          <SectionTitle>Minimum Spanning Tree</SectionTitle>
          <TipBox>
            Use <strong>Kruskal's</strong> for sparse graphs (edge list easy to sort) and
            <strong> Prim's</strong> for dense graphs (O(V²) with adjacency matrix). Both produce valid MSTs.
          </TipBox>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardTitle>Kruskal's (Sort + Union-Find)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`struct Edge { int u, v, w; };
int parent[100], rank_[100];

int find(int x) {
    if (parent[x] != x)
        parent[x] = find(parent[x]); // path compression
    return parent[x];
}
void unite(int a, int b) {
    a = find(a); b = find(b);
    if (rank_[a] < rank_[b]) swap(a, b);
    parent[b] = a;
    if (rank_[a] == rank_[b]) rank_[a]++;
}

int kruskal(vector<Edge>& edges, int V) {
    sort(edges.begin(), edges.end(),
         [](Edge& a, Edge& b){ return a.w < b.w; });
    for (int i = 0; i < V; i++) { parent[i]=i; rank_[i]=0; }
    int mstCost = 0;
    for (auto& e : edges) {
        if (find(e.u) != find(e.v)) {
            unite(e.u, e.v);
            mstCost += e.w;
        }
    }
    return mstCost;
}
// Time: O(E log E)`}</pre>
            </Card>
            <Card>
              <CardTitle>Prim's (Min-Heap + Visited Set)</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`int prim(vector<vector<pair<int,int>>>& adj, int V) {
    vector<bool> inMST(V, false);
    // {weight, vertex}
    priority_queue<pair<int,int>,
                   vector<pair<int,int>>,
                   greater<>> pq;
    pq.push({0, 0}); // start from vertex 0
    int mstCost = 0;

    while (!pq.empty()) {
        auto [w, u] = pq.top(); pq.pop();
        if (inMST[u]) continue;
        inMST[u] = true;
        mstCost += w;
        for (auto [v, wt] : adj[u]) {
            if (!inMST[v]) pq.push({wt, v});
        }
    }
    return mstCost;
}
// Time: O((V+E) log V)`}</pre>
            </Card>
          </div>
        </Section>

        {/* Adjacency List vs Matrix Deep Dive */}
        <Section>
          <SectionTitle>Adjacency List vs Matrix — Deep Dive</SectionTitle>
          <Card className="mb-6">
            <CardTitle>Comparison</CardTitle>
            <div className="overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left border-b border-slate-700">
                    <th className="pb-2 text-slate-400">Operation</th>
                    <th className="pb-2 text-cyan-400">Adjacency List</th>
                    <th className="pb-2 text-yellow-400">Adjacency Matrix</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  {[
                    ["Space","O(V+E)","O(V²)"],
                    ["Add Edge","O(1)","O(1)"],
                    ["Remove Edge","O(degree)","O(1)"],
                    ["Edge Lookup","O(degree)","O(1)"],
                    ["Iterate Neighbors","O(degree)","O(V)"],
                    ["Best For","Sparse graphs","Dense graphs / fast lookup"],
                  ].map(([op,a,b]) => (
                    <tr key={op} className="border-b border-slate-800">
                      <td className="py-2 pr-4 font-mono">{op}</td>
                      <td className="py-2 pr-4 text-cyan-300 font-mono">{a}</td>
                      <td className="py-2 text-yellow-300 font-mono">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardTitle>C Struct: Adjacency List</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`#define V 100
#define MAX_EDGES 500

struct AdjNode {
    int dest;
    int weight;
    int next; // index into pool, -1 = end
};

struct AdjNode pool[MAX_EDGES];
int head[V]; // head[i] = first node index
int poolSize = 0;

void initGraph() {
    for (int i = 0; i < V; i++) head[i] = -1;
}

void addEdge(int u, int v, int w) {
    pool[poolSize] = (struct AdjNode){v, w, head[u]};
    head[u] = poolSize++;
    // For undirected, add reverse:
    pool[poolSize] = (struct AdjNode){u, w, head[v]};
    head[v] = poolSize++;
}

void printAdj(int u) {
    int i = head[u];
    while (i != -1) {
        printf("%d(%d) ", pool[i].dest, pool[i].weight);
        i = pool[i].next;
    }
}`}</pre>
            </Card>
            <Card>
              <CardTitle>C++ Class: Weighted Adjacency List</CardTitle>
              <pre className="bg-slate-950 text-cyan-300 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs p-3 rounded overflow-hidden max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">{`#include <bits/stdc++.h>
using namespace std;

class Graph {
    int V;
    // pair<neighbor, weight>
    vector<vector<pair<int,int>>> adj;
public:
    Graph(int v) : V(v), adj(v) {}

    void addEdge(int u, int v, int w,
                 bool directed = false) {
        adj[u].push_back({v, w});
        if (!directed) adj[v].push_back({u, w});
    }

    void printGraph() {
        for (int u = 0; u < V; u++) {
            cout << u << ": ";
            for (auto [v, w] : adj[u])
                cout << v << "(" << w << ") ";
            cout << "\\n";
        }
    }

    // Access adjacency list
    vector<pair<int,int>>& neighbors(int u) {
        return adj[u];
    }
};`}</pre>
            </Card>
          </div>
        </Section>

        {/* Applications */}
        <Section>
          <SectionTitle>Applications</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: "👥", title: "Social Networks", desc: "Friendships as edges, communities as connected components. BFS for friend suggestions." },
              { icon: "🗺️", title: "GPS / Maps", desc: "Road networks as weighted graphs. Dijkstra's / A* for shortest routes." },
              { icon: "🌐", title: "Internet Routing", desc: "Routers as vertices, cables as edges. OSPF uses Dijkstra's to find shortest paths." },
              { icon: "⚙️", title: "Compilers", desc: "Control Flow Graphs (CFG) and ASTs model program structure for optimization." },
              { icon: "📦", title: "Dependency Resolution", desc: "Package managers (npm, pip) use DAGs and topological sort to install in order." },
              { icon: "🕷️", title: "Web Crawlers", desc: "Pages are vertices, hyperlinks are edges. BFS crawls the web breadth-first." },
              { icon: "🎯", title: "Recommendation Systems", desc: "Bipartite graphs model user–item interactions for collaborative filtering." },
              { icon: "🔌", title: "Circuit Design", desc: "Electronic circuits modeled as graphs for analysis, simulation, and layout." },
            ].map((a) => (
              <Card key={a.title} className="text-center">
                <div className="text-3xl mb-2">{a.icon}</div>
                <div className="text-cyan-300 font-semibold text-sm mb-1">{a.title}</div>
                <div className="text-slate-400 text-xs">{a.desc}</div>
              </Card>
            ))}
          </div>
        </Section>

        {/* When to Use a Graph? */}
        <Section>
          <SectionTitle>When to Use a Graph?</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ["Many-to-many relationships","Graph (general)"],
              ["Shortest path (weighted)","Dijkstra's / Bellman-Ford"],
              ["Shortest path (unweighted)","BFS"],
              ["Scheduling with dependencies","Topological Sort (DAG)"],
              ["Minimum spanning tree","Kruskal's or Prim's"],
              ["Hierarchy only (no cycles)","Tree (special graph)"],
              ["Key → value lookup","Hash Map (not Graph)"],
              ["All-pairs shortest path","Floyd-Warshall O(V³)"],
            ].map(([cond, sol]) => (
              <div key={cond} className="flex items-start gap-3 bg-yellow-950/30 border border-yellow-900 rounded-lg p-4">
                <span className="text-yellow-400 text-lg">📌</span>
                <div>
                  <div className="text-yellow-200 text-sm">{cond}</div>
                  <div className="text-cyan-400 font-mono text-xs mt-1">→ {sol}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Quiz */}
        <Section>
          <SectionTitle>Quiz — 30 Questions</SectionTitle>
          <QuizSection />
        </Section>

        {/* Interview Questions */}
        <Section>
          <SectionTitle>Interview Questions</SectionTitle>
          <Card>
            <div className="grid lg:grid-cols-2 gap-x-8">
            <BulletList items={[
              "Given a graph, determine if it is bipartite (BFS 2-coloring).",
              "Find the number of connected components in an undirected graph.",
              "Detect a cycle in a directed graph using DFS (3-color marking).",
              "Find the shortest path between two nodes in an unweighted graph (BFS).",
              "Implement Dijkstra's shortest path for a weighted graph.",
              "Perform topological sort on a DAG (Kahn's + DFS-based).",
              "Find the minimum spanning tree using Kruskal's or Prim's.",
              "Given a matrix of 0s and 1s, find the number of islands (DFS/BFS flood fill).",
              "Clone a graph (deep copy with HashMap for visited nodes).",
              "Find if a path exists between two nodes in a directed graph.",
              "Find all strongly connected components (Kosaraju's / Tarjan's algorithm).",
              "Determine if a graph has a negative weight cycle (Bellman-Ford).",
              "Find the critical connections (bridges) in a network (Tarjan's bridge finding).",
              "Course Schedule problem: given prerequisites, find valid order or detect cycle (Topological Sort).",
            ]} />
                      </div>
          </Card>
        </Section>

        {/* ── LEETCODE PROBLEMS ── */}
        <Section>
          <SectionTitle subtitle="Practice these problems to master Graphs">
            LeetCode Problems
          </SectionTitle>

          <div className="grid lg:grid-cols-2 gap-3">
            {[
              { num: 200, title: "Number of Islands", diff: "Medium", tags: ["Graph", "BFS", "DFS"] },
              { num: 133, title: "Clone Graph", diff: "Medium", tags: ["Graph", "BFS", "DFS"] },
              { num: 994, title: "Rotting Oranges", diff: "Medium", tags: ["BFS", "Queue", "Grid"] },
              { num: 207, title: "Course Schedule", diff: "Medium", tags: ["Graph", "Topological Sort", "DFS"] },
              { num: 210, title: "Course Schedule II", diff: "Medium", tags: ["Graph", "Topological Sort", "BFS"] },
              { num: 785, title: "Is Graph Bipartite?", diff: "Medium", tags: ["Graph", "BFS", "DFS"] },
              { num: 547, title: "Number of Provinces", diff: "Medium", tags: ["Graph", "DFS", "Union Find"] },
              { num: 743, title: "Network Delay Time", diff: "Medium", tags: ["Graph", "Dijkstra", "Heap"] },
              { num: 684, title: "Redundant Connection", diff: "Medium", tags: ["Graph", "Union Find", "Cycle"] },
              { num: 127, title: "Word Ladder", diff: "Hard", tags: ["BFS", "Graph", "Shortest Path"] },
            ].map((p) => (
              <div
                key={p.num}
                className="flex items-center gap-1.5 sm:gap-3 bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 min-w-0"
              >
                <span className="text-slate-500 font-mono text-[7px] min-[380px]:text-[8px] sm:text-xs w-7 sm:w-10 shrink-0">
                  #{p.num}
                </span>

                <span className="text-white text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm font-medium flex-1 min-w-0 leading-tight">
                  {p.title}
                </span>

                <span
                  className={`px-2 py-0.5 rounded-full text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-semibold ${
                    p.diff === "Easy"
                      ? "bg-emerald-900 text-emerald-300"
                      : p.diff === "Medium"
                        ? "bg-yellow-900 text-yellow-300"
                        : "bg-rose-900 text-rose-300"
                  }`}
                >
                  {p.diff}
                </span>

                <div className="flex gap-1 flex-wrap">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-semibold bg-slate-700 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Quick Revision Notes */}
        <Section>
          <SectionTitle>Quick Revision Notes</SectionTitle>
          <div className="bg-cyan-950/30 border border-cyan-900 rounded-lg sm:rounded-xl p-2.5 sm:p-4 lg:p-6">
            <div className="space-y-1 sm:space-y-2 font-mono text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm text-cyan-200 leading-4 sm:leading-5">
              {[
                "Graph = V vertices + E edges; can be directed/undirected, weighted/unweighted",
                "Adjacency List: O(V+E) space — best for sparse graphs",
                "Adjacency Matrix: O(V²) space — O(1) edge lookup, best for dense graphs",
                "BFS uses Queue (FIFO) → finds shortest path in unweighted graphs",
                "DFS uses Stack (LIFO or recursion) → good for cycle detection, connectivity",
                "Dijkstra's: single-source shortest path, O((V+E) log V), no negative weights",
                "Bellman-Ford: handles negative weights, detects negative cycles, O(V·E)",
                "Floyd-Warshall: all-pairs shortest paths in O(V³)",
                "Topological Sort: valid only on DAGs; Kahn's (BFS) or DFS post-order",
                "Kruskal's MST: sort edges by weight + Union-Find, O(E log E)",
                "Prim's MST: expand from vertex via min-heap, O((V+E) log V)",
                "Cycle in undirected: BFS/DFS parent tracking; directed: 3-color DFS",
                "Bipartite check: BFS 2-coloring; fails if same-color edge found",
                "Connected components: run DFS/BFS from each unvisited vertex",
              ].map((note, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-cyan-500">✓</span>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

      </div>
    </div>
  );
}