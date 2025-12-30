import { type NextRequest, NextResponse } from "next/server"
import type { SignupData, User } from "@/lib/auth-types"

// Mock signup - replace with Supabase when connected
export async function POST(request: NextRequest) {
  try {
    const data: SignupData = await request.json()

    // Validate input
    if (!data.email || !data.password || !data.full_name || !data.phone) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Mock user data
    const newUser: User = {
      id: Date.now().toString(),
      email: data.email,
      full_name: data.full_name,
      phone: data.phone,
      user_type: data.user_type,
      verified: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    // Mock token
    const token = Buffer.from(`${data.email}:${Date.now()}`).toString("base64")

    return NextResponse.json({
      user: newUser,
      token,
      message: "Signup successful",
    })
  } catch (error) {
    return NextResponse.json({ error: "Signup failed" }, { status: 500 })
  }
}
