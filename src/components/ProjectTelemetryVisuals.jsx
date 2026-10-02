/**
 * High-craft visual telemetry preview components for flagship project cards.
 * Provides instant architectural insight and hardware-aesthetic coolness.
 */

export function ArgusGraphVisual() {
  return (
    <div className="relative w-full h-24 my-3.5 rounded-xl bg-[#07090e]/80 border border-white/[0.07] overflow-hidden flex items-center justify-between px-4 py-2 select-none group/telemetry">
      {/* Background coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)',
          backgroundSize: '12px 12px'
        }}
      />

      {/* Left: Interactive Node Graph Cluster SVG */}
      <div className="relative w-44 h-full shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 160 80" className="w-full h-full">
          {/* Edges */}
          <line x1="25" y1="40" x2="65" y2="20" stroke="rgba(0, 245, 155, 0.4)" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="25" y1="40" x2="65" y2="60" stroke="rgba(0, 245, 155, 0.4)" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="65" y1="20" x2="115" y2="30" stroke="#00f59b" strokeWidth="2" />
          <line x1="65" y1="60" x2="115" y2="30" stroke="#00f59b" strokeWidth="2" />
          <line x1="115" y1="30" x2="145" y2="50" stroke="rgba(251, 191, 36, 0.7)" strokeWidth="2" />
          <line x1="65" y1="20" x2="65" y2="60" stroke="rgba(0, 245, 155, 0.2)" strokeWidth="1" />

          {/* Nodes */}
          <circle cx="25" cy="40" r="5" fill="#090c12" stroke="#00f59b" strokeWidth="1.5" />
          <circle cx="65" cy="20" r="6" fill="#090c12" stroke="#00f59b" strokeWidth="2" />
          <circle cx="65" cy="60" r="6" fill="#090c12" stroke="#00f59b" strokeWidth="2" />
          
          {/* Collusion Core Node (pulsing ring) */}
          <circle cx="115" cy="30" r="9" fill="rgba(0, 245, 155, 0.15)" stroke="#00f59b" strokeWidth="2" className="animate-pulse" />
          <circle cx="115" cy="30" r="4" fill="#00f59b" />

          {/* Outlier Node */}
          <circle cx="145" cy="50" r="5" fill="#090c12" stroke="#fbbf24" strokeWidth="1.5" />

          {/* Node Labels */}
          <text x="25" y="55" fill="#737373" fontSize="6" fontFamily="monospace" textAnchor="middle">acc_12</text>
          <text x="65" y="12" fill="#737373" fontSize="6" fontFamily="monospace" textAnchor="middle">dev_id</text>
          <text x="65" y="73" fill="#737373" fontSize="6" fontFamily="monospace" textAnchor="middle">ip_mesh</text>
          <text x="115" y="47" fill="#00f59b" fontSize="7" fontFamily="monospace" fontWeight="bold" textAnchor="middle">RING_31</text>
          <text x="145" y="64" fill="#fbbf24" fontSize="6" fontFamily="monospace" textAnchor="middle">syndicate</text>
        </svg>
      </div>

      {/* Right: Real-time Multigraph Telemetry Metrics */}
      <div className="flex flex-col justify-center items-end text-right z-10 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b] animate-ping" />
          <span className="font-mono text-xs text-[#00f59b] uppercase tracking-wider font-semibold">
            Louvain Pass 2
          </span>
        </div>
        <span className="font-mono text-xs text-white mt-0.5 font-bold">
          IDF Multigraph: 39.2k Edges
        </span>
        <span className="font-mono text-xs text-neutral-400 mt-0.5">
          Precision: 93.9% | Recall: 62.0%
        </span>
      </div>
    </div>
  )
}

