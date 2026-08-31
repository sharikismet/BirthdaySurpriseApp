import { motion } from "framer-motion"

/**
 * Ambient background layer: neon planes crossing the sky and
 * formula cars streaking across the tarmac. Purely decorative.
 */
export default function AmbientTraffic() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PLANES.map((p, i) => (
        <motion.div
          key={`plane-${i}`}
          className="absolute"
          style={{
            top: p.top,
            color: "#39FF14",
            opacity: p.opacity,
            filter: `drop-shadow(0 0 ${p.glow}px rgba(57,255,20,0.8))`,
            transform: p.flip ? "scaleX(-1)" : undefined,
          }}
          initial={{ x: p.flip ? "105vw" : "-20vw" }}
          animate={{ x: p.flip ? "-20vw" : "105vw" }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        >
          <PlaneSide width={p.size} />
        </motion.div>
      ))}

      {/* Tarmac lane for the formula cars */}
      <div
        className="absolute left-0 right-0"
        style={{
          bottom: "13%",
          height: "1px",
          background:
            "linear-gradient(to right, transparent, rgba(57,255,20,0.18) 20%, rgba(57,255,20,0.18) 80%, transparent)",
        }}
      />

      {CARS.map((c, i) => (
        <motion.div
          key={`car-${i}`}
          className="absolute"
          style={{
            bottom: c.bottom,
            color: c.color,
            opacity: c.opacity,
            filter: `drop-shadow(0 0 ${c.glow}px currentColor)`,
            transform: c.flip ? "scaleX(-1)" : undefined,
          }}
          initial={{ x: c.flip ? "110vw" : "-25vw" }}
          animate={{ x: c.flip ? "-25vw" : "110vw" }}
          transition={{
            duration: c.duration,
            repeat: Infinity,
            ease: "linear",
            delay: c.delay,
          }}
        >
          <FormulaCar width={c.size} />
        </motion.div>
      ))}
    </div>
  )
}

const PLANES = [
  {
    top: "12%",
    size: 92,
    duration: 22,
    delay: 0,
    opacity: 0.5,
    glow: 8,
    flip: false,
  },
  {
    top: "26%",
    size: 58,
    duration: 34,
    delay: 6,
    opacity: 0.3,
    glow: 5,
    flip: true,
  },
  {
    top: "6%",
    size: 40,
    duration: 44,
    delay: 14,
    opacity: 0.22,
    glow: 4,
    flip: false,
  },
]

const CARS = [
  {
    bottom: "13%",
    size: 78,
    duration: 4.6,
    delay: 1,
    opacity: 0.85,
    glow: 9,
    flip: false,
    color: "#39FF14",
  },
  {
    bottom: "13%",
    size: 78,
    duration: 5.4,
    delay: 3.2,
    opacity: 0.6,
    glow: 7,
    flip: false,
    color: "#8bff6b",
  },
  {
    bottom: "6%",
    size: 104,
    duration: 6.5,
    delay: 5.5,
    opacity: 0.45,
    glow: 10,
    flip: true,
    color: "#39FF14",
  },
]

function PlaneSide({ width }: { width: number }) {
  return (
    <svg
      width={width}
      height={width * 0.34}
      viewBox="0 0 200 68"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fuselage */}
      <path d="M12 36c0-5 6-9 16-10l108-6c14-1 30 2 44 7 6 2 6 7 0 9-14 5-30 8-44 7l-108-6c-10-1-16-5-16-9z" />
      {/* Main wing */}
      <path d="M92 34l-30 24h16l40-22z" opacity="0.85" />
      {/* Tail fin */}
      <path d="M26 34L14 4h10l24 30z" opacity="0.9" />
      {/* Tailplane */}
      <path d="M34 34L20 50h9l20-14z" opacity="0.7" />
      {/* Engine */}
      <ellipse cx="100" cy="42" rx="12" ry="5" opacity="0.7" />
      {/* Contrail */}
      <rect x="0" y="34" width="14" height="1.6" opacity="0.35" />
    </svg>
  )
}

function FormulaCar({ width }: { width: number }) {
  return (
    <svg
      width={width}
      height={width * 0.32}
      viewBox="0 0 200 64"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Rear wing */}
      <rect x="4" y="10" width="30" height="6" rx="2" />
      <rect x="16" y="14" width="5" height="20" opacity="0.8" />
      {/* Body / monocoque */}
      <path d="M22 40h150c8 0 12-4 20-5l6-1c-2-6-10-8-18-8h-40l-14-10h-24l-6 10H44c-12 0-20 5-22 14z" />
      {/* Halo + cockpit */}
      <path
        d="M100 20c10 0 18 5 20 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        opacity="0.9"
      />
      {/* Front wing */}
      <rect x="176" y="43" width="24" height="5" rx="2" />
      {/* Wheels */}
      <circle cx="52" cy="46" r="13" />
      <circle cx="52" cy="46" r="5" fill="#030712" />
      <circle cx="158" cy="46" r="12" />
      <circle cx="158" cy="46" r="4.5" fill="#030712" />
      {/* Speed streaks */}
      <rect x="-22" y="24" width="22" height="1.6" opacity="0.5" />
      <rect x="-34" y="34" width="30" height="1.6" opacity="0.35" />
      <rect x="-16" y="44" width="16" height="1.6" opacity="0.45" />
    </svg>
  )
}
