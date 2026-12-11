import { NextResponse } from "next/server"
import { isSupabaseConfigured } from "@/lib/supabase/config"

export const dynamic = "force-dynamic"

export function GET() {
  return NextResponse.json({
    status: "ok",
    mode: isSupabaseConfigured ? "supabase" : "demo",
    region: process.env.VERCEL_REGION ?? "local",
    time: new Date().toISOString(),
  })
}
