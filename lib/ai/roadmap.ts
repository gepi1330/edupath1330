import type { Roadmap, RoadmapStep, Program } from "@/lib/types";

const DEFAULT_DEADLINES = {
  examRegistration: "2025-09-01",
  examPeriod: "2025-06-01",
  applicationStart: "2025-06-20",
  applicationDeadline: "2025-07-25",
  documentsDeadline: "2025-08-01",
};

export function generateRoadmap(
  profileId: string,
  targetProgramIds: string[],
  programs: Program[]
): Roadmap {
  const steps: RoadmapStep[] = [];
  const programIds = targetProgramIds.length ? targetProgramIds : programs.slice(0, 2).map((p) => p.id);

  steps.push(
    { id: "1", title: "Register for exams", dueDate: DEFAULT_DEADLINES.examRegistration, completed: false, type: "exam" },
    { id: "2", title: "Prepare for exams", dueDate: DEFAULT_DEADLINES.examPeriod, completed: false, type: "action" },
    { id: "3", title: "Take exams", dueDate: DEFAULT_DEADLINES.examPeriod, completed: false, type: "exam" },
    { id: "4", title: "Applications open", dueDate: DEFAULT_DEADLINES.applicationStart, completed: false, type: "deadline" },
    { id: "5", title: "Submit applications", dueDate: DEFAULT_DEADLINES.applicationDeadline, completed: false, type: "deadline" },
    { id: "6", title: "Submit documents", dueDate: DEFAULT_DEADLINES.documentsDeadline, completed: false, type: "document" }
  );

  return {
    id: `roadmap-${profileId}-${Date.now()}`,
    profileId,
    targetProgramIds: programIds,
    steps,
    generatedAt: new Date().toISOString(),
  };
}
