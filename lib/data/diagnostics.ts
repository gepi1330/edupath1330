export type DiagnosticQuestion = {
  id: string;
  block: "interests" | "abilities" | "thinking";
  text: string;
  type: "scale" | "multi";
  options?: string[];
};

export const DIAGNOSTIC_BLOCKS = [
  { id: "interests", title: "Interests", description: "What do you enjoy?" },
  { id: "abilities", title: "Abilities", description: "What are you good at?" },
  { id: "thinking", title: "Thinking style", description: "How do you prefer to work?" },
] as const;

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  { id: "i1", block: "interests", text: "I enjoy understanding how things work (science, systems).", type: "scale" },
  { id: "i2", block: "interests", text: "I enjoy creating or appreciating art and design.", type: "scale" },
  { id: "i3", block: "interests", text: "I enjoy helping and working with people.", type: "scale" },
  { id: "i4", block: "interests", text: "I enjoy leading, persuading, or organizing.", type: "scale" },
  { id: "i5", block: "interests", text: "I enjoy working with my hands or with tools.", type: "scale" },
  { id: "i6", block: "interests", text: "I enjoy order, data, and clear procedures.", type: "scale" },
  { id: "i7", block: "interests", text: "I enjoy analyzing and solving logical problems.", type: "scale" },
  { id: "i8", block: "interests", text: "I enjoy coming up with new ideas and solutions.", type: "scale" },
  { id: "i9", block: "interests", text: "I enjoy turning ideas into real results.", type: "scale" },
  { id: "i10", block: "interests", text: "I enjoy working with data and numbers.", type: "scale" },
  { id: "a1", block: "abilities", text: "I am good at logical reasoning and analysis.", type: "scale" },
  { id: "a2", block: "abilities", text: "I am good at creative thinking and imagination.", type: "scale" },
  { id: "a3", block: "abilities", text: "I am good at understanding and supporting others.", type: "scale" },
  { id: "a4", block: "abilities", text: "I am good at practical problem-solving.", type: "scale" },
  { id: "a5", block: "abilities", text: "I am good at technical or mechanical tasks.", type: "scale" },
  { id: "a6", block: "abilities", text: "I am good at organizing and following procedures.", type: "scale" },
  { id: "a7", block: "abilities", text: "I am good at taking initiative and leading.", type: "scale" },
  { id: "a8", block: "abilities", text: "I am good at science and research.", type: "scale" },
  { id: "a9", block: "abilities", text: "I am good at artistic or design work.", type: "scale" },
  { id: "t1", block: "thinking", text: "I prefer to base decisions on data and logic.", type: "scale" },
  { id: "t2", block: "thinking", text: "I prefer to explore new ideas and possibilities.", type: "scale" },
  { id: "t3", block: "thinking", text: "I prefer to focus on what works in practice.", type: "scale" },
  { id: "t4", block: "thinking", text: "I prefer to consider people and teamwork.", type: "scale" },
];
