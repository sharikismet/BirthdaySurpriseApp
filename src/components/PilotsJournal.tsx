import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { NotebookPen, Trash2, Plus } from "lucide-react"

const STORAGE_KEY = "pilots-journal-entries"

interface Entry {
  id: string
  text: string
  stamp: string
}

/** A logbook for the things she made me feel. Entries persist in this browser. */
export default function PilotsJournal() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [draft, setDraft] = useState("")

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setEntries(JSON.parse(raw))
    } catch {
      // ignore unreadable storage
    }
  }, [])

  const persist = (next: Entry[]) => {
    setEntries(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // ignore quota / private-mode failures
    }
  }

  const addEntry = () => {
    const text = draft.trim()
    if (!text) return
    persist([
      {
        id: crypto.randomUUID(),
        text,
        stamp: new Date()
          .toLocaleString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
          .toUpperCase(),
      },
      ...entries,
    ])
    setDraft("")
  }

  return (
    <div className="glass-panel rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <NotebookPen size={14} style={{ color: "#39FF14" }} />
          <div>
            <div
              className="font-code text-[9px] tracking-[0.35em] uppercase"
              style={{ color: "rgba(57,255,20,0.45)" }}
            >
              AUG 08 · BIRTHDAY LOG
            </div>
            <h2
              className="font-display text-sm"
              style={{
                color: "#39FF14",
                textShadow: "0 0 12px rgba(57,255,20,0.4)",
              }}
            >
              Birthday Dispatch
            </h2>
          </div>
        </div>
        <div
          className="font-code text-[9px] tracking-[0.2em]"
          style={{ color: "rgba(57,255,20,0.35)" }}
        >
          {entries.length.toString().padStart(2, "0")} ENTRIES
        </div>
      </div>

      {/* Permanent birthday message — pinned at the top */}
      <div
        className="rounded-xl px-4 py-4 space-y-2"
        style={{
          background: "rgba(57,255,20,0.04)",
          border: "1px solid rgba(57,255,20,0.22)",
          boxShadow: "0 0 20px rgba(57,255,20,0.06)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: "#39FF14", boxShadow: "0 0 6px #39FF14" }}
          />
          <span
            className="font-code text-[8px] tracking-[0.35em] uppercase"
            style={{ color: "rgba(57,255,20,0.5)" }}
          >
            CAPTAIN'S MESSAGE · AUG 08
          </span>
        </div>
        <p className="text-sm leading-7" style={{ color: "#cff8cf" }}>
          Happy Birthday, Sasmi. I know in the grand scheme of things I might
          just feel like a nobody, but being around you makes me want to
          actually succeed in life. You inspire me more than you know. It's
          crazy how much you feel like a duplicate of myself—with you, I have
          never once had to fake a laugh. Every single moment is genuine, and
          every memory we've made is unforgettable to me. I know the reality is
          that we are probably going to part ways one day. But until that day
          comes, I just really hope something good happens for us. Have a
          wonderful birthday.
        </p>
      </div>

      <div className="space-y-2.5">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) addEntry()
          }}
          rows={3}
          placeholder="A birthday message, a wish, a feeling I want her to carry…"
          className="w-full resize-none rounded-xl px-3.5 py-3 text-sm outline-none"
          style={{
            background: "rgba(57,255,20,0.04)",
            border: "1px solid rgba(57,255,20,0.2)",
            color: "#dffedd",
            caretColor: "#39FF14",
          }}
        />
        <button
          onClick={addEntry}
          disabled={!draft.trim()}
          className="w-full py-3 font-display text-[10px] tracking-[0.3em] uppercase rounded-xl flex items-center justify-center gap-2 transition-all"
          style={{
            background: "transparent",
            border: `1.5px solid ${
              draft.trim() ? "#39FF14" : "rgba(57,255,20,0.2)"
            }`,
            color: draft.trim() ? "#39FF14" : "rgba(57,255,20,0.3)",
            textShadow: draft.trim() ? "0 0 8px rgba(57,255,20,0.5)" : "none",
            boxShadow: draft.trim() ? "0 0 16px rgba(57,255,20,0.15)" : "none",
            cursor: draft.trim() ? "pointer" : "not-allowed",
          }}
        >
          <Plus size={12} /> LOG ENTRY
        </button>
      </div>

      <div className="space-y-2.5 max-h-64 overflow-y-auto modal-scroll">
        <AnimatePresence initial={false}>
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              layout
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl px-3.5 py-3 group"
              style={{
                background: "rgba(57,255,20,0.035)",
                border: "1px solid rgba(57,255,20,0.14)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <p
                  className="text-sm leading-relaxed whitespace-pre-wrap"
                  style={{ color: "#cff8cf" }}
                >
                  {entry.text}
                </p>
                <button
                  onClick={() =>
                    persist(entries.filter((e) => e.id !== entry.id))
                  }
                  aria-label="Delete entry"
                  className="shrink-0 opacity-40 hover:opacity-100 transition-opacity"
                  style={{
                    color: "#ff6b6b",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
              <div
                className="font-code text-[8px] tracking-[0.25em] mt-2"
                style={{ color: "rgba(57,255,20,0.35)" }}
              >
                {entry.stamp}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {entries.length === 0 && (
          <p
            className="font-code text-[9px] tracking-[0.25em] uppercase text-center py-3"
            style={{ color: "rgba(57,255,20,0.28)" }}
          >
            NO ENTRIES YET — WRITE HER A BIRTHDAY MESSAGE
          </p>
        )}
      </div>
    </div>
  )
}
