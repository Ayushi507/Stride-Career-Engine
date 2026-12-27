import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({
      status: "ok",
      service: "stride",
      db: "connected",
      agentGatewayConfigured: Boolean(process.env.AGENT_GATEWAY_URL),
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { status: "error", service: "stride", db: "disconnected" },
      { status: 503 }
    );
  }
}