export function AgeWellTelemetryVisual() {
  return (
    <div className="relative w-full h-24 my-3.5 rounded-xl bg-[#07090e]/80 border border-white/[0.07] overflow-hidden flex items-center justify-between px-4 py-2 select-none group/telemetry">
      {/* Background oscilloscope grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 245, 155, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 245, 155, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '16px 16px'
        }}
      />

      {/* Animated Oscilloscope Waveform SVG */}
      <div className="relative w-48 h-full shrink-0 flex items-center">
        <svg viewBox="0 0 180 60" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0, 245, 155, 0.1)" />
              <stop offset="60%" stopColor="#00f59b" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>

          {/* Baseline reference */}
          <line x1="0" y1="30" x2="180" y2="30" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" strokeDasharray="2 2" />

          {/* ECG Pulse Waveform with Kalman smoothing */}
          <path
            d="M 0 30 L 35 30 L 45 28 L 50 35 L 55 12 L 62 48 L 70 24 L 76 32 L 82 30 L 115 30 L 122 28 L 126 35 L 132 10 L 138 50 L 145 24 L 152 32 L 180 30"
            fill="none"
            stroke="url(#ecgGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Pulse marker point */}
          <circle cx="132" cy="10" r="4" fill="#00f59b" className="animate-pulse" />
          <circle cx="132" cy="10" r="8" fill="rgba(0, 245, 155, 0.2)" className="animate-ping" />
        </svg>
      </div>

      {/* Telemetry Status Readout */}
      <div className="flex flex-col justify-center items-end text-right z-10 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="font-mono text-xs text-amber-300 uppercase tracking-wider font-semibold">
            Govt. Patent Pending
          </span>
        </div>
        <span className="font-mono text-xs text-white mt-0.5 font-bold">
          ESP32 MQTT Kalman Stream
        </span>
        <span className="font-mono text-xs text-[#00f59b] mt-0.5">
          Noise Cut -40% • False Alarm &lt;2%
        </span>
      </div>
    </div>
  )
}

export function ScoreSightTacticalVisual() {
  return (
    <div className="relative w-full h-24 my-3.5 rounded-xl bg-[#07090e]/80 border border-white/[0.07] overflow-hidden flex items-center justify-between px-4 py-2 select-none group/telemetry">
      {/* Tactical pitch markings */}
      <div className="relative w-44 h-full shrink-0 flex items-center">
        <svg viewBox="0 0 160 70" className="w-full h-full">
          {/* Pitch outline */}
          <rect x="5" y="5" width="150" height="60" rx="4" fill="rgba(255, 255, 255, 0.02)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" />
          <line x1="80" y1="5" x2="80" y2="65" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
          <circle cx="80" cy="35" r="14" fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
          
          {/* Goal boxes */}
          <rect x="5" y="18" width="18" height="34" fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
          <rect x="137" y="18" width="18" height="34" fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />

          {/* Probability Attack Vectors */}
          <path d="M 40 45 Q 85 15 135 28" fill="none" stroke="#00f59b" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="135" cy="28" r="4" fill="#00f59b" />
          <path d="M 30 25 Q 90 55 140 40" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="140" cy="40" r="3" fill="#38bdf8" />
        </svg>
      </div>

      {/* Regression & Model Output */}
      <div className="flex flex-col justify-center items-end text-right z-10 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f59b]" />
          <span className="font-mono text-xs text-[#00f59b] uppercase tracking-wider font-semibold">
            LightGBM + XGBoost
          </span>
        </div>
        <span className="font-mono text-xs text-white mt-0.5 font-bold">
          R² Score: 0.977 // Acc: 97.2%
        </span>
        <span className="font-mono text-xs text-neutral-400 mt-0.5">
          54 Leakage-Safe Features
        </span>
      </div>
    </div>
  )
}

