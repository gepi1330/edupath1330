import type { StudentProfile, Program, MatchResult } from "@/lib/types";

export function computeAdmissionChance(
  profile: StudentProfile,
  program: Program
): MatchResult {
  const dims = profile.dimensions;
  const reasons: string[] = [];
  let score = 50; // base

  // Heuristic: match program field tags to profile dimensions
  const field = program.field.toLowerCase();
  if (field.includes("data") || field.includes("math") || field.includes("analytics")) {
    const v = (dims.analytical + dims.scientific) / 2;
    score += v * 25;
    if (v > 0.5) reasons.push("Your analytical and scientific profile fits this field.");
  }
  if (field.includes("computer") || field.includes("software") || field.includes("informatics")) {
    const v = (dims.realistic + dims.analytical + dims.practical) / 3;
    score += v * 20;
    if (v > 0.5) reasons.push("Strong fit with technical and practical strengths.");
  }
  if (field.includes("psychology") || field.includes("social") || field.includes("education")) {
    const v = (dims.social + dims.scientific) / 2;
    score += v * 25;
    if (v > 0.5) reasons.push("Your social and scientific orientation aligns with this program.");
  }
  if (field.includes("design") || field.includes("art")) {
    const v = (dims.creative + dims.artistic) / 2;
    score += v * 25;
    if (v > 0.5) reasons.push("Creativity and artistic interest match this direction.");
  }
  if (field.includes("business") || field.includes("econom") || field.includes("marketing")) {
    const v = (dims.enterprising + dims.conventional) / 2;
    score += v * 20;
    if (v > 0.5) reasons.push("Enterprising and structured profile fits business programs.");
  }
  if (field.includes("engineer")) {
    const v = (dims.realistic + dims.analytical + dims.practical) / 3;
    score += v * 22;
    if (v > 0.5) reasons.push("Engineering fits your realistic and analytical profile.");
  }

  if (reasons.length === 0) reasons.push("Your profile has some overlap with this program; check requirements.");

  score = Math.max(0, Math.min(100, Math.round(score)));
  const level: "high" | "medium" | "low" =
    score >= 70 ? "high" : score >= 45 ? "medium" : "low";

  return { programId: program.id, score, level, reasons };
}
