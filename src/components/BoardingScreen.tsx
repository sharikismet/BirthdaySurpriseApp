import { useState, useRef } from "react"
import { motion, useAnimation, AnimatePresence } from "framer-motion"

const PASSWORD = "0807"

// Edit CREW_IMAGE_SRC to replace with a real photo of Bang Chan.
const CREW_IMAGE_SRC =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&h=240&fit=crop&auto=format&face"
const CREW_NAME = "Bang Chan"

interface Props {
  onNext: () => void
}

export default function BoardingScreen({ onNext }: Props) {
  const [digits, setDigits] = useState(["", "", "", ""])
  const [error, setError] = useState(false)
  const [doorsOpening, setDoorsOpening] = useState(false)
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ]
  const shakeControls = useAnimation()

  const code = digits.join("")

  const handleDigit = (index: number, raw: string) => {
    const digit = raw.slice(-1)
    if (digit && !/^\d$/.test(digit)) return
    const next = [...digits]
    next[index] = digit
    setDigits(next)
    setError(false)
    if (digit && index < 3) inputRefs[index + 1].current?.focus()
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      const next = [...digits]
      next[index - 1] = ""
      setDigits(next)
      inputRefs[index - 1].current?.focus()
    }
  }

  const handleUnlock = async () => {
    if (code === PASSWORD) {
      setDoorsOpening(true)
    } else {
      setError(true)
      await shakeControls.start({
        x: [0, -14, 14, -10, 10, -6, 6, -3, 3, 0],
        transition: { duration: 0.55, ease: "easeOut" },
      })
      setDigits(["", "", "", ""])
      setTimeout(() => inputRefs[0].current?.focus(), 50)
    }
  }

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {/* Overhead cabin lighting strip */}
      <div
        className="absolute top-0 left-1/2 pointer-events-none"
        style={{
          transform: "translateX(-50%)",
          width: "60%",
          height: "3px",
          background:
            "linear-gradient(to right, transparent, rgba(57,255,20,0.5) 30%, rgba(57,255,20,0.5) 70%, transparent)",
          boxShadow: "0 0 30px rgba(57,255,20,0.4), 0 0 80px rgba(57,255,20,0.15)",
        }}
      />

      {/* Porthole windows - decorative */}
      {[-1, 1].map((side) => (
        <div
          key={side}
          className="absolute top-1/4 pointer-events-none"
          style={{
            [side === -1 ? "left" : "right"]: "5%",
            width: "48px",
            height: "56px",
            borderRadius: "50%",
            border: "2px solid rgba(57,255,20,0.15)",
            background: "rgba(57,255,20,0.02)",
            boxShadow: "inset 0 0 16px rgba(57,255,20,0.06)",
          }}
        />
      ))}

      {/* Screen label */}
      <div
        className="absolute top-8 left-0 right-0 text-center font-code text-[10px] tracking-[0.4em] uppercase pointer-events-none"
        style={{ color: "rgba(57,255,20,0.3)" }}
      >
        BOARDING GATE • FLIGHT DECK
      </div>

      {/* Main card */}
      <div className="glass-panel rounded-2xl p-6 w-full max-w-sm space-y-7">
        {/* Crew section */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <div
              className="w-20 h-20 rounded-full overflow-hidden"
              style={{
                border: "2px solid rgba(57,255,20,0.45)",
                boxShadow:
                  "0 0 0 4px rgba(57,255,20,0.07), 0 0 24px rgba(57,255,20,0.25)",
              }}
            >
              <img
                src={CREW_IMAGE_SRC}
                alt={`Cabin crew — ${CREW_NAME}`}
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.88) saturate(0.85)" }}
              />
            </div>
            {/* Online indicator */}
            <div
              className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full"
              style={{
                background: "#39FF14",
                boxShadow: "0 0 6px #39FF14, 0 0 12px rgba(57,255,20,0.6)",
                border: "2px solid #030712",
              }}
            />
          </div>
          <div className="text-center">
            <div
              className="font-code text-[9px] tracking-[0.4em] uppercase"
              style={{ color: "rgba(57,255,20,0.45)" }}
            >
              CABIN CREW
            </div>
            <div
              className="font-display text-sm mt-0.5"
              style={{ color: "#39FF14", textShadow: "0 0 10px rgba(57,255,20,0.4)" }}
            >
              {CREW_NAME}
            </div>
          </div>
        </div>

        {/* Chat bubble */}
        <div className="relative">
          {/* Pointer triangle */}
          <div
            className="absolute -top-2 left-8 w-4 h-4 rotate-45"
            style={{
              background: "rgba(57,255,20,0.06)",
              borderTop: "1px solid rgba(57,255,20,0.2)",
              borderLeft: "1px solid rgba(57,255,20,0.2)",
            }}
          />
          <div
            className="rounded-2xl rounded-tl-sm px-4 py-3.5"
            style={{
              background: "rgba(57,255,20,0.05)",
              border: "1px solid rgba(57,255,20,0.18)",
            }}
          >
            <p className="text-sm leading-relaxed" style={{ color: "#cff8cf" }}>
              Welcome aboard,{" "}
              <span
                className="font-semibold"
                style={{ color: "#39FF14", textShadow: "0 0 8px rgba(57,255,20,0.4)" }}
              >
                Captain Sasmi
              </span>
              . Ticket password, please?
            </p>
          </div>
        </div>

        {/* Passcode */}
        <motion.div animate={shakeControls} className="space-y-4">
          <div className="flex gap-3 justify-center">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={inputRefs[i]}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => handleDigit(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-14 h-16 text-center text-2xl font-display outline-none rounded-xl"
                style={{
                  background: error ? "rgba(255,59,59,0.06)" : "rgba(57,255,20,0.04)",
                  border: `1.5px solid ${
                    error
                      ? "rgba(255,80,80,0.55)"
                      : d
                        ? "rgba(57,255,20,0.75)"
                        : "rgba(57,255,20,0.22)"
                  }`,
                  color: error ? "#ff6b6b" : "#39FF14",
                  textShadow: !error && d ? "0 0 10px rgba(57,255,20,0.6)" : "none",
                  boxShadow:
                    !error && d
                      ? "0 0 12px rgba(57,255,20,0.2), inset 0 0 8px rgba(57,255,20,0.05)"
                      : error
                        ? "0 0 10px rgba(255,59,59,0.15)"
                        : "none",
                  caretColor: "#39FF14",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}
              />
            ))}
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center font-code text-[10px] tracking-[0.3em] uppercase"
                style={{ color: "#ff6b6b" }}
              >
                ACCESS DENIED — INVALID CODE
              </motion.p>
            )}
          </AnimatePresence>

          <button
            onClick={handleUnlock}
            disabled={code.length < 4 || doorsOpening}
            className="w-full py-4 font-display text-xs tracking-[0.3em] uppercase rounded-xl transition-all"
            style={{
              background: "transparent",
              border: `1.5px solid ${code.length < 4 ? "rgba(57,255,20,0.2)" : "#39FF14"}`,
              color: code.length < 4 ? "rgba(57,255,20,0.3)" : "#39FF14",
              textShadow:
                code.length >= 4 ? "0 0 8px rgba(57,255,20,0.5)" : "none",
              boxShadow:
                code.length >= 4
                  ? "0 0 16px rgba(57,255,20,0.18), inset 0 0 16px rgba(57,255,20,0.04)"
                  : "none",
              cursor: code.length < 4 ? "not-allowed" : "pointer",
            }}
          >
            UNLOCK
          </button>
        </motion.div>
      </div>

      {/* Sliding aircraft doors */}
      {doorsOpening && (
        <>
          <motion.div
            className="absolute top-0 left-0 h-full z-50"
            style={{
              width: "50.5%",
              background: "linear-gradient(to right, #020409 85%, #061006 100%)",
              borderRight: "1.5px solid rgba(57,255,20,0.6)",
              boxShadow: "4px 0 30px rgba(57,255,20,0.15)",
            }}
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1], delay: 0.15 }}
            onAnimationComplete={onNext}
          >
            {/* Door detail */}
            <div
              className="absolute top-8 left-6 right-6 bottom-8"
              style={{ border: "1px solid rgba(57,255,20,0.08)", borderRadius: "4px" }}
            />
            <div className="h-full flex items-center justify-end pr-8 opacity-20">
              <div
                className="w-0.5 h-32 rounded-full"
                style={{ background: "rgba(57,255,20,0.5)" }}
              />
            </div>
          </motion.div>

          <motion.div
            className="absolute top-0 right-0 h-full z-50"
            style={{
              width: "50.5%",
              background: "linear-gradient(to left, #020409 85%, #061006 100%)",
              borderLeft: "1.5px solid rgba(57,255,20,0.6)",
              boxShadow: "-4px 0 30px rgba(57,255,20,0.15)",
            }}
            initial={{ x: 0 }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1], delay: 0.15 }}
          >
            <div
              className="absolute top-8 left-6 right-6 bottom-8"
              style={{ border: "1px solid rgba(57,255,20,0.08)", borderRadius: "4px" }}
            />
            <div className="h-full flex items-center justify-start pl-8 opacity-20">
              <div
                className="w-0.5 h-32 rounded-full"
                style={{ background: "rgba(57,255,20,0.5)" }}
              />
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  )
}
