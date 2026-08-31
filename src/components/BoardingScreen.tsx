import { useState, useRef } from "react"
import confetti from "canvas-confetti"
import {
  motion,
  useAnimation,
  useScroll,
  useTransform,
  AnimatePresence,
  type MotionValue,
} from "framer-motion"
import { ChevronDown } from "lucide-react"

import frameSky from "@/imports/Screenshot_2026-08-07_150314.png"
import frameFinal from "@/imports/Screenshot_2026-08-07_150137.png"
import frameTouchdown from "@/imports/Screenshot_2026-08-07_150200.png"
import frameRollout from "@/imports/Screenshot_2026-08-07_150215.png"
import frameTaxi from "@/imports/Screenshot_2026-08-07_150237.png"
import frameGate from "@/imports/Screenshot_2026-08-07_150249.png"
import crewPhoto from "@/imports/Gemini_Generated_Image_v973tiv973tiv973.png"

const PASSWORD = "0808"
const CREW_NAME = "Bang Chan"

/** Scroll-driven landing sequence — one frame per phase of the approach. */
const FRAMES = [
  {
    src: frameSky,
    caption: "INBOUND · 8,000 FT",
    alt: "Aircraft inbound at dusk",
  },
  {
    src: frameFinal,
    caption: "SHORT FINAL · GEAR DOWN",
    alt: "Aircraft on short final",
  },
  {
    src: frameTouchdown,
    caption: "TOUCHDOWN · RWY 04",
    alt: "Aircraft touching down",
  },
  {
    src: frameRollout,
    caption: "ROLLOUT · REVERSE THRUST",
    alt: "Aircraft rolling out on the runway",
  },
  {
    src: frameTaxi,
    caption: "VACATING RUNWAY",
    alt: "Aircraft taxiing off the runway",
  },
  {
    src: frameGate,
    caption: "ARRIVED · GATE 0808",
    alt: "Aircraft nose-on at the gate",
  },
]

interface Props {
  onNext: () => void
  onBack: () => void
}

