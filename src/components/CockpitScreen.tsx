import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { WAYPOINTS, type Waypoint } from "../data/waypoints"
import MemoryModal from "./MemoryModal"
import PilotsJournal from "./PilotsJournal"
import heartVideo from "@/imports/heart_melting.mp4"

// Instrument readout data — easy to customise
const INSTRUMENTS = [
  { label: "ALT", value: "35,000 FT" },
  { label: "SPD", value: "480 KTS" },
  { label: "HDG", value: "082°" },
  { label: "OAT", value: "-57°C" },
]

interface Props {
  onBack: () => void
}

export default function CockpitScreen({ onBack }: Props) {
  const [activeWaypoint, setActiveWaypoint] = useState<Waypoint | null>(null)

  return (
    <motion.div
      className="absolute inset-0 flex flex-col overflow-y-auto modal-scroll"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
    >
      {/* Top ambient glow */}
      <div
        className="absolute top-0 left-0 right-0 pointer-events-none"
        style={{
          height: "40%",
          background:
            "radial-gradient(ellipse 70% 60% at 50% -10%, rgba(57,255,20,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 z-50 flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono tracking-widest uppercase transition-all"
        style={{
          background: "rgba(3,7,18,0.7)",
          border: "1px solid rgba(57,255,20,0.35)",
          color: "#39FF14",
          backdropFilter: "blur(8px)",
        }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLButtonElement).style.background =
            "rgba(57,255,20,0.12)"
          ;(e.currentTarget as HTMLButtonElement).style.borderColor = "#39FF14"
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLButtonElement).style.background =
            "rgba(3,7,18,0.7)"
          ;(e.currentTarget as HTMLButtonElement).style.borderColor =
            "rgba(57,255,20,0.35)"
        }}
      >
        ← TARMAC
      </button>

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between px-5 pt-5 pb-3 shrink-0">
        <div>
          <div
            className="font-code text-[10px] tracking-[0.4em] uppercase"
            style={{ color: "rgba(57,255,20,0.45)" }}
          >
            FNS • FLIGHT NAVIGATION SYSTEM
          </div>
          <h1
            className="font-display text-base md:text-lg mt-0.5"
            style={{
              color: "#39FF14",
              textShadow: "0 0 20px rgba(57,255,20,0.55)",
            }}
          >
            Captain Sasmi's Route
          </h1>
        </div>
        <div className="text-right">
          <div
            className="font-code text-[9px] tracking-[0.3em] uppercase"
            style={{ color: "rgba(57,255,20,0.4)" }}
          >
            STATUS
          </div>
          <div
            className="font-code text-xs flex items-center gap-1.5 mt-0.5"
            style={{ color: "#39FF14" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{
                background: "#39FF14",
                boxShadow: "0 0 6px #39FF14, 0 0 12px rgba(57,255,20,0.5)",
              }}
            />
            AIRBORNE
          </div>
        </div>
      </div>

      {/* Instrument strip */}
      <div className="relative z-10 flex justify-center gap-3 px-5 pb-3 shrink-0">
        {INSTRUMENTS.map(({ label, value }) => (
          <div
            key={label}
            className="flex-1 max-w-[80px] rounded-lg py-2 px-2 text-center"
            style={{
              background: "rgba(57,255,20,0.03)",
              border: "1px solid rgba(57,255,20,0.15)",
            }}
          >
            <div
              className="font-code text-[8px] tracking-widest uppercase"
              style={{ color: "rgba(57,255,20,0.45)" }}
            >
              {label}
            </div>
            <div
              className="font-code text-[11px] mt-0.5"
              style={{ color: "rgba(57,255,20,0.85)" }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Radar */}
      <div className="relative z-10 flex items-center justify-center px-4 py-6 shrink-0">
        <RadarGrid onWaypointClick={setActiveWaypoint} />
      </div>

      {/* Footer hint */}
      <div className="relative z-10 pb-6 text-center shrink-0">
        <p
          className="font-code text-xs font-bold tracking-[0.3em] uppercase"
          style={{
            color: "#FF1A1A", // Matches your new red waypoints
            textShadow: "0 0 10px rgba(255,26,26,0.6)",
          }}
        >
          TOUCH A WAYPOINT TO UNLOCK OUR MEMORIES
        </p>
      </div>

      {/* Below the radar: the logbook and the seat-back screen */}
      <div className="relative z-10 px-4 pb-10 space-y-4 shrink-0 mx-auto w-full max-w-lg">
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(57,255,20,0.2), transparent)",
          }}
        />
        <PilotsJournal />
        <FeelingsVideo />
      </div>

      {/* Memory modal */}
      <MemoryModal
        waypoint={activeWaypoint}
        onClose={() => setActiveWaypoint(null)}
      />
    </motion.div>
  )
}

function FeelingsVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [fullscreen, setFullscreen] = useState(false)

  const openFullscreen = () => {
    const el = videoRef.current
    if (!el) return
    if (el.requestFullscreen) el.requestFullscreen()
    else setFullscreen(true)
  }

  return (
    <div
      className="glass-panel rounded-2xl p-5 space-y-3.5"
      style={
        fullscreen
          ? {
              position: "fixed",
              inset: 0,
              zIndex: 200,
              borderRadius: 0,
              padding: 0,
            }
          : {}
      }
    >
      {!fullscreen && (
        <div>
          <div
            className="font-code text-[9px] tracking-[0.35em] uppercase"
            style={{ color: "rgba(57,255,20,0.45)" }}
          >
            IN-FLIGHT ENTERTAINMENT
          </div>
          <h2
            className="font-display text-sm mt-0.5"
            style={{
              color: "#39FF14",
              textShadow: "0 0 12px rgba(57,255,20,0.4)",
            }}
          >
            How You Made Me Feel All These Years
          </h2>
        </div>
      )}

      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          aspectRatio: fullscreen ? undefined : "16 / 9",
          height: fullscreen ? "100%" : undefined,
          background: "#000",
          border: fullscreen ? "none" : "1px solid rgba(57,255,20,0.22)",
          boxShadow: fullscreen
            ? "none"
            : "inset 0 0 40px rgba(57,255,20,0.05)",
        }}
      >
        <video
          ref={videoRef}
          src={heartVideo}
          controls
          playsInline
          onClick={openFullscreen}
          className="w-full h-full object-contain cursor-pointer"
          style={{ background: "#000" }}
        />
        {/* Bezel glare */}
        {!fullscreen && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.04) 0%, transparent 40%)",
            }}
          />
        )}
        {fullscreen && (
          <button
            onClick={() => setFullscreen(false)}
            className="absolute top-4 right-4 z-10 font-code text-[10px] tracking-widest uppercase px-3 py-1.5 rounded-md"
            style={{
              background: "rgba(3,7,18,0.8)",
              border: "1px solid rgba(57,255,20,0.4)",
              color: "#39FF14",
            }}
          >
            ✕ CLOSE
          </button>
        )}
      </div>

      {!fullscreen && (
        <p
          className="font-code text-[8px] tracking-[0.25em] uppercase text-center"
          style={{ color: "rgba(57,255,20,0.3)" }}
        >
          CHANNEL 08 · TAP TO FULLSCREEN
        </p>
      )}
    </div>
  )
}