export function TenderExtractPipelineVisual() {
  return (
    <div className="relative w-full h-24 my-3.5 rounded-xl bg-[#07090e]/80 border border-white/[0.07] overflow-hidden flex items-center justify-between px-3.5 py-2 select-none group/telemetry">
      {/* 4-Stage Pipeline Flow */}
      <div className="w-full flex items-center justify-between gap-1 text-center">
        {/* Stage 1: Ingest */}
        <div className="flex-1 px-1 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
          <span className="font-mono text-xs text-neutral-400 block uppercase">Ingest</span>
          <span className="font-mono text-xs text-white font-bold block mt-0.5">PDF / OCR</span>
          <span className="font-mono text-xs text-[#00f59b] block">95% Acc</span>
        </div>

        {/* Connector */}
        <span className="text-neutral-500 font-mono text-xs">→</span>

        {/* Stage 2: Hybrid Retrieval */}
        <div className="flex-1 px-1 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
          <span className="font-mono text-xs text-neutral-400 block uppercase">Index</span>
          <span className="font-mono text-xs text-white font-bold block mt-0.5">BM25+FAISS</span>
          <span className="font-mono text-xs text-sky-400 block">Hybrid</span>
        </div>

        {/* Connector */}
        <span className="text-neutral-500 font-mono text-xs">→</span>

        {/* Stage 3: Inference */}
        <div className="flex-1 px-1 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
          <span className="font-mono text-xs text-neutral-400 block uppercase">Engine</span>
          <span className="font-mono text-xs text-white font-bold block mt-0.5">LLaMA GGUF</span>
          <span className="font-mono text-xs text-amber-300 block">Zero GPU</span>
        </div>

        {/* Connector */}
        <span className="text-neutral-500 font-mono text-xs">→</span>

        {/* Stage 4: Eval */}
        <div className="flex-1 px-1 py-1.5 rounded-lg bg-emerald-500/[0.08] border border-emerald-500/25">
          <span className="font-mono text-xs text-emerald-300 block uppercase">Audit</span>
          <span className="font-mono text-xs text-[#00f59b] font-bold block mt-0.5">RAGAS</span>
          <span className="font-mono text-xs text-neutral-300 block">&lt;3m Triage</span>
        </div>
      </div>
    </div>
  )
}

export function LExecLOBVisual() {
  return (
    <div className="relative w-full h-24 my-3.5 rounded-xl bg-[#07090e]/80 border border-white/[0.07] overflow-hidden flex items-center justify-between px-4 py-2 select-none group/telemetry">
      {/* Bid-Ask Depth Bars SVG */}
      <div className="relative w-44 h-full shrink-0 flex items-center">
        <svg viewBox="0 0 160 60" className="w-full h-full">
          {/* Spread Mid-line */}
          <line x1="80" y1="0" x2="80" y2="60" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" strokeDasharray="2 2" />
          
          {/* Bids (Green bars extending left) */}
          <rect x="50" y="8" width="28" height="7" rx="1.5" fill="rgba(0, 245, 155, 0.5)" />
          <rect x="35" y="19" width="43" height="7" rx="1.5" fill="rgba(0, 245, 155, 0.65)" />
          <rect x="20" y="30" width="58" height="7" rx="1.5" fill="#00f59b" />
          <rect x="42" y="41" width="36" height="7" rx="1.5" fill="rgba(0, 245, 155, 0.5)" />

          {/* Asks (Red/Amber bars extending right) */}
          <rect x="82" y="8" width="32" height="7" rx="1.5" fill="rgba(244, 63, 94, 0.5)" />
          <rect x="82" y="19" width="48" height="7" rx="1.5" fill="rgba(244, 63, 94, 0.65)" />
          <rect x="82" y="30" width="62" height="7" rx="1.5" fill="#f43f5e" />
          <rect x="82" y="41" width="38" height="7" rx="1.5" fill="rgba(244, 63, 94, 0.5)" />
        </svg>
      </div>

      {/* LOB Metric Readout */}
      <div className="flex flex-col justify-center items-end text-right z-10 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
          <span className="font-mono text-xs text-violet-300 uppercase tracking-wider font-semibold">
            Execution-Aware Loss
          </span>
        </div>
        <span className="font-mono text-xs text-white mt-0.5 font-bold">
          Sharpe: 1.87 vs 1.24 Base
        </span>
        <span className="font-mono text-xs text-[#00f59b] mt-0.5">
          +1.8% PnL (p &lt; 0.001)
        </span>
      </div>
    </div>
  )
}
