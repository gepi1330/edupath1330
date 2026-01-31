import type { DiagnosticDimensions, DiagnosticAnswer } from "@/lib/types";

const DIMENSION_KEYS = [
  "scientific",
  "artistic",
  "social",
  "enterprising",
  "conventional",
  "realistic",
  "analytical",
  "creative",
  "practical",
] as const;

const EMPTY_DIMENSIONS: DiagnosticDimensions = {
  scientific: 0,
  artistic: 0,
  social: 0,
  enterprising: 0,
  conventional: 0,
  realistic: 0,
  analytical: 0,
  creative: 0,
  practical: 0,
};

// Question id -> { dimension, weight }
const QUESTION_MAP: Record<string, { dimension: keyof DiagnosticDimensions; weight: number }[]> = {
  // Interests
  i1: [{ dimension: "scientific", weight: 1 }],
  i2: [{ dimension: "artistic", weight: 1 }],
  i3: [{ dimension: "social", weight: 1 }],
  i4: [{ dimension: "enterprising", weight: 1 }],
  i5: [{ dimension: "realistic", weight: 1 }],
  i6: [{ dimension: "conventional", weight: 1 }],
  i7: [{ dimension: "analytical", weight: 1 }],
  i8: [{ dimension: "creative", weight: 1 }],
  i9: [{ dimension: "practical", weight: 1 }],
  i10: [
    { dimension: "scientific", weight: 0.5 },
    { dimension: "analytical", weight: 0.5 },
  ],
  // Abilities
  a1: [{ dimension: "analytical", weight: 1 }],
  a2: [{ dimension: "creative", weight: 1 }],
  a3: [{ dimension: "social", weight: 1 }],
  a4: [{ dimension: "practical", weight: 1 }],
  a5: [{ dimension: "realistic", weight: 1 }],
  a6: [{ dimension: "conventional", weight: 1 }],
  a7: [{ dimension: "enterprising", weight: 1 }],
  a8: [{ dimension: "scientific", weight: 1 }],
  a9: [{ dimension: "artistic", weight: 1 }],
  // Thinking style
  t1: [{ dimension: "analytical", weight: 1 }],
  t2: [{ dimension: "creative", weight: 1 }],
  t3: [{ dimension: "practical", weight: 1 }],
  t4: [{ dimension: "social", weight: 1 }],
};

function getAnswerValue(a: DiagnosticAnswer): number {
  if (Array.isArray(a.value)) {
    return a.value.length > 0 ? a.value[0] / Math.max(a.value.length, 1) : 0;
  }
  return a.value;
}

export function computeDimensions(answers: DiagnosticAnswer[]): DiagnosticDimensions {
  const sums: Record<keyof DiagnosticDimensions, number> = { ...EMPTY_DIMENSIONS };
  const counts: Record<keyof DiagnosticDimensions, number> = { ...EMPTY_DIMENSIONS };

  for (const ans of answers) {
    const mapping = QUESTION_MAP[ans.questionId];
    if (!mapping) continue;
    const v = Math.max(0, Math.min(1, getAnswerValue(ans)));
    for (const { dimension, weight } of mapping) {
      sums[dimension] += weight * v;
      counts[dimension] += weight;
    }
  }

  const result = { ...EMPTY_DIMENSIONS };
  for (const k of DIMENSION_KEYS) {
    result[k] = counts[k] > 0 ? Math.round((sums[k] / counts[k]) * 100) / 100 : 0;
  }
  return result;
}

export function getDimensionKeys(): (keyof DiagnosticDimensions)[] {
  return [...DIMENSION_KEYS];
}
