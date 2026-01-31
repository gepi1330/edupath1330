// ─── Diagnostics & Profile ───────────────────────────────────────────────

export type DiagnosticDimensions = {
  scientific: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
  realistic: number;
  analytical: number;
  creative: number;
  practical: number;
};

export type DiagnosticBlock = "interests" | "abilities" | "thinking";

export type DiagnosticAnswer = {
  questionId: string;
  value: number | number[]; // scale 0-1 or multi-select indices
};

export type StudentProfile = {
  id: string;
  dimensions: DiagnosticDimensions;
  preferences: {
    meaningVsIncome: number; // 0 = income, 1 = meaning
    locationFlexibility: number;
    workloadPreference: number; // 0 = relaxed, 1 = intense
  };
  priorityOverrides?: string[]; // e.g. ["social impact", "creativity"]
  updatedAt: string;
};

// ─── Career scenarios (archetypes) ────────────────────────────────────────

export type CareerScenario = {
  id: string;
  title: string;
  description: string;
  idealDimensions: Partial<DiagnosticDimensions>;
  tags: string[];
  samplePrograms: string[];
};

export type RecommendationResult = {
  scenario: CareerScenario;
  score: number;
  reasoning: string[];
  weightedFactors: { dimension: keyof DiagnosticDimensions; contribution: number }[];
};

// ─── Universities & Programs ──────────────────────────────────────────────

export type AdmissionRequirement = {
  examSubjects: string[];
  minScores?: Record<string, number>;
  description: string;
};

export type Program = {
  id: string;
  universityId: string;
  name: string;
  field: string;
  degree: string;
  requirements: AdmissionRequirement;
  duration: string;
  tags: string[];
};

export type University = {
  id: string;
  name: string;
  city: string;
  region: string;
  logo?: string;
  programs: string[]; // program ids
};

export type MatchResult = {
  programId: string;
  score: number; // 0-100
  level: "high" | "medium" | "low";
  reasons: string[];
};

// ─── Roadmap ─────────────────────────────────────────────────────────────

export type RoadmapStep = {
  id: string;
  title: string;
  dueDate?: string;
  completed: boolean;
  type: "exam" | "deadline" | "document" | "action";
};

export type Roadmap = {
  id: string;
  profileId: string;
  targetProgramIds: string[];
  steps: RoadmapStep[];
  generatedAt: string;
};

// ─── Mentor ──────────────────────────────────────────────────────────────

export type MentorMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestions?: string[];
  timestamp: string;
};