function RadarGrid({
  onWaypointClick,
}: {
  onWaypointClick: (wp: Waypoint) => void
}) {
  const size = "min(340px, 82vw)"

  return (
    <div
      className="relative rounded-full"
      style={{
        width: size,
        height: size,
        boxShadow:
          "0 0 0 1px rgba(57,255,20,0.25), 0 0 40px rgba(57,255,20,0.08), inset 0 0 40px rgba(57,255,20,0.04)",
      }}
    >
      {/* SVG grid */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        style={{ borderRadius: "50%" }}
      >
        {/* Outer clip */}
        <defs>
          <clipPath id="radarClip">
            <circle cx="200" cy="200" r="196" />
          </clipPath>
          <filter id="dotGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g clipPath="url(#radarClip)">
          {/* Background fill */}
          <circle cx="200" cy="200" r="196" fill="rgba(4, 10, 4, 0.95)" />

          {/* Range rings */}
          {[49, 98, 147, 196].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="200"
              r={r}
              fill="none"
              stroke={`rgba(57,255,20,${i === 3 ? 0.3 : 0.12})`}
              strokeWidth={i === 3 ? 1.2 : 0.7}
            />
          ))}

          {/* Main cross-hairs */}
          <line
            x1="4"
            y1="200"
            x2="396"
            y2="200"
            stroke="rgba(57,255,20,0.14)"
            strokeWidth="0.6"
          />
          <line
            x1="200"
            y1="4"
            x2="200"
            y2="396"
            stroke="rgba(57,255,20,0.14)"
            strokeWidth="0.6"
          />

          {/* Diagonal lines */}
          <line
            x1="62"
            y1="62"
            x2="338"
            y2="338"
            stroke="rgba(57,255,20,0.06)"
            strokeWidth="0.5"
          />
          <line
            x1="338"
            y1="62"
            x2="62"
            y2="338"
            stroke="rgba(57,255,20,0.06)"
            strokeWidth="0.5"
          />

          {/* Tick marks on outer ring */}
          {Array.from({ length: 36 }, (_, i) => {
            const angle = (i * 10 * Math.PI) / 180
            const isMajor = i % 9 === 0
            const r1 = 190
            const r2 = isMajor ? 174 : 183
            return (
              <line
                key={i}
                x1={200 + r1 * Math.sin(angle)}
                y1={200 - r1 * Math.cos(angle)}
                x2={200 + r2 * Math.sin(angle)}
                y2={200 - r2 * Math.cos(angle)}
                stroke={`rgba(57,255,20,${isMajor ? 0.5 : 0.25})`}
                strokeWidth={isMajor ? 1.2 : 0.7}
              />
            )
          })}

          {/* Compass labels */}
          {[
            { label: "N", x: 200, y: 24 },
            { label: "E", x: 376, y: 203 },
            { label: "S", x: 200, y: 382 },
            { label: "W", x: 24, y: 203 },
          ].map(({ label, x, y }) => (
            <text
              key={label}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="rgba(57,255,20,0.5)"
              fontSize="11"
              fontFamily="'JetBrains Mono', monospace"
              fontWeight="500"
            >
              {label}
            </text>
          ))}

          {/* Center cross */}
          <circle
            cx="200"
            cy="200"
            r="8"
            fill="none"
            stroke="rgba(57,255,20,0.35)"
            strokeWidth="0.8"
          />
          <circle
            cx="200"
            cy="200"
            r="3"
            fill="#39FF14"
            filter="url(#dotGlow)"
          />
        </g>
      </svg>

      {/* Radar sweep — rotates continuously */}
      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, transparent 290deg, rgba(57,255,20,0.08) 330deg, rgba(57,255,20,0.45) 355deg, transparent 360deg)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Waypoints */}
      {WAYPOINTS.map((wp) => (
        <WaypointDot
          key={wp.id}
          waypoint={wp}
          onClick={() => onWaypointClick(wp)}
        />
      ))}
    </div>
  )
}

function WaypointDot({
  waypoint,
  onClick,
}: {
  waypoint: Waypoint
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      aria-label={`Open memory: ${waypoint.title}`}
      style={{
        position: "absolute",
        left: `${waypoint.cx}%`,
        top: `${waypoint.cy}%`,
        transform: "translate(-50%, -50%)",
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: 0,
        zIndex: 10,
      }}
    >
      {/* Expanding echo ring */}
      <motion.div
        style={{
          position: "absolute",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          border: "1px solid rgba(255,26,26,0.7)",
        }}
        animate={{ scale: [1, 2.8, 4], opacity: [0.7, 0.25, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
      />

      {/* Static ring */}
      <div
        style={{
          position: "absolute",
          width: "14px",
          height: "14px",
          borderRadius: "50%",
          border: "1px solid rgba(255,26,26,0.4)",
          background: "rgba(255,26,26,0.05)",
        }}
      />

      {/* Core dot */}
      <div
        style={{
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: "#FF1A1A",
          boxShadow:
            "0 0 6px #FF1A1A, 0 0 14px rgba(255,26,26,0.7), 0 0 24px rgba(255,26,26,0.3)",
          position: "relative",
          zIndex: 1,
        }}
      />

      {/* Label tag */}
      <div
        style={{
          position: "absolute",
          left: "calc(100% + 6px)",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "9px",
          color: "rgba(255,26,26,0.65)",
          whiteSpace: "nowrap",
          textShadow: "0 0 6px rgba(255,26,26,0.3)",
          pointerEvents: "none",
        }}
      >
        {waypoint.label}
      </div>
    </button>
  )
}
