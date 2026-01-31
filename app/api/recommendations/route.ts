import { NextResponse } from "next/server";
import { getRecommendations } from "@/lib/ai/recommendations";
import type { StudentProfile } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const profile = body as StudentProfile;
    if (!profile?.dimensions) {
      return NextResponse.json({ error: "Profile with dimensions required" }, { status: 400 });
    }
    const limit = typeof body.limit === "number" ? body.limit : 8;
    const results = getRecommendations(profile, limit);
    return NextResponse.json({ recommendations: results });
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
