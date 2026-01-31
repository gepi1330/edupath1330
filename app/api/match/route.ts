import { NextResponse } from "next/server";
import { computeAdmissionChance } from "@/lib/ai/match";
import { PROGRAMS } from "@/lib/data/universities";
import type { StudentProfile } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { profile, programId } = body as { profile: StudentProfile; programId?: string };
    if (!profile?.dimensions) {
      return NextResponse.json({ error: "Profile required" }, { status: 400 });
    }
    if (programId) {
      const program = PROGRAMS.find((p) => p.id === programId);
      if (!program) return NextResponse.json({ error: "Program not found" }, { status: 404 });
      const result = computeAdmissionChance(profile, program);
      return NextResponse.json(result);
    }
    const results = PROGRAMS.map((p) => computeAdmissionChance(profile, p));
    return NextResponse.json({ matches: results });
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
