import { type NextRequest, NextResponse } from "next/server"

const BACKEND_URL = (process.env.NEXT_API_URL || process.env.BACKEND_URL || "http://localhost:5000").replace(/\/+$/, "")

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const response = await fetch(`${BACKEND_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error("Signup proxy error:", error)
    return NextResponse.json({ error: "Signup failed" }, { status: 500 })
  }
}
