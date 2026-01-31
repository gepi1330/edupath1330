import type {
  DiagnosticDimensions,
  StudentProfile,
  CareerScenario,
  RecommendationResult,
} from "@/lib/types";

const ARCHETYPES: CareerScenario[] = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    description: "Work with data to find patterns and support decisions. Strong fit for analytical and scientific interests.",
    idealDimensions: { analytical: 0.8, scientific: 0.7, conventional: 0.5 },
    tags: ["data", "analytics", "business"],
    samplePrograms: ["Applied Mathematics", "Data Science", "Business Analytics"],
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    description: "Design and build software systems. Fits realistic, analytical, and practical thinking.",
    idealDimensions: { realistic: 0.8, analytical: 0.8, practical: 0.7 },
    tags: ["tech", "programming", "systems"],
    samplePrograms: ["Computer Science", "Software Engineering", "Informatics"],
  },
  {
    id: "clinical-psychologist",
    title: "Clinical Psychologist",
    description: "Help people with mental health and behavior. Strong social and scientific fit.",
    idealDimensions: { social: 0.9, scientific: 0.7, analytical: 0.6 },
    tags: ["helping", "psychology", "health"],
    samplePrograms: ["Psychology", "Clinical Psychology", "Counseling"],
  },
  {
    id: "product-designer",
    title: "Product / UX Designer",
    description: "Create user-centered products and experiences. Fits creative and practical minds.",
    idealDimensions: { creative: 0.9, artistic: 0.7, practical: 0.6 },
    tags: ["design", "UX", "creativity"],
    samplePrograms: ["Design", "Human-Computer Interaction", "Digital Product Design"],
  },
  {
    id: "marketing-manager",
    title: "Marketing / Brand Manager",
    description: "Develop strategies and campaigns. Fits enterprising and creative profiles.",
    idealDimensions: { enterprising: 0.8, creative: 0.7, social: 0.5 },
    tags: ["marketing", "business", "communication"],
    samplePrograms: ["Marketing", "Advertising", "Communications"],
  },
  {
    id: "mechanical-engineer",
    title: "Mechanical Engineer",
    description: "Design and improve machines and systems. Strong realistic and analytical fit.",
    idealDimensions: { realistic: 0.9, analytical: 0.8, practical: 0.8 },
    tags: ["engineering", "mechanics", "design"],
    samplePrograms: ["Mechanical Engineering", "Mechatronics", "Industrial Design"],
  },
  {
    id: "teacher-educator",
    title: "Teacher / Educator",
    description: "Teach and support learning. Fits social and conventional dimensions.",
    idealDimensions: { social: 0.9, conventional: 0.6, artistic: 0.4 },
    tags: ["education", "helping", "communication"],
    samplePrograms: ["Pedagogy", "Education", "Subject Teaching"],
  },
  {
    id: "research-scientist",
    title: "Research Scientist",
    description: "Conduct research in natural or social sciences. Fits scientific and analytical.",
    idealDimensions: { scientific: 0.9, analytical: 0.9, conventional: 0.4 },
    tags: ["research", "science", "academia"],
    samplePrograms: ["Physics", "Biology", "Chemistry", "Sociology"],
  },
  {
    id: "finance-analyst",
    title: "Finance / Investment Analyst",
    description: "Analyze markets and support financial decisions. Fits conventional and enterprising.",
    idealDimensions: { conventional: 0.8, analytical: 0.8, enterprising: 0.6 },
    tags: ["finance", "business", "analytics"],
    samplePrograms: ["Finance", "Economics", "Accounting"],
  },
  {
    id: "social-worker",
    title: "Social Worker",
    description: "Support vulnerable groups and communities. Strong social and practical fit.",
    idealDimensions: { social: 0.95, practical: 0.7, artistic: 0.3 },
    tags: ["helping", "community", "policy"],
    samplePrograms: ["Social Work", "Sociology", "Public Administration"],
  },
];

function cosineSimilarity(
  profile: DiagnosticDimensions,
  ideal: Partial<DiagnosticDimensions>
): number {
  const keys = Object.keys(ideal) as (keyof DiagnosticDimensions)[];
  if (keys.length === 0) return 0;
  let dot = 0,
    normA = 0,
    normB = 0;
  for (const k of keys) {
    const a = profile[k] ?? 0;
    const b = ideal[k] ?? 0;
    dot += a * b;
    normA += a * a;
    normB += b * b;
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function buildReasoning(
  profile: DiagnosticDimensions,
  scenario: CareerScenario,
  factors: { dimension: keyof DiagnosticDimensions; contribution: number }[]
): string[] {
  const lines: string[] = [];
  const sorted = [...factors].sort((a, b) => b.contribution - a.contribution).slice(0, 4);
  const labels: Record<string, string> = {
    scientific: "Interest in science",
    artistic: "Artistic interest",
    social: "Social and helping orientation",
    enterprising: "Enterprising and leadership",
    conventional: "Structured and organized work",
    realistic: "Hands-on and technical",
    analytical: "Analytical thinking",
    creative: "Creativity",
    practical: "Practical problem-solving",
  };
  for (const { dimension, contribution } of sorted) {
    if (contribution > 0.1) {
      const val = profile[dimension] ?? 0;
      lines.push(
        `${labels[dimension] ?? dimension} (${Math.round(val * 100)}%) aligns well with this path.`
      );
    }
  }
  if (lines.length === 0) lines.push("Your profile shows relevant strengths for this direction.");
  return lines;
}

export function getRecommendations(
  profile: StudentProfile,
  limit = 8
): RecommendationResult[] {
  const dims = profile.dimensions;
  const results: RecommendationResult[] = [];

  for (const scenario of ARCHETYPES) {
    const ideal = scenario.idealDimensions;
    const score = cosineSimilarity(dims, ideal);
    const weightedFactors = (Object.keys(ideal) as (keyof DiagnosticDimensions)[]).map((d) => ({
      dimension: d,
      contribution: (dims[d] ?? 0) * (ideal[d] ?? 0),
    }));
    const reasoning = buildReasoning(dims, scenario, weightedFactors);
    results.push({ scenario, score, reasoning, weightedFactors });
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export function getArchetypes(): CareerScenario[] {
  return ARCHETYPES;
}
