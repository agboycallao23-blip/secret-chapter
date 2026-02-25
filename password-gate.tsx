"use client"

import { useState } from "react"

interface PasswordGateProps {
  children: React.ReactNode
}

export function PasswordGate({ children }: PasswordGateProps) {
  const [password, setPassword] = useState("")
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState(false)
  const [checking, setChecking] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setChecking(true)
    setError(false)

    try {
      const res = await fetch("/api/verify-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      if (res.ok) {
        setUnlocked(true)
      } else {
        setError(true)
        setPassword("")
      }
    } catch {
      setError(true)
    } finally {
      setChecking(false)
    }
  }

  if (unlocked) return <>{children}</>

  return (
    <div className="flex min-h-screen items-center justify-center vintage-bg p-4">
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-burned/40 via-leather/30 to-burned/40" />

      <div className="flex w-full max-w-sm flex-col items-center gap-8 rounded-lg border border-burned/40 bg-parchment-light/70 p-8 backdrop-blur-sm"
        style={{ boxShadow: "0 8px 32px rgba(61, 43, 31, 0.12)" }}
      >
        {/* Lock icon as a seal */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full"
          style={{ background: "#c0392b", boxShadow: "0 4px 20px rgba(192, 57, 43, 0.35), inset 0 -2px 6px rgba(0,0,0,0.15), inset 0 2px 4px rgba(255,255,255,0.1)" }}
        >
          <div className="absolute inset-1 rounded-full border border-parchment/15 pointer-events-none" />
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-parchment-light relative z-10">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="text-center">
          <h2 className="font-serif text-2xl font-black text-ink tracking-tight">
            The Book is Locked
          </h2>
          <p className="mt-2 font-sans text-sm text-ink/45 leading-relaxed">
            Enter the password to open the book and read the secret chapters.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password..."
            required
            className="burned-input w-full rounded-md px-4 py-3 font-sans text-ink transition-all"
            autoFocus
          />
          {error && (
            <p className="font-serif text-sm text-destructive italic text-center">
              Wrong key. The book remains sealed.
            </p>
          )}
          <button
            type="submit"
            disabled={checking}
            className="flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 font-serif text-sm font-bold tracking-wider uppercase text-parchment transition-all hover:bg-leather disabled:opacity-60"
            style={{ boxShadow: "0 4px 14px rgba(61, 43, 31, 0.2)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-parchment">
              <path d="M4 19.5A2.5 2.5 0 016.5 17H20" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>{checking ? "Checking..." : "Open the Book"}</span>
          </button>
        </form>
      </div>
    </div>
  )
}
