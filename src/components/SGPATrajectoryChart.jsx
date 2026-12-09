import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function SGPATrajectoryChart({ semesters = [], cgpa = '9.56' }) {
  const [activeSemIndex, setActiveSemIndex] = useState(null)

  if (!semesters || semesters.length === 0) return null

  // Chart dimensions & scaling
  const width = 720
  const height = 200
  const padding = { top: 28, bottom: 36, left: 48, right: 28 }
  const usableWidth = width - padding.left - padding.right
  const usableHeight = height - padding.top - padding.bottom

  // Y-axis range: 8.50 to 10.00
  const minY = 8.50
  const maxY = 10.00
  const yRange = maxY - minY

  // Compute exact coordinates for each semester
  const points = semesters.map((s, i) => {
    const x = padding.left + (i / (semesters.length - 1)) * usableWidth
    const numericVal = parseFloat(s.sgpa)
    const normalizedY = (numericVal - minY) / yRange
    const y = padding.top + (1 - normalizedY) * usableHeight

    const prevNumeric = i > 0 ? parseFloat(semesters[i - 1].sgpa) : null
    const delta = prevNumeric !== null ? (numericVal - prevNumeric).toFixed(2) : null

    return {
      sem: s.sem,
      sgpa: s.sgpa,
      numericVal,
      delta,
      x,
      y,
      isPerfect: s.sgpa === '10.00'
    }
  })

  // Reference lines: 10.00, 9.50, 9.00, 8.50
  const gridLevels = [
    { val: 10.00, label: '10.0' },
    { val: 9.50, label: '9.5' },
    { val: 9.00, label: '9.0' },
    { val: 8.50, label: '8.5' }
  ].map((lvl) => ({
    ...lvl,
    y: padding.top + (1 - (lvl.val - minY) / yRange) * usableHeight
  }))

  // Cumulative CGPA benchmark line (9.56)
  const cgpaNumeric = parseFloat(cgpa) || 9.56
  const cgpaY = padding.top + (1 - (cgpaNumeric - minY) / yRange) * usableHeight

  // Smooth SVG path construction (cardinal spline / cubic bezier)
  const linePath = points.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`
    const prev = points[i - 1]
    const cx1 = prev.x + (pt.x - prev.x) / 2
    const cy1 = prev.y
    const cx2 = prev.x + (pt.x - prev.x) / 2
    const cy2 = pt.y
    return `${acc} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${pt.x} ${pt.y}`
  }, '')

  // Area path: line path closed down to baseline
  const baselineY = padding.top + usableHeight
  const firstPt = points[0]
  const lastPt = points[points.length - 1]
  const areaPath = `${linePath} L ${lastPt.x} ${baselineY} L ${firstPt.x} ${baselineY} Z`

  const activePoint = activeSemIndex !== null ? points[activeSemIndex] : null

  return (
    <div className="space-y-5">
      {/* Clean Header Bar with Live Telemetry */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
            Semester-Wise SGPA Performance Trajectory
          </h4>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs font-mono text-neutral-500 whitespace-nowrap">
            <span>SPPU Grade Scale (8.5 - 10.0)</span>
            <span>•</span>
            <span className="text-[#00f59b]">CGPA: {cgpa} / 10.0</span>
          </div>
        </div>

        {/* Dynamic Telemetry Badge: fixed-height slot so swapping states never shifts the header. */}
        <div className="h-8 flex items-center sm:justify-end shrink-0">
          {activePoint ? (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/[0.06] border border-white/15 text-xs font-mono whitespace-nowrap">
              <span className="text-neutral-400">Sem {activePoint.sem}:</span>
              <span className={`font-bold ${activePoint.isPerfect ? 'text-[#00f59b]' : 'text-white'}`}>
                {activePoint.sgpa} SGPA
              </span>
              {activePoint.isPerfect && (
                <span className="px-1.5 py-0.5 rounded bg-[#00f59b]/20 text-[#00f59b] font-semibold text-xs">
                  PERFECT 10
                </span>
              )}
              {activePoint.delta !== null && (
                <span className={`text-xs ${parseFloat(activePoint.delta) >= 0 ? 'text-[#00f59b]' : 'text-amber-400'}`}>
                  ({parseFloat(activePoint.delta) > 0 ? `+${activePoint.delta}` : activePoint.delta})
                </span>
              )}
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#00f59b]/10 border border-[#00f59b]/25 text-[#00f59b] text-xs font-mono whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] animate-pulse" />
              <span>Semesters IV & VI: 10.00 SGPA</span>
            </div>
          )}
        </div>
      </div>

      {/* SVG Chart Surface with clean breathing room */}
      <div className="relative p-2 sm:p-4 rounded-2xl bg-[#090b10] border border-white/[0.08] overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
        >
          <defs>
            {/* Area gradient fill */}
            <linearGradient id="clean-trajectory-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00f59b" stopOpacity="0.22" />
              <stop offset="80%" stopColor="#00f59b" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#00f59b" stopOpacity="0.00" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y-Axis Numbers */}
          {gridLevels.map((lvl) => (
            <g key={lvl.val}>
              <line
                x1={padding.left}
                y1={lvl.y}
                x2={width - padding.right}
                y2={lvl.y}
                stroke="rgba(255, 255, 255, 0.06)"
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <text
                x={padding.left - 10}
                y={lvl.y + 4}
                textAnchor="end"
                className="font-mono text-xs fill-neutral-500 font-medium"
              >
                {lvl.label}
              </text>
            </g>
          ))}

          {/* Cumulative CGPA (9.56) Reference Line */}
          <line
            x1={padding.left}
            y1={cgpaY}
            x2={width - padding.right}
            y2={cgpaY}
            stroke="rgba(0, 245, 155, 0.25)"
            strokeDasharray="6 4"
            strokeWidth="1"
          />

          {/* Area Fill */}
          <path
            d={areaPath}
            fill="url(#clean-trajectory-area)"
          />

          {/* Trajectory Curve Stroke */}
          <path
            d={linePath}
            fill="none"
            stroke="#00f59b"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Active Hover Vertical Guide Line */}
          {activePoint && (
            <line
              x1={activePoint.x}
              y1={padding.top}
              x2={activePoint.x}
              y2={baselineY}
              stroke="rgba(255, 255, 255, 0.25)"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
          )}

          {/* Clean Data Points & X-Axis Labels */}
          {points.map((pt, i) => {
            const isHovered = activeSemIndex === i
            return (
              <g
                key={pt.sem}
                className="cursor-pointer"
                onMouseEnter={() => setActiveSemIndex(i)}
                onMouseLeave={() => setActiveSemIndex(null)}
              >
                {/* Generous invisible hit zone */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="22"
                  fill="transparent"
                />

                {/* Outer halo on perfect or hovered */}
                {(pt.isPerfect || isHovered) && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? '9' : '7'}
                    fill="none"
                    stroke="#00f59b"
                    strokeWidth="1.5"
                    strokeOpacity={isHovered ? '0.9' : '0.4'}
                  />
                )}

                {/* Node core */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? '5' : '4'}
                  style={{ transition: 'r 0.18s ease-out' }}
                  fill={pt.isPerfect ? '#00f59b' : '#ffffff'}
                  stroke="#090b10"
                  strokeWidth="2"
                />

                {/* X-Axis Semester Label */}
                <text
                  x={pt.x}
                  y={baselineY + 20}
                  textAnchor="middle"
                  className={`font-mono text-xs uppercase transition-colors duration-200 ${
                    isHovered
                      ? 'fill-white font-bold'
                      : pt.isPerfect
                      ? 'fill-[#00f59b] font-semibold'
                      : 'fill-neutral-400'
                  }`}
                >
                  Sem {pt.sem}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Synchronized Clean Semester Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {points.map((pt, i) => {
          const isHovered = activeSemIndex === i
          const deltaNum = pt.delta !== null ? parseFloat(pt.delta) : null

          return (
            <motion.div
              key={pt.sem}
              onMouseEnter={() => setActiveSemIndex(i)}
              onMouseLeave={() => setActiveSemIndex(null)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out will-change-transform ${
                isHovered
                  ? 'bg-white/[0.08] border-white/30 -translate-y-0.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
                  : pt.isPerfect
                  ? 'bg-[#00f59b]/[0.06] border-[#00f59b]/35 shadow-[0_0_12px_rgba(0,245,155,0.1)]'
                  : 'bg-white/[0.02] border-white/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="font-semibold uppercase">Sem {pt.sem}</span>
                {pt.isPerfect ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] shadow-[0_0_6px_#00f59b]" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                )}
              </div>

              <div className="flex items-baseline justify-between mt-2">
                <span
                  className={`font-mono text-xl font-extrabold ${
                    pt.isPerfect ? 'text-[#00f59b]' : 'text-white'
                  }`}
                >
                  {pt.sgpa}
                </span>

                {deltaNum !== null && (
                  <div className="flex items-center gap-0.5 text-xs font-mono">
                    {deltaNum > 0 ? (
                      <TrendingUp size={12} className="text-[#00f59b]" />
                    ) : deltaNum < 0 ? (
                      <TrendingDown size={12} className="text-amber-400" />
                    ) : (
                      <Minus size={12} className="text-neutral-500" />
                    )}
                    <span
                      className={
                        deltaNum > 0
                          ? 'text-[#00f59b] font-medium'
                          : deltaNum < 0
                          ? 'text-amber-400'
                          : 'text-neutral-500'
                      }
                    >
                      {deltaNum > 0 ? `+${pt.delta}` : pt.delta}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-2 pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className={pt.isPerfect ? 'text-[#00f59b] font-medium' : 'text-neutral-400'}>
                  {pt.isPerfect ? 'Perfect Score' : 'Distinction'}
                </span>
                {pt.isPerfect && (
                  <Award size={13} className="text-[#00f59b] shrink-0" />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
