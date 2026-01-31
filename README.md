# EduPath AI

Unified digital platform for **career guidance** and **university admission preparation**. From self-discovery to a clear admission plan.

## Features

- **Module 1 — AI Career Guidance**: Interactive diagnostics (interests, abilities, thinking style), AI-based student profile, 5–10 career scenarios with **explainable** fit, conversational AI mentor.
- **Module 2 — Universities & Programs**: Catalog, search, comparison, AI-based matching and **admission chance** (color-coded), favorites.
- **Module 3 — Admission Planning**: Personalized roadmap, timeline of exams and deadlines, checklists, dynamic updates when goals change.

## Tech stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS.
- **Backend**: Next.js API Routes (`/api/*`).
- **AI**: Rule-based diagnostics, profile, recommendations (explainable), mentor, and admission match.

## Repository structure

```
nis/
├── app/
│   ├── api/           # API routes (diagnostics, profile, recommendations, mentor, universities, programs, match, roadmap)
│   ├── career/        # Career hub, diagnostics, profile, recommendations
│   ├── universities/  # Catalog, program detail (program?id=)
│   ├── roadmap/       # Admission roadmap
│   ├── mentor/        # AI mentor chat
│   ├── dashboard/     # Dashboard
│   ├── layout.tsx
│   ├── page.tsx       # Landing
│   └── globals.css
├── components/        # DiagnosticsWizard, ProfileCard, RecommendationCard, MentorChat, LayoutClient
├── lib/
│   ├── ai/            # dimensions, recommendations, mentor, match, roadmap
│   ├── data/          # universities, diagnostics questions
│   ├── store.ts       # Zustand store
│   └── types.ts
├── docs/              # ARCHITECTURE, USER_FLOW, AI_LOGIC, DEMO_SCENARIO, MVP_VS_FUTURE
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/diagnostics | Submit answers, get dimension scores |
| POST | /api/profile | Create/update student profile |
| POST | /api/recommendations | Get career scenarios with explanations |
| POST | /api/mentor | Send message, get reply and suggestions |
| GET | /api/universities | List universities |
| GET | /api/programs | List programs (optional ?universityId, ?field) |
| POST | /api/match | Get admission chance for profile + program(s) |
| POST | /api/roadmap | Generate or update roadmap |

## Demo

1. **Landing** → Start your path.
2. **Career → Diagnostics**: Complete one or more blocks (Interests, Abilities, Thinking).
3. **Career → Profile**: View AI profile, adjust priorities.
4. **Career → Recommendations**: See 5–10 scenarios; click "Why this fits you" (explainable AI).
5. **Mentor**: Ask "I have doubts" or "What should I do next?" — get suggestions.
6. **Universities**: Search, view admission chance, add favorites.
7. **Roadmap**: Generate plan, tick steps, see timeline.

Use **Load demo profile** on Profile or Recommendations to skip diagnostics and see recommendations and matching.

## Docs

- `docs/ARCHITECTURE.md` — System architecture (frontend, backend, AI).
- `docs/USER_FLOW.md` — User flow and page structure.
- `docs/AI_LOGIC.md` — AI logic (diagnostics, recommendations, mentor, explainability).
- `docs/DEMO_SCENARIO.md` — 5-minute demo script.
- `docs/MVP_VS_FUTURE.md` — MVP vs future extensions.

## License

Hackathon prototype. No production warranty.