import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { password } = await request.json()
    const correctPassword = process.env.BOOK_PASSWORD || "secret123"

    if (password === correctPassword) {
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: "Incorrect password" }, { status: 401 })
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
