import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { Analytics } from "@vercel/analytics/react"
import TarmacScreen from "./components/TarmacScreen"
import BoardingScreen from "./components/BoardingScreen"
import CockpitScreen from "./components/CockpitScreen"

type Screen = "tarmac" | "boarding" | "cockpit"

export default function App() {
  const [screen, setScreen] = useState<Screen>("tarmac")

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: "#030712" }}
    >
      {/* Global scanlines overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-[100]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(57,255,20,0.018) 3px, rgba(57,255,20,0.018) 4px)",
          backgroundSize: "100% 4px",
        }}
      />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at center, rgba(57,255,20,0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: "center",
          opacity: 0.5,
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(3,7,18,0.7) 100%)",
        }}
      />

      <AnimatePresence mode="wait">
        {screen === "tarmac" && (
          <TarmacScreen key="tarmac" onNext={() => setScreen("boarding")} />
        )}
        {screen === "boarding" && (
          <BoardingScreen
            key="boarding"
            onNext={() => setScreen("cockpit")}
            onBack={() => setScreen("tarmac")}
          />
        )}
        {screen === "cockpit" && (
          <CockpitScreen key="cockpit" onBack={() => setScreen("tarmac")} />
        )}
      </AnimatePresence>
      <Analytics />
    </div>
  )
}
