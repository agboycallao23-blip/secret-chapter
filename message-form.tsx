"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export function MessageForm() {
  const [recipient, setRecipient] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle")
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!recipient.trim() || !message.trim()) return

    setStatus("sending")
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipient: recipient.trim(), message: message.trim() }),
      })
      if (!res.ok) throw new Error("Failed to send")
      router.push("/sealed")
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      {/* Recipient field */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="recipient"
          className="font-serif text-sm font-semibold tracking-wide text-ink/80"
        >
          This message is for...
        </label>
        <input
          id="recipient"
          type="text"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Enter their name"
          required
          className="burned-input w-full rounded-md px-4 py-3.5 font-sans text-ink transition-all"
        />
      </div>

      {/* Message field */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="font-serif text-sm font-semibold tracking-wide text-ink/80"
        >
          Write your message...
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Dear reader, between these pages I confide..."
          required
          rows={5}
          className="burned-input w-full rounded-md px-4 py-3.5 font-sans text-ink leading-relaxed resize-none transition-all"
        />
      </div>

      {/* Seal & Send - Pure red circle with text + icon inside */}
      <div className="flex flex-col items-center gap-2 mt-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="stamp-press group relative flex h-32 w-32 flex-col items-center justify-center rounded-full transition-all hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: "#c0392b",
            boxShadow: "0 6px 24px rgba(192, 57, 43, 0.45), inset 0 -3px 8px rgba(0,0,0,0.2), inset 0 3px 6px rgba(255,255,255,0.1)",
          }}
        >
          {/* Outer ring */}
          <div className="absolute inset-1.5 rounded-full border-2 border-white/20 pointer-events-none" />
          {/* Inner ring */}
          <div className="absolute inset-3.5 rounded-full border border-white/10 pointer-events-none" />

          {status === "sending" ? (
            <div className="h-6 w-6 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          ) : (
            <>
              {/* Feather quill + ink icon */}
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                className="text-white mb-1 transition-transform group-hover:rotate-[-6deg]"
              >
                <path
                  d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5l6.74-6.76z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 8L2 22"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17.5 15H9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-white text-[10px] font-bold tracking-[0.15em] uppercase font-sans leading-tight">
                Seal & Send
              </span>
            </>
          )}
        </button>
      </div>

      {status === "error" && (
        <p className="text-center font-serif text-sm text-destructive italic animate-fade-up">
          The ink has spilled. Please try again.
        </p>
      )}
    </form>
  )
}
