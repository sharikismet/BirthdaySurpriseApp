import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const FULL_TEXT =
  "Hi future Captain Sasmi, this is my surprise for your special day. Get on the plane."

interface Props {
  onNext: () => void
}

export default function TarmacScreen({ onNext }: Props) {
  const [displayText, setDisplayText] = useState("")
  const [doneTyping, setDoneTyping] = useState(false)
  const [planeVisible, setPlaneVisible] = useState(false)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      i++
      setDisplayText(FULL_TEXT.slice(0, i))
      if (i >= FULL_TEXT.length) {
        clearInterval(timer)
        setDoneTyping(true)
      }
    }, 48)
    return () => clearInterval(timer)
  }, [])

  const handleBoard = () => {
    setPlaneVisible(true)
  }

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
      transition={{ duration: 0.8 }}
    >
      {/* Ambient radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 80%, rgba(57,255,20,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Runway perspective lines */}
      <div
        className="absolute bottom-0 left-1/2 pointer-events-none"
        style={{ transform: "translateX(-50%)" }}
      >
        <svg width="600" height="300" viewBox="0 0 600 300" className="opacity-20">
          <line x1="300" y1="0" x2="0" y2="300" stroke="#39FF14" strokeWidth="0.8" />
          <line x1="300" y1="0" x2="600" y2="300" stroke="#39FF14" strokeWidth="0.8" />
          <line x1="300" y1="0" x2="60" y2="300" stroke="#39FF14" strokeWidth="0.4" />
          <line x1="300" y1="0" x2="540" y2="300" stroke="#39FF14" strokeWidth="0.4" />
          {/* Runway center dashes */}
          {[60, 100, 140, 180, 220, 260].map((y) => (
            <line
              key={y}
              x1={300}
              y1={y}
              x2={300}
              y2={y + 28}
              stroke="#39FF14"
              strokeWidth="2"
              opacity={0.5 - y * 0.001}
            />
          ))}
        </svg>
      </div>

      {/* Runway edge lights — left */}
      <div className="absolute bottom-0 left-[28%] flex flex-col-reverse gap-10 pb-6 pointer-events-none">
        {[0.9, 0.7, 0.5, 0.35, 0.2].map((op, i) => (
          <div
            key={i}
            className="w-1.5 h-4 rounded-full"
            style={{
              background: "#39FF14",
              opacity: op,
              boxShadow: "0 0 6px #39FF14, 0 0 12px rgba(57,255,20,0.5)",
            }}
          />
        ))}
      </div>
      {/* Runway edge lights — right */}
      <div className="absolute bottom-0 right-[28%] flex flex-col-reverse gap-10 pb-6 pointer-events-none">
        {[0.9, 0.7, 0.5, 0.35, 0.2].map((op, i) => (
          <div
            key={i}
            className="w-1.5 h-4 rounded-full"
            style={{
              background: "#39FF14",
              opacity: op,
              boxShadow: "0 0 6px #39FF14, 0 0 12px rgba(57,255,20,0.5)",
            }}
          />
        ))}
      </div>

      {/* Flight date stamp */}
      <div className="absolute top-6 left-0 right-0 flex justify-center pointer-events-none">
        <div
          className="font-code text-[10px] tracking-[0.35em] uppercase px-4 py-1.5 rounded-sm"
          style={{
            color: "rgba(57,255,20,0.45)",
            border: "1px solid rgba(57,255,20,0.12)",
            background: "rgba(57,255,20,0.03)",
          }}
        >
          FLIGHT DATE:{" "}
          {new Date()
            .toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })
            .toUpperCase()}
        </div>
      </div>

      {/* Main message */}
      <div className="relative z-10 max-w-md px-8 text-center space-y-10">
        <div className="space-y-4">
          <div
            className="font-code text-[10px] tracking-[0.4em] uppercase mb-2"
            style={{ color: "rgba(57,255,20,0.4)" }}
          >
            TRANSMISSION INCOMING
          </div>
          <p
            className="font-display text-base md:text-lg leading-relaxed tracking-wide"
            style={{
              color: "#dffedd",
              textShadow: "0 0 40px rgba(57,255,20,0.08)",
              minHeight: "6.5rem",
            }}
          >
            <span className={doneTyping ? "" : "cursor-blink"}>{displayText}</span>
          </p>
        </div>

        <AnimatePresence>
          {doneTyping && !planeVisible && (
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              onClick={handleBoard}
              className="font-display text-xs tracking-[0.3em] uppercase px-10 py-4 rounded-sm relative overflow-hidden"
              style={{
                color: "#39FF14",
                border: "1.5px solid #39FF14",
                textShadow: "0 0 8px #39FF14",
                boxShadow:
                  "0 0 20px rgba(57,255,20,0.25), inset 0 0 20px rgba(57,255,20,0.04)",
                background: "transparent",
              }}
              whileHover={{
                boxShadow:
                  "0 0 30px rgba(57,255,20,0.45), inset 0 0 24px rgba(57,255,20,0.08)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              ✈&nbsp; BOARD FLIGHT
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Plane fly-in */}
      <AnimatePresence>
        {planeVisible && (
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{
              color: "#39FF14",
              filter:
                "drop-shadow(0 0 12px #39FF14) drop-shadow(0 0 30px rgba(57,255,20,0.6))",
            }}
            initial={{ y: -220, opacity: 0, scale: 0.8 }}
            animate={{ y: "30vh", opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => {
              setTimeout(onNext, 400)
            }}
          >
            <PlaneTopDown />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function PlaneTopDown() {
  return (
    <svg
      width="76"
      height="100"
      viewBox="0 0 76 100"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fuselage */}
      <ellipse cx="38" cy="50" rx="5.5" ry="40" />
      {/* Wings */}
      <path d="M38 40 C28 43 10 54 2 60 L13 60 C20 54 30 48 38 46 C46 48 56 54 63 60 L74 60 C66 54 48 43 38 40Z" />
      {/* Horizontal stabilizer */}
      <path d="M38 80 C32 82 24 86 19 88 L26 88 C30 86 34 84 38 82 C42 84 46 86 50 88 L57 88 C52 86 44 82 38 80Z" />
      {/* Nose */}
      <ellipse cx="38" cy="12" rx="4" ry="7" opacity="0.65" />
      {/* Engine pods */}
      <ellipse cx="17" cy="58" rx="3.5" ry="9" opacity="0.75" />
      <ellipse cx="59" cy="58" rx="3.5" ry="9" opacity="0.75" />
      {/* Engine glow rings */}
      <ellipse cx="17" cy="66" rx="3.5" ry="2" opacity="0.5" />
      <ellipse cx="59" cy="66" rx="3.5" ry="2" opacity="0.5" />
    </svg>
  )
}
