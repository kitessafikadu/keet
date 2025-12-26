import { type NextRequest, NextResponse } from "next/server";
import type { LoginCredentials, User } from "@/lib/auth-types";

// Mock authentication - replace with Supabase when connected
export async function POST(request: NextRequest) {
  try {
    const credentials: LoginCredentials = await request.json();

    // Validate input
    if (!credentials.email || !credentials.password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Mock user data - replace with real database query
    const mockUser: User = {
      id: "1",
      email: credentials.email,
      full_name: "John Doe",
      phone: "+251911234567",
      user_type: "buyer",
      verified: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // Mock token
    const token = Buffer.from(`${credentials.email}:${Date.now()}`).toString(
      "base64"
    );

    return NextResponse.json({
      user: mockUser,
      token,
      message: "Login successful",
    });
  } catch (error) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
