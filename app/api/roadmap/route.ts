import { NextResponse } from "next/server";
import { generateRoadmap } from "@/lib/ai/roadmap";
import { PROGRAMS } from "@/lib/data/universities";
import type { Roadmap, StudentProfile } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { profile, targetProgramIds, roadmap } = body as {
      profile: StudentProfile;
      targetProgramIds?: string[];
      roadmap?: Roadmap;
    };
    const profileId = profile?.id ?? "default";
    const ids = Array.isArray(targetProgramIds) ? targetProgramIds : roadmap?.targetProgramIds ?? [];
    const newRoadmap = generateRoadmap(profileId, ids, PROGRAMS);
    return NextResponse.json(newRoadmap);
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
