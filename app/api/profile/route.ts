import { NextResponse } from "next/server";
import type { StudentProfile } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const profile = body as StudentProfile;
    if (!profile.dimensions || !profile.preferences) {
      return NextResponse.json({ error: "Invalid profile" }, { status: 400 });
    }
    profile.updatedAt = new Date().toISOString();
    profile.id = profile.id || "profile-" + Date.now();
    return NextResponse.json(profile);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
