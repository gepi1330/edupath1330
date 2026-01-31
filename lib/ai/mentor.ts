import type { StudentProfile, MentorMessage } from "@/lib/types";

type Intent =
  | "doubt"
  | "change_priority"
  | "what_if"
  | "stress"
  | "clarify"
  | "next_step"
  | "greeting"
  | "unknown";

function detectIntent(message: string): Intent {
  const lower = message.toLowerCase().trim();
  if (lower.length < 2) return "unknown";
  if (/hi|hello|hey|start|привет/.test(lower)) return "greeting";
  if (/doub|unsure|not sure|сомнен|не уверен|between|или|or/.test(lower)) return "doubt";
  if (/priorit|meaning|income|salary|важн|приоритет/.test(lower)) return "change_priority";
  if (/what if|если бы|simulat|сценар/.test(lower)) return "what_if";
  if (/stress|anxious|worr|тревог|стресс|calm/.test(lower)) return "stress";
  if (/why|how|what|explain|почему|как|что/.test(lower)) return "clarify";
  if (/next|step|roadmap|plan|дальше|план/.test(lower)) return "next_step";
  return "unknown";
}

function getTopDimensions(profile: StudentProfile, n = 2): string[] {
  const entries = Object.entries(profile.dimensions) as [keyof StudentProfile["dimensions"], number][];
  entries.sort((a, b) => b[1] - a[1]);
  const labels: Record<string, string> = {
    scientific: "science",
    artistic: "arts",
    social: "helping people",
    enterprising: "leadership",
    conventional: "structure",
    realistic: "hands-on work",
    analytical: "analysis",
    creative: "creativity",
    practical: "practical solutions",
  };
  return entries.slice(0, n).map(([k]) => labels[k] ?? k);
}

export function getMentorReply(
  userMessage: string,
  profile: StudentProfile | null
): { content: string; suggestions: string[] } {
  const intent = detectIntent(userMessage);
  const topDims = profile ? getTopDimensions(profile) : ["your interests"];

  switch (intent) {
    case "greeting":
      return {
        content: `Hello! I'm here to help you with career and admission choices. You can ask me about your recommendations, priorities, or next steps. What's on your mind?`,
        suggestions: ["I have doubts about my options", "What should I do next?", "Explain my recommendations"],
      };
    case "doubt":
      return {
        content: `It's normal to have doubts. Your profile shows strength in ${topDims.join(" and ")}. Try adjusting your "Meaning vs. income" and other priorities on your Profile — your recommendations will update. You can also compare programs side by side in Universities.`,
        suggestions: ["Adjust my priorities", "Compare programs", "See my roadmap"],
      };
    case "change_priority":
      return {
        content: `You can change what matters most on your Career → Profile page. Move the sliders (e.g. Meaning vs. income, workload). Your career recommendations will refresh automatically so you see options that fit your new priorities.`,
        suggestions: ["Open my profile", "See recommendations", "Talk about stress"],
      };
    case "what_if":
      return {
        content: `You can try "What if?" from your Roadmap or Universities. Add or remove a target program and regenerate your plan to see how deadlines and steps change. Your saved favorites stay the same.`,
        suggestions: ["Open roadmap", "Compare programs", "See favorites"],
      };
    case "stress":
      return {
        content: `Take a short break if you need it. Your progress is saved. When you're ready, we can go step by step: first your profile, then recommendations, then programs and roadmap. You're not alone in this.`,
        suggestions: ["Continue to recommendations", "Open my roadmap", "Take a break"],
      };
    case "clarify":
      return {
        content: `Each recommendation has a "Why this fits you" section — it explains which parts of your profile (e.g. ${topDims.join(", ")}) match that career. Admission chance on program pages is based on how your profile aligns with requirements.`,
        suggestions: ["See my recommendations", "Open universities", "Talk to me more"],
      };
    case "next_step":
      return {
        content: `A good order: 1) Complete diagnostics and confirm your profile. 2) Review your career scenarios. 3) Search universities and add favorites. 4) Generate your roadmap and tick off steps. I can help at any step.`,
        suggestions: ["Open roadmap", "See recommendations", "Search universities"],
      };
    default:
      return {
        content: `I'm not sure I caught that. You can ask: "I have doubts", "How do I change priorities?", "What's my next step?", or "I'm stressed." I'll guide you.`,
        suggestions: ["I have doubts", "Change priorities", "What's next?"],
      };
  }
}
