import { NextResponse } from "next/server";
import { getMentorReply } from "@/lib/ai/mentor";
import type { StudentProfile } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, profile } = body as { message: string; profile: StudentProfile | null };
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }
    const reply = getMentorReply(message.trim(), profile ?? null);
    return NextResponse.json(reply);
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
