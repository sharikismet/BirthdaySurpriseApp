import { useEffect, useRef, useState } from "react"
import { Upload, X } from "lucide-react"

/**
 * The in-flight entertainment screen — drop in a personal video
 * ("how you made me feel all these years") and it plays right here.
 */
export default function CabinScreen() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Revoke the object URL when it is replaced or the screen unmounts.
  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl)
    }
  }, [videoUrl])

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (videoUrl) URL.revokeObjectURL(videoUrl)
    setVideoUrl(URL.createObjectURL(file))
    setFileName(file.name)
  }

  const clear = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl)
    setVideoUrl(null)
    setFileName(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div className="glass-panel rounded-2xl p-5 space-y-3.5">
      <div className="flex items-center justify-between">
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
        {videoUrl && (
          <button
            onClick={clear}
            aria-label="Remove video"
            className="shrink-0 opacity-50 hover:opacity-100 transition-opacity"
            style={{
              color: "#39FF14",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Seat-back screen */}
      <div
        className="relative rounded-xl overflow-hidden"
        style={{
          aspectRatio: "16 / 9",
          background: "#020409",
          border: "1px solid rgba(57,255,20,0.22)",
          boxShadow: "inset 0 0 40px rgba(57,255,20,0.05)",
        }}
      >
        {videoUrl ? (
          <video
            src={videoUrl}
            controls
            playsInline
            className="w-full h-full object-contain"
            style={{ background: "#000" }}
          />
        ) : (
          <button
            onClick={() => inputRef.current?.click()}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2.5"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center"
              style={{
                border: "1.5px solid rgba(57,255,20,0.4)",
                color: "#39FF14",
                boxShadow: "0 0 18px rgba(57,255,20,0.18)",
              }}
            >
              <Upload size={16} />
            </div>
            <div
              className="font-code text-[9px] tracking-[0.3em] uppercase"
              style={{ color: "rgba(57,255,20,0.6)" }}
            >
              UPLOAD YOUR VIDEO
            </div>
            <div
              className="font-code text-[8px] tracking-[0.2em] uppercase"
              style={{ color: "rgba(57,255,20,0.3)" }}
            >
              MP4 · MOV · WEBM
            </div>
          </button>
        )}

        {/* Screen bezel glare */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(115deg, rgba(255,255,255,0.045) 0%, transparent 40%)",
          }}
        />
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        onChange={handleFile}
        className="hidden"
      />

      <p
        className="font-code text-[8px] tracking-[0.25em] uppercase text-center"
        style={{ color: "rgba(57,255,20,0.3)" }}
      >
        {fileName
          ? `NOW PLAYING · ${fileName}`
          : "CHANNEL 08 · RESERVED FOR CAPTAIN SASMI"}
      </p>
    </div>
  )
}
