import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "keet-web",
    timestamp: new Date().toISOString(),
  })
}
