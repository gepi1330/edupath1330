# EduPath AI — AI Logic (Explainable Recommendations & Mentor)

## 1. Diagnostics Engine

**Input**: Student answers to three blocks of questions.

**Blocks**:
- **Interests**: e.g. “I enjoy…” (sciences, arts, helping people, building things, data, nature, …) — multi-select or scale.
- **Abilities**: self-assessment or short tasks (e.g. “I’m good at…”, “I prefer working…”).
- **Thinking style**: analytical / creative / practical / social (Holland-like dimensions).

**Output**: Vector of dimension scores in [0, 1], e.g.:

```ts
type DiagnosticDimensions = {
  scientific: number;    // 0..1
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
  realistic: number;
  analytical: number;
  creative: number;
  practical: number;
};
```

**Algorithm (pseudocode)**:
- Each question is mapped to one or more dimensions with weights.
- For each dimension: `score = sum(weight * answer) / sum(weight)` normalized to [0,1].
- No LLM required; fully deterministic and explainable.

---

## 2. Profile Builder

**Input**: Diagnostic dimensions + optional explicit preferences (salary vs. meaning, location, workload).

**Output**: `StudentProfile` — same dimensions + preferences + optional “priority overrides” (e.g. “I care most about social impact”).

**Logic**: Merge dimensions with overrides; normalize so that top priorities are emphasized in matching.

---

## 3. Recommendation Engine (Explainable)

**Input**: `StudentProfile`, optional filters (field, region).

**Archetypes**: Predefined career scenarios (e.g. “Software Engineer”, “Clinical Psychologist”, “Data Analyst”) each with:
- Ideal dimension ranges or weights.
- Short description, sample programs, tags.

**Algorithm**:
1. For each archetype, compute **fit score** = weighted distance between profile dimensions and archetype ideal (e.g. cosine similarity or weighted L2).
2. Sort by score; take top 5–10.
3. For each recommended scenario, compute **explanation**:
   - Which dimensions contributed positively (e.g. “High analytical and realistic fit well with Engineering”).
   - Which dimensions were neutral or low (e.g. “Your social score is moderate; this path has some teamwork”).
4. Return list of `{ scenario, score, reasoning: string[], weightedFactors }`.

**Explainability**: Every recommendation includes a human-readable `reasoning` array and optional `weightedFactors` so the student sees *why*.

---

## 4. Admission Chance (Matching)

**Input**: Student profile (grades, region, chosen exam scores if any) + program requirements (min scores, subjects, quota).

**Logic**:
- Rule-based: compare profile to requirements; output “high / medium / low” or 0–100 score.
- Factors: grade match, subject match, regional preference, competition level (if data available).

**Output**: Score + color (e.g. green / yellow / red) + short text (“Your profile aligns well with…” or “Consider strengthening…”).

---

## 5. Conversational Mentor

**State**: Current profile, last topic (recommendations / roadmap / stress / general), last N messages.

**Input**: User message (text).

**Behavior**:
- **Rule-based (MVP)**: Intent detection (keywords or simple classifier) → predefined replies and suggested actions.
  - Intents: “doubt”, “change_priority”, “what_if”, “stress”, “clarify”, “next_step”.
  - Replies: templates parameterized by profile (e.g. “Given your interest in X, you might…”).
- **Suggestions**: Always offer 1–3 short options (e.g. “Adjust my priorities”, “See programs for Data Analyst”, “Take a short break”).
- **Optional LLM**: Replace or augment intent+reply with one LLM call; keep same output shape (reply + suggestions) and add disclaimer if needed.

**Explainability**: Mentor can explicitly say “Based on your high analytical score…” when giving advice.

---

## 6. Roadmap Generator

**Input**: Target programs, exam dates, deadlines (from catalog), student’s current progress.

**Logic**: Sort deadlines; build timeline (exams → applications → documents); generate checklist items; if “what if” scenario, recalc with new targets.

**Output**: Ordered list of steps with dates and completion flags; dynamic update when goals change.

---

## Diagram (High Level)

```
[Diagnostics Answers] ──► [Dimension Scores] ──► [Student Profile]
                                                       │
[Recommendations] ◄── [Archetype Match + Explain] ◄────┘
[Admission Chance] ◄── [Profile vs Program Rules]
[Mentor Reply]     ◄── [Intent + Profile + Rules/Templates]
[Roadmap]          ◄── [Goals + Deadlines + Checklist Rules]
```

All of the above are designed to be **implementable without an external LLM** for the MVP, with clear extension points for LLM-based natural language later.
