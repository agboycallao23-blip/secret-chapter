"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Download } from "lucide-react"

interface Message {
  id: string
  recipient: string
  message: string
  created_at: string
}

export function BookViewer() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMessages() {
      try {
        const res = await fetch("/api/messages")
        const data = await res.json()
        setMessages(data.messages || [])
      } catch {
        console.error("Failed to fetch messages")
      } finally {
        setLoading(false)
      }
    }
    fetchMessages()
  }, [])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-leather animate-pulse">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <p className="font-serif text-lg text-ink/50 italic">Opening the book...</p>
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink/30">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <p className="font-serif text-lg text-ink/50 italic">
          The book is empty. No chapters have been written yet.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-12 w-full">
      <p className="font-sans text-xs tracking-[0.25em] uppercase text-ink/40">
        {messages.length} {messages.length === 1 ? "Chapter" : "Chapters"} Written
      </p>

      {messages.map((msg, index) => (
        <BookEntry key={msg.id} message={msg} index={index} />
      ))}
    </div>
  )
}

function BookEntry({ message, index }: { message: Message; index: number }) {
  const bookRef = useRef<HTMLDivElement>(null)
  const [downloading, setDownloading] = useState(false)

  const handleDownload = useCallback(async () => {
    if (!bookRef.current || downloading) return
    setDownloading(true)

    try {
      const el = bookRef.current
      const canvas = document.createElement("canvas")
      const scale = 2
      canvas.width = el.offsetWidth * scale
      canvas.height = el.offsetHeight * scale
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      ctx.scale(scale, scale)

      // Draw book background
      const w = el.offsetWidth
      const h = el.offsetHeight
      const half = w / 2

      // Left page
      const leftGrad = ctx.createLinearGradient(0, 0, half, h)
      leftGrad.addColorStop(0, "#f0e4ce")
      leftGrad.addColorStop(0.5, "#ecdcbe")
      leftGrad.addColorStop(1, "#e8d6b6")
      ctx.fillStyle = leftGrad
      ctx.fillRect(0, 0, half, h)

      // Right page
      const rightGrad = ctx.createLinearGradient(half, 0, w, h)
      rightGrad.addColorStop(0, "#ede0c8")
      rightGrad.addColorStop(0.5, "#f2e8d4")
      rightGrad.addColorStop(1, "#eadac2")
      ctx.fillStyle = rightGrad
      ctx.fillRect(half, 0, half, h)

      // Spine
      const spineGrad = ctx.createLinearGradient(half - 3, 0, half + 3, 0)
      spineGrad.addColorStop(0, "#4a2510")
      spineGrad.addColorStop(0.3, "#6b3a20")
      spineGrad.addColorStop(0.5, "#5c2d0e")
      spineGrad.addColorStop(0.7, "#6b3a20")
      spineGrad.addColorStop(1, "#4a2510")
      ctx.fillStyle = spineGrad
      ctx.fillRect(half - 3, 0, 6, h)

      // Page lines
      ctx.strokeStyle = "rgba(61, 43, 31, 0.04)"
      ctx.lineWidth = 1
      for (let y = 30; y < h; y += 31) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Left page content
      ctx.fillStyle = "rgba(61, 43, 31, 0.3)"
      ctx.font = "11px 'EB Garamond', Georgia, serif"
      ctx.textAlign = "center"
      ctx.fillText("THIS MESSAGE IS FOR", half / 2, 50)

      // Decorative lines
      ctx.strokeStyle = "rgba(139, 69, 19, 0.2)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(half / 2 - 50, 65)
      ctx.lineTo(half / 2 + 50, 65)
      ctx.stroke()

      ctx.fillStyle = "#8b4513"
      ctx.font = "bold 28px 'Playfair Display', Georgia, serif"
      ctx.textAlign = "center"
      const recipientLines = wrapText(ctx, message.recipient, half - 80)
      let ry = h / 2 - (recipientLines.length * 36) / 2
      for (const line of recipientLines) {
        ctx.fillText(line, half / 2, ry)
        ry += 36
      }

      // Date
      const dateStr = new Date(message.created_at).toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric",
      })
      ctx.fillStyle = "rgba(61, 43, 31, 0.2)"
      ctx.font = "italic 10px 'EB Garamond', Georgia, serif"
      ctx.fillText(dateStr, half / 2, h - 30)

      // Right page content
      ctx.fillStyle = "rgba(61, 43, 31, 0.3)"
      ctx.font = "11px 'EB Garamond', Georgia, serif"
      ctx.textAlign = "center"
      ctx.fillText("THE MESSAGE", half + half / 2, 50)

      ctx.strokeStyle = "rgba(196, 149, 106, 0.3)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(half + 40, 65)
      ctx.lineTo(w - 40, 65)
      ctx.stroke()

      ctx.fillStyle = "rgba(61, 43, 31, 0.75)"
      ctx.font = "italic 18px 'EB Garamond', Georgia, serif"
      ctx.textAlign = "left"
      const msgLines = wrapText(ctx, message.message, half - 100)
      let my = 95
      for (const line of msgLines) {
        if (my > h - 50) break
        ctx.fillText(line, half + 40, my)
        my += 28
      }

      // Page number
      ctx.fillStyle = "rgba(61, 43, 31, 0.15)"
      ctx.font = "italic 11px 'EB Garamond', Georgia, serif"
      ctx.textAlign = "right"
      ctx.fillText(`~ page ${index + 1} ~`, w - 40, h - 30)

      // Download
      const link = document.createElement("a")
      link.download = `secret-chapter-${index + 1}.png`
      link.href = canvas.toDataURL("image/png")
      link.click()
    } catch (err) {
      console.error("Download failed:", err)
    } finally {
      setDownloading(false)
    }
  }, [message, index, downloading])

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-4 animate-fade-up">
      {/* Chapter label */}
      <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-ink/30">
        Chapter {index + 1}
      </p>

      {/* The open book */}
      <div className="relative w-full" style={{ perspective: "1500px" }}>
        {/* Shadow under the book */}
        <div className="absolute inset-x-8 -bottom-3 h-6 bg-ink/6 rounded-[50%] blur-md" />

        <div ref={bookRef} className="relative grid grid-cols-1 md:grid-cols-2 min-h-[340px] md:min-h-[420px] rounded-sm overflow-hidden">
          {/* Book spine */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1.5 md:w-[6px] z-20 hidden md:block"
            style={{
              background: "linear-gradient(90deg, #4a2510, #6b3a20, #5c2d0e, #6b3a20, #4a2510)",
              boxShadow: "0 0 10px rgba(0,0,0,0.3)",
            }}
          />

          {/* LEFT PAGE - "This message is for" */}
          <div className="relative book-page-left overflow-hidden">
            <div className="absolute inset-0 page-lines pointer-events-none" />
            <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-ink/[0.05] to-transparent hidden md:block pointer-events-none" />
            <div className="absolute top-6 left-8 w-24 h-24 rounded-full bg-leather/[0.02] blur-2xl pointer-events-none" />
            <div className="absolute bottom-10 right-12 w-16 h-16 rounded-full bg-leather/[0.03] blur-xl pointer-events-none" />

            <div className="relative flex flex-col items-center justify-center p-8 md:p-12 h-full text-center min-h-[180px] md:min-h-0">
              <p className="font-sans text-[11px] tracking-[0.4em] uppercase text-ink/30 mb-5">
                This message is for
              </p>

              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-leather/20" />
                <div className="h-1.5 w-1.5 rotate-45 bg-leather/25" />
                <div className="h-px w-10 bg-leather/20" />
              </div>

              <p className="font-serif text-2xl md:text-3xl lg:text-4xl font-black text-leather leading-tight tracking-wide text-balance">
                {message.recipient}
              </p>

              <div className="mt-6 flex items-center gap-3 text-leather/15">
                <div className="h-px w-8 bg-current" />
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-60">
                  <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <div className="h-px w-8 bg-current" />
              </div>

              <p className="mt-4 font-sans text-[10px] text-ink/20 italic tracking-wide">
                {new Date(message.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* RIGHT PAGE - The message in poetic italic serif */}
          <div className="relative book-page-right border-t border-burned/20 md:border-t-0 overflow-hidden">
            <div className="absolute inset-0 page-lines pointer-events-none" />
            <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-ink/[0.05] to-transparent hidden md:block pointer-events-none" />
            <div className="absolute bottom-8 right-6 w-20 h-20 rounded-full bg-leather/[0.02] blur-2xl pointer-events-none" />

            <div className="relative flex flex-col justify-between p-8 md:p-12 h-full min-h-[220px] md:min-h-0">
              <div>
                <p className="font-sans text-[11px] tracking-[0.4em] uppercase text-ink/30 mb-3">
                  The Message
                </p>
                <div className="h-px w-12 bg-gold/30 mb-5" />

                <p className="font-serif text-base md:text-lg lg:text-xl leading-[1.8] text-ink/75 italic whitespace-pre-wrap">
                  {message.message}
                </p>
              </div>

              <p className="mt-5 text-right font-serif text-[11px] text-ink/15 italic">
                {"~ page "}{index + 1}{" ~"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Download button */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="inline-flex items-center gap-2 rounded-md border border-burned/40 bg-parchment-light/60 px-4 py-2 font-sans text-xs text-ink/60 transition-all hover:bg-ink hover:text-parchment hover:border-ink disabled:opacity-50"
      >
        <Download className="h-3.5 w-3.5" />
        {downloading ? "Downloading..." : "Download as Image"}
      </button>
    </div>
  )
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ")
  const lines: string[] = []
  let currentLine = ""

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine)
      currentLine = word
    } else {
      currentLine = testLine
    }
  }
  if (currentLine) lines.push(currentLine)
  return lines
}
