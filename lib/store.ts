import { create } from "zustand";
import type {
  StudentProfile,
  DiagnosticAnswer,
  Roadmap,
  RecommendationResult,
  MentorMessage,
} from "@/lib/types";
import { computeDimensions } from "@/lib/ai/dimensions";

const DEFAULT_PROFILE: StudentProfile = {
  id: "default",
  dimensions: {
    scientific: 0.5,
    artistic: 0.3,
    social: 0.5,
    enterprising: 0.4,
    conventional: 0.5,
    realistic: 0.6,
    analytical: 0.7,
    creative: 0.4,
    practical: 0.6,
  },
  preferences: { meaningVsIncome: 0.6, locationFlexibility: 0.5, workloadPreference: 0.5 },
  updatedAt: new Date().toISOString(),
};

type AppState = {
  profile: StudentProfile | null;
  diagnosticAnswers: DiagnosticAnswer[];
  recommendations: RecommendationResult[];
  roadmap: Roadmap | null;
  favorites: string[]; // program ids
  mentorMessages: MentorMessage[];
  diagnosticsCompleted: boolean;

  setProfile: (p: StudentProfile | null) => void;
  setDiagnosticAnswers: (a: DiagnosticAnswer[]) => void;
  addDiagnosticAnswer: (qId: string, value: number | number[]) => void;
  submitDiagnostics: () => void;
  setRecommendations: (r: RecommendationResult[]) => void;
  setRoadmap: (r: Roadmap | null) => void;
  toggleRoadmapStep: (stepId: string) => void;
  addFavorite: (programId: string) => void;
  removeFavorite: (programId: string) => void;
  addMentorMessage: (role: "user" | "assistant", content: string, suggestions?: string[]) => void;
  resetMentor: () => void;
  loadDemo: () => void;
};

export const useStore = create<AppState>((set, get) => ({
  profile: null,
  diagnosticAnswers: [],
  recommendations: [],
  roadmap: null,
  favorites: [],
  mentorMessages: [],
  diagnosticsCompleted: false,

  setProfile: (p) => set({ profile: p }),

  setDiagnosticAnswers: (a) => set({ diagnosticAnswers: a }),

  addDiagnosticAnswer: (qId, value) => {
    const prev = get().diagnosticAnswers.filter((x) => x.questionId !== qId);
    set({ diagnosticAnswers: [...prev, { questionId: qId, value }] });
  },

  submitDiagnostics: () => {
    const answers = get().diagnosticAnswers;
    const dimensions = computeDimensions(answers);
    const profile: StudentProfile = {
      id: get().profile?.id ?? "default",
      dimensions,
      preferences: get().profile?.preferences ?? DEFAULT_PROFILE.preferences,
      updatedAt: new Date().toISOString(),
    };
    set({
      profile,
      diagnosticsCompleted: true,
    });
  },

  setRecommendations: (r) => set({ recommendations: r }),

  setRoadmap: (r) => set({ roadmap: r }),

  toggleRoadmapStep: (stepId) => {
    const roadmap = get().roadmap;
    if (!roadmap) return;
    const steps = roadmap.steps.map((s) =>
      s.id === stepId ? { ...s, completed: !s.completed } : s
    );
    set({ roadmap: { ...roadmap, steps } });
  },

  addFavorite: (id) =>
    set((s) => ({
      favorites: s.favorites.includes(id) ? s.favorites : [...s.favorites, id],
    })),

  removeFavorite: (id) =>
    set((s) => ({ favorites: s.favorites.filter((x) => x !== id) })),

  addMentorMessage: (role, content, suggestions) =>
    set((s) => ({
      mentorMessages: [
        ...s.mentorMessages,
        { id: `m-${Date.now()}`, role, content, suggestions, timestamp: new Date().toISOString() },
      ],
    })),

  resetMentor: () => set({ mentorMessages: [] }),

  loadDemo: () => {
    set({
      profile: DEFAULT_PROFILE,
      diagnosticsCompleted: true,
      recommendations: [],
      mentorMessages: [],
    });
  },
}));