export default function BoardingScreen({ onNext, onBack }: Props) {
  const [digits, setDigits] = useState(["", "", "", ""])
  const [error, setError] = useState(false)
  const [doorsOpening, setDoorsOpening] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ]
  const shakeControls = useAnimation()

  const { scrollYProgress } = useScroll({
    container: scrollRef,
    target: stageRef,
    offset: ["start start", "end end"],
  })

  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const stageDim = useTransform(scrollYProgress, [0.82, 1], [0, 0.75])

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

  const fireConfetti = () => {
    const colors = ["#39FF14", "#ffffff", "#b8ffb8", "#00ff88", "#39FF14"]
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.55 },
      colors,
      startVelocity: 38,
      ticks: 200,
    })
    setTimeout(
      () =>
        confetti({
          particleCount: 80,
          spread: 120,
          origin: { y: 0.6 },
          colors,
          startVelocity: 28,
          ticks: 180,
        }),
      250,
    )
    setTimeout(
      () =>
        confetti({
          particleCount: 60,
          spread: 70,
          angle: 60,
          origin: { x: 0, y: 0.65 },
          colors,
        }),
      450,
    )
    setTimeout(
      () =>
        confetti({
          particleCount: 60,
          spread: 70,
          angle: 120,
          origin: { x: 1, y: 0.65 },
          colors,
        }),
      450,
    )
  }

  const handleUnlock = async () => {
    if (code === PASSWORD) {
      fireConfetti()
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
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 z-[200] flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono tracking-widest uppercase transition-all"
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

      <div
        ref={scrollRef}
        className="absolute inset-0 overflow-y-auto modal-scroll"
      >
        {/* ── Landing sequence: tall scroll track with a sticky stage ── */}
        <div ref={stageRef} className="relative" style={{ height: "560vh" }}>
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            {FRAMES.map((frame, i) => (
              <LandingFrame
                key={i}
                index={i}
                total={FRAMES.length}
                progress={scrollYProgress}
                src={frame.src}
                alt={frame.alt}
              />
            ))}

            {/* Darkening as the aircraft settles at the gate */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "#030712", opacity: stageDim }}
            />

            {/* HUD frame over the footage */}
            <div className="absolute inset-0 pointer-events-none">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(3,7,18,0.85) 0%, transparent 28%, transparent 62%, rgba(3,7,18,0.92) 100%)",
                }}
              />
              <div
                className="absolute inset-6 rounded-sm"
                style={{ border: "1px solid rgba(57,255,20,0.14)" }}
              />
              {/* Corner brackets */}
              {[
                { top: "1.25rem", left: "1.25rem", rotate: 0 },
                { top: "1.25rem", right: "1.25rem", rotate: 90 },
                { bottom: "1.25rem", right: "1.25rem", rotate: 180 },
                { bottom: "1.25rem", left: "1.25rem", rotate: 270 },
              ].map(({ rotate, ...pos }, i) => (
                <div
                  key={i}
                  className="absolute w-6 h-6"
                  style={{
                    ...pos,
                    borderTop: "2px solid rgba(57,255,20,0.5)",
                    borderLeft: "2px solid rgba(57,255,20,0.5)",
                    transform: `rotate(${rotate}deg)`,
                  }}
                />
              ))}
            </div>

            {/* Live telemetry readout driven by scroll */}
            <LandingTelemetry progress={scrollYProgress} />

            {/* Scroll hint */}
            <motion.div
              className="absolute bottom-42 left-0 right-0 flex flex-col items-center gap-2 pointer-events-none"
              style={{ opacity: hintOpacity }}
            >
              <div
                className="font-code text-[10px] tracking-[0.35em] uppercase"
                style={{ color: "rgba(57,255,20,0.6)" }}
              >
                SWIPE DOWN TO LAND
              </div>
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  color: "#39FF14",
                  filter: "drop-shadow(0 0 6px #39FF14)",
                }}
              >
                <ChevronDown size={20} />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ── Gate: co-pilot greeting + passcode ── */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16">
          {/* Overhead cabin lighting strip */}
          <div
            className="absolute top-0 left-1/2 pointer-events-none"
            style={{
              transform: "translateX(-50%)",
              width: "60%",
              height: "3px",
              background:
                "linear-gradient(to right, transparent, rgba(57,255,20,0.5) 30%, rgba(57,255,20,0.5) 70%, transparent)",
              boxShadow:
                "0 0 30px rgba(57,255,20,0.4), 0 0 80px rgba(57,255,20,0.15)",
            }}
          />

          <div
            className="absolute top-8 left-0 right-0 text-center font-code text-[10px] tracking-[0.4em] uppercase pointer-events-none"
            style={{ color: "rgba(57,255,20,0.3)" }}
          >
            BOARDING GATE • FLIGHT DECK
          </div>

          {/* Co-pilot walking up to greet her */}
          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ root: scrollRef, once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              <div
                className="w-36 h-44 rounded-2xl overflow-hidden"
                style={{
                  border: "1.5px solid rgba(57,255,20,0.45)",
                  boxShadow:
                    "0 0 0 5px rgba(57,255,20,0.05), 0 0 40px rgba(57,255,20,0.22)",
                }}
              >
                <img
                  src={crewPhoto}
                  alt={`First officer ${CREW_NAME} in captain's uniform`}
                  className="w-full h-full object-cover"
                  style={{
                    objectPosition: "50% 22%",
                    filter: "brightness(0.92) saturate(0.9) contrast(1.05)",
                  }}
                />
              </div>
              <div
                className="absolute bottom-2 right-2 w-3 h-3 rounded-full neon-pulse"
                style={{ background: "#39FF14", border: "2px solid #030712" }}
              />
            </div>
            <div className="text-center mt-3">
              <div
                className="font-code text-[9px] tracking-[0.4em] uppercase"
                style={{ color: "rgba(57,255,20,0.45)" }}
              >
                FIRST OFFICER · YOUR CO-PILOT
              </div>
              <div
                className="font-display text-sm mt-1"
                style={{
                  color: "#39FF14",
                  textShadow: "0 0 10px rgba(57,255,20,0.4)",
                }}
              >
                {CREW_NAME}
              </div>
            </div>
          </motion.div>

          {/* Main card */}
          <motion.div
            className="glass-panel rounded-2xl p-6 w-full max-w-sm space-y-7 mt-7 relative z-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ root: scrollRef, once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
          >
            {/* Chat bubble */}
            <div className="relative">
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
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#cff8cf" }}
                >
                  We have landed safely,{" "}
                  <span
                    className="font-semibold"
                    style={{
                      color: "#39FF14",
                      textShadow: "0 0 8px rgba(57,255,20,0.4)",
                    }}
                  >
                    Captain Sasmi
                  </span>
                  . I'll be your co-pilot from here. Ticket password, please?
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
                      background: error
                        ? "rgba(255,59,59,0.06)"
                        : "rgba(57,255,20,0.04)",
                      border: `1.5px solid ${
                        error
                          ? "rgba(255,80,80,0.55)"
                          : d
                            ? "rgba(57,255,20,0.75)"
                            : "rgba(57,255,20,0.22)"
                      }`,
                      color: error ? "#ff6b6b" : "#39FF14",
                      textShadow:
                        !error && d ? "0 0 10px rgba(57,255,20,0.6)" : "none",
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
                className="w-full py-4 font-display text-xs tracking-[0.3em] uppercase transition-all rounded-xl"
                style={{
                  background: "transparent",
                  border: `1.5px solid ${
                    code.length < 4 ? "rgba(57,255,20,0.2)" : "#39FF14"
                  }`,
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
          </motion.div>
        </section>
      </div>

      {/* Sliding aircraft doors */}
      {doorsOpening && (
        <>
          <motion.div
            className="absolute top-0 left-0 h-full z-50"
            style={{
              width: "50.5%",
              background:
                "linear-gradient(to right, #020409 85%, #061006 100%)",
              borderRight: "1.5px solid rgba(57,255,20,0.6)",
              boxShadow: "4px 0 30px rgba(57,255,20,0.15)",
            }}
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 0.9,
              ease: [0.77, 0, 0.18, 1],
              delay: 0.15,
            }}
            onAnimationComplete={onNext}
          >
            <div
              className="absolute top-8 left-6 right-6 bottom-8"
              style={{
                border: "1px solid rgba(57,255,20,0.08)",
                borderRadius: "4px",
              }}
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
            transition={{
              duration: 0.9,
              ease: [0.77, 0, 0.18, 1],
              delay: 0.15,
            }}
          >
            <div
              className="absolute top-8 left-6 right-6 bottom-8"
              style={{
                border: "1px solid rgba(57,255,20,0.08)",
                borderRadius: "4px",
              }}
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

/** One frame of the landing footage, cross-faded and slowly pushed in. */
function LandingFrame({
  index,
  total,
  progress,
  src,
  alt,
}: {
  index: number
  total: number
  progress: MotionValue<number>
  src: string
  alt: string
}) {
  const step = 1 / total
  const start = index * step
  const end = start + step
  const fade = step * 0.45

  const opacity = useTransform(
    progress,
    index === 0
      ? [0, end - fade, end]
      : index === total - 1
        ? [start, start + fade, 1]
        : [start, start + fade, end - fade, end],
    index === 0 ? [1, 1, 0] : index === total - 1 ? [0, 1, 1] : [0, 1, 1, 0],
  )
  const scale = useTransform(progress, [start, end], [1.14, 1.0])

  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        style={{
          scale,
          filter:
            "brightness(0.62) contrast(1.15) saturate(0.55) hue-rotate(48deg)",
        }}
      />
    </motion.div>
  )
}

/** Altitude / speed readout that counts down as you scroll the plane in. */
function LandingTelemetry({ progress }: { progress: MotionValue<number> }) {
  const altitude = useTransform(progress, [0, 0.72, 1], [8000, 0, 0])
  const speed = useTransform(progress, [0, 0.72, 1], [178, 138, 12])
  const altText = useTransform(
    altitude,
    (v) => `${Math.round(v).toLocaleString()} FT`,
  )
  const spdText = useTransform(speed, (v) => `${Math.round(v)} KTS`)

  return (
    <div className="absolute top-12 left-0 right-0 flex flex-col items-center gap-3 pointer-events-none px-8">
      <div
        className="font-code text-[10px] tracking-[0.4em] uppercase"
        style={{ color: "rgba(57,255,20,0.5)" }}
      >
        UL·0808 — 08 AUG · APPROACH & LANDING
      </div>
      <div className="flex gap-3">
        {[
          { label: "ALT", value: altText },
          { label: "GS", value: spdText },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="rounded-lg px-3 py-1.5 text-center min-w-[92px]"
            style={{
              background: "rgba(3,10,3,0.6)",
              border: "1px solid rgba(57,255,20,0.2)",
              backdropFilter: "blur(6px)",
            }}
          >
            <div
              className="font-code text-[8px] tracking-widest uppercase"
              style={{ color: "rgba(57,255,20,0.45)" }}
            >
              {label}
            </div>
            <motion.div
              className="font-code text-[11px] mt-0.5"
              style={{ color: "rgba(57,255,20,0.9)" }}
            >
              {value}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  )
}
