import { useState, useMemo } from "react";

export default function CoordinateGeometryVisualizer() {
  const [p1, setP1] = useState({ x: 1, y: 1 });
  const [p2, setP2] = useState({ x: 5, y: 4 });
  const [p3, setP3] = useState({ x: 2, y: 5 });

  const metrics = useMemo(() => {
    // Distance P1 - P2
    const dx12 = p2.x - p1.x;
    const dy12 = p2.y - p1.y;
    const euclideanDist12 = Math.sqrt(dx12 * dx12 + dy12 * dy12);
    const manhattanDist12 = Math.abs(dx12) + Math.abs(dy12);

    // Orientation & Cross product
    // (y2 - y1)*(x3 - x2) - (x2 - x1)*(y3 - y2)
    const crossProduct = (p2.y - p1.y) * (p3.x - p2.x) - (p2.x - p1.x) * (p3.y - p2.y);
    let orientation = "Collinear (Lie on same line)";
    if (crossProduct > 0) orientation = "Clockwise Turn";
    if (crossProduct < 0) orientation = "Counter-Clockwise Turn";

    // Shoelace area
    const shoelaceArea =
      0.5 *
      Math.abs(
        p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y)
      );

    return {
      euclideanDist12,
      manhattanDist12,
      crossProduct,
      orientation,
      shoelaceArea,
    };
  }, [p1, p2, p3]);

  // SVG grid sizing
  const gridSize = 8;
  const svgWidth = 320;
  const svgHeight = 260;
  const padding = 30;
  const scaleX = (svgWidth - 2 * padding) / gridSize;
  const scaleY = (svgHeight - 2 * padding) / gridSize;

  const toSvgX = (x) => padding + x * scaleX;
  const toSvgY = (y) => svgHeight - padding - y * scaleY;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE SIMULATOR
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Geometry, Distance &amp; Shoelace Area Workbench
          </h3>
        </div>

        <div className="flex gap-2">
          {[
            { label: "Collinear", pt1: { x: 1, y: 1 }, pt2: { x: 3, y: 3 }, pt3: { x: 5, y: 5 } },
            { label: "Right Δ", pt1: { x: 1, y: 1 }, pt2: { x: 5, y: 1 }, pt3: { x: 1, y: 4 } },
            { label: "General Δ", pt1: { x: 1, y: 1 }, pt2: { x: 6, y: 2 }, pt3: { x: 3, y: 6 } },
          ].map(({ label, pt1, pt2, pt3 }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setP1(pt1);
                setP2(pt2);
                setP3(pt3);
              }}
              className="cursor-pointer px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-mono font-bold text-slate-700 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Coordinate Input Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 font-mono text-xs">
        <div className="p-3 rounded-lg border border-blue-200 bg-blue-50/50 flex items-center justify-between">
          <span className="font-bold text-blue-900">Point P₁ (Blue):</span>
          <div className="flex gap-1.5">
            <input
              type="number"
              min="0"
              max="8"
              value={p1.x}
              onChange={(e) => setP1({ ...p1, x: Number(e.target.value) })}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-bold text-slate-900"
            />
            <input
              type="number"
              min="0"
              max="8"
              value={p1.y}
              onChange={(e) => setP1({ ...p1, y: Number(e.target.value) })}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-bold text-slate-900"
            />
          </div>
        </div>

        <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/50 flex items-center justify-between">
          <span className="font-bold text-emerald-900">Point P₂ (Green):</span>
          <div className="flex gap-1.5">
            <input
              type="number"
              min="0"
              max="8"
              value={p2.x}
              onChange={(e) => setP2({ ...p2, x: Number(e.target.value) })}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-bold text-slate-900"
            />
            <input
              type="number"
              min="0"
              max="8"
              value={p2.y}
              onChange={(e) => setP2({ ...p2, y: Number(e.target.value) })}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-bold text-slate-900"
            />
          </div>
        </div>

        <div className="p-3 rounded-lg border border-amber-200 bg-amber-50/50 flex items-center justify-between">
          <span className="font-bold text-amber-900">Point P₃ (Amber):</span>
          <div className="flex gap-1.5">
            <input
              type="number"
              min="0"
              max="8"
              value={p3.x}
              onChange={(e) => setP3({ ...p3, x: Number(e.target.value) })}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-bold text-slate-900"
            />
            <input
              type="number"
              min="0"
              max="8"
              value={p3.y}
              onChange={(e) => setP3({ ...p3, y: Number(e.target.value) })}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-1 text-center font-bold text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Grid Canvas & Metric Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* SVG Grid */}
        <div className="lg:col-span-6 flex justify-center bg-slate-50 p-2 rounded-xl border border-slate-200 overflow-hidden">
          <svg width={svgWidth} height={svgHeight} className="select-none font-mono">
            {/* Grid lines */}
            {Array.from({ length: gridSize + 1 }, (_, i) => (
              <g key={i}>
                <line
                  x1={toSvgX(i)}
                  y1={toSvgY(0)}
                  x2={toSvgX(i)}
                  y2={toSvgY(gridSize)}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <line
                  x1={toSvgX(0)}
                  y1={toSvgY(i)}
                  x2={toSvgX(gridSize)}
                  y2={toSvgY(i)}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={toSvgX(i)}
                  y={toSvgY(0) + 14}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#94a3b8"
                >
                  {i}
                </text>
                <text
                  x={toSvgX(0) - 10}
                  y={toSvgY(i) + 3}
                  textAnchor="end"
                  fontSize="9"
                  fill="#94a3b8"
                >
                  {i}
                </text>
              </g>
            ))}

            {/* Triangle polygon */}
            <polygon
              points={`${toSvgX(p1.x)},${toSvgY(p1.y)} ${toSvgX(p2.x)},${toSvgY(p2.y)} ${toSvgX(p3.x)},${toSvgY(p3.y)}`}
              fill="rgba(59, 130, 246, 0.12)"
              stroke="#3b82f6"
              strokeWidth="2"
            />

            {/* Points */}
            <circle cx={toSvgX(p1.x)} cy={toSvgY(p1.y)} r="6" fill="#2563eb" />
            <text x={toSvgX(p1.x)} y={toSvgY(p1.y) - 9} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e40af">
              P₁({p1.x},{p1.y})
            </text>

            <circle cx={toSvgX(p2.x)} cy={toSvgY(p2.y)} r="6" fill="#16a34a" />
            <text x={toSvgX(p2.x)} y={toSvgY(p2.y) - 9} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#166534">
              P₂({p2.x},{p2.y})
            </text>

            <circle cx={toSvgX(p3.x)} cy={toSvgY(p3.y)} r="6" fill="#d97706" />
            <text x={toSvgX(p3.x)} y={toSvgY(p3.y) - 9} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#92400e">
              P₃({p3.x},{p3.y})
            </text>
          </svg>
        </div>

        {/* Metric Cards */}
        <div className="lg:col-span-6 space-y-2.5 font-mono text-xs">
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-slate-600 font-semibold">Euclidean Distance (P₁ → P₂):</span>
            <span className="font-bold text-blue-900">
              √(({p2.x}−{p1.x})² + ({p2.y}−{p1.y})²) = {metrics.euclideanDist12.toFixed(3)}
            </span>
          </div>

          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-slate-600 font-semibold">Manhattan Distance (P₁ → P₂):</span>
            <span className="font-bold text-emerald-900">
              |{p2.x}−{p1.x}| + |{p2.y}−{p1.y}| = {metrics.manhattanDist12} units
            </span>
          </div>

          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-slate-600 font-semibold">Point Orientation:</span>
            <span
              className={`font-bold ${
                metrics.crossProduct === 0
                  ? "text-blue-900"
                  : metrics.crossProduct > 0
                  ? "text-amber-900"
                  : "text-purple-900"
              }`}
            >
              {metrics.orientation} (Cross: {metrics.crossProduct})
            </span>
          </div>

          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-slate-600 font-semibold">Triangle Area (Shoelace):</span>
            <span className="font-bold text-slate-900">
              {metrics.shoelaceArea.toFixed(2)} sq units
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
