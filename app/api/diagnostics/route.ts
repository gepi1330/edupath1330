import { NextResponse } from "next/server";
import { computeDimensions } from "@/lib/ai/dimensions";
import type { DiagnosticAnswer } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const answers: DiagnosticAnswer[] = Array.isArray(body.answers) ? body.answers : [];
    const dimensions = computeDimensions(answers);
    return NextResponse.json({ dimensions });
  } catch (e) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
