import { motion, AnimatePresence } from "framer-motion"
import { X, MapPin } from "lucide-react"
import type { Waypoint } from "../data/waypoints"

interface Props {
  waypoint: Waypoint | null
  onClose: () => void
}

export default function MemoryModal({ waypoint, onClose }: Props) {
  return (
    <AnimatePresence>
      {waypoint && (
        <>
          {/* Backdrop - Changed to fixed and z-[100] to lock to screen and cover everything */}
          <motion.div
            className="fixed inset-0 z-[100]"
            style={{
              background: "rgba(3, 7, 18, 0.85)",
              backdropFilter: "blur(8px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Panel - Changed to fixed and z-[101] so it stays glued to the bottom of the viewport */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-[101] rounded-t-2xl modal-scroll"
            style={{
              background: "rgba(6, 14, 6, 0.95)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(57,255,20,0.2)",
              borderBottom: "none",
              boxShadow:
                "0 -4px 0 rgba(57,255,20,0.25), 0 -20px 60px rgba(57,255,20,0.15)",
              maxHeight: "86vh",
              overflowY: "auto",
            }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div
                className="w-9 h-1 rounded-full"
                style={{ background: "rgba(57,255,20,0.35)" }}
              />
            </div>

            {/* Header bar */}
            <div className="flex items-center justify-between px-5 pt-3 pb-4">
              <div className="flex items-center gap-2">
                <MapPin size={12} color="#39FF14" />
                <span
                  className="font-code text-[10px] tracking-[0.35em] uppercase"
                  style={{ color: "rgba(57,255,20,0.6)" }}
                >
                  {waypoint.label} — MEMORY LOG
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                style={{
                  border: "1px solid rgba(57,255,20,0.3)",
                  color: "rgba(57,255,20,0.7)",
                  background: "rgba(57,255,20,0.04)",
                }}
                aria-label="Close memory"
              >
                <X size={13} />
              </button>
            </div>

            {/* Image — full bleed, tall */}
            <div className="pb-5">
              <div
                className="w-full overflow-hidden"
                style={{
                  height: "clamp(240px, 52vw, 380px)",
                  background: "#0a160a",
                }}
              >
                <img
                  src={waypoint.imageSrc}
                  alt={waypoint.imageAlt}
                  className="w-full h-full object-cover"
                  style={{ filter: "brightness(0.88) saturate(0.9)" }}
                />
              </div>
            </div>

            {/* Text content */}
            <div className="px-5 pb-8 space-y-3">
              <h2
                className="font-display text-lg"
                style={{
                  color: "#dffedd",
                  textShadow: "0 0 24px rgba(57,255,20,0.3)",
                }}
              >
                {waypoint.title}
              </h2>
              <p
                className="text-sm leading-7"
                style={{ color: "rgba(210,255,210,0.78)" }}
              >
                {waypoint.memory}
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
