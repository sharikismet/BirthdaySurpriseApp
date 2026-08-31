import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import AmbientTraffic from "./AmbientTraffic"
import crewPoster from "@/imports/skz.jpg"

const FULL_TEXT =
  "Hi future Captain Sasmi, this is my surprise for your special day. Get on the plane."

interface Props {
  onNext: () => void
}

export default function TarmacScreen({ onNext }: Props) {
  const [displayText, setDisplayText] = useState("")
  const [doneTyping, setDoneTyping] = useState(false)
  const [departing, setDeparting] = useState(false)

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
    setDeparting(true)
    setTimeout(onNext, 650)
  }

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
      transition={{ duration: 0.8 }}
    >
      {/* Crew poster — duotoned into the tarmac night, fades out at the edges */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      >
        <img
          src={crewPoster}
          alt="Flight crew"
          className="w-full h-full object-cover"
          style={{
            opacity: 0.24,
            filter: "grayscale(1) contrast(1.25) brightness(0.6)",
            maskImage:
              "radial-gradient(ellipse 78% 62% at 50% 42%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 55%, transparent 82%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 62% at 50% 42%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 55%, transparent 82%)",
          }}
        />
        {/* Neon wash so the photo reads as part of the HUD */}
        <div
          className="absolute inset-0 mix-blend-color"
          style={{ background: "rgba(57,255,20,0.5)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(3,7,18,0.55) 0%, rgba(3,7,18,0.15) 35%, rgba(3,7,18,0.8) 78%, #030712 100%)",
          }}
        />
      </motion.div>

      {/* Planes overhead + formula cars on the tarmac */}
      <AmbientTraffic />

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
        <svg
          width="600"
          height="300"
          viewBox="0 0 600 300"
          className="opacity-20"
        >
          <line
            x1="300"
            y1="0"
            x2="0"
            y2="300"
            stroke="#39FF14"
            strokeWidth="0.8"
          />
          <line
            x1="300"
            y1="0"
            x2="600"
            y2="300"
            stroke="#39FF14"
            strokeWidth="0.8"
          />
          <line
            x1="300"
            y1="0"
            x2="60"
            y2="300"
            stroke="#39FF14"
            strokeWidth="0.4"
          />
          <line
            x1="300"
            y1="0"
            x2="540"
            y2="300"
            stroke="#39FF14"
            strokeWidth="0.4"
          />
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
            <span className={doneTyping ? "" : "cursor-blink"}>
              {displayText}
            </span>
          </p>
        </div>

        <AnimatePresence>
          {doneTyping && !departing && (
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

      {/* Departure flash — hands off to the landing sequence */}
      <AnimatePresence>
        {departing && (
          <motion.div
            className="absolute inset-0 z-30 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              background:
                "radial-gradient(ellipse 50% 40% at 50% 55%, rgba(57,255,20,0.22) 0%, transparent 70%)",
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
