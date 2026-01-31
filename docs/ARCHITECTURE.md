# EduPath AI — System Architecture

## Overview

EduPath AI is a three-tier web application: **Frontend** (Next.js App Router), **Backend** (Next.js API Routes + server logic), and **AI Module** (rule-based + explainable recommendation engine with conversational agent).

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT (Browser)                               │
│  Next.js React App · Dashboard UI · Step-by-step flows · Chat interface  │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        NEXT.JS APPLICATION LAYER                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │ API Routes   │  │ Server       │  │ AI Service   │  │ Data Access  │ │
│  │ /api/*       │  │ Actions      │  │ (in-process) │  │ (JSON/DB)    │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         PERSISTENCE LAYER                                │
│  Session/Profile Store · University Catalog · Roadmaps · Decision History│
│  (File-based JSON or SQLite for MVP; PostgreSQL-ready for scale)         │
└─────────────────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

- **Framework**: Next.js 14+ (App Router), React 18, TypeScript.
- **Styling**: Tailwind CSS — minimalist, stress-reducing palette (soft blues, greens, neutral grays).
- **Structure**:
  - `/app` — App Router pages: `(dashboard)`, `career`, `universities`, `roadmap`, `chat`.
  - `/components` — Reusable UI: `DiagnosticsWizard`, `ProfileCard`, `MentorChat`, `UniversityCatalog`, `RoadmapTimeline`, `Checklist`.
  - `/lib` — Client-side state (React Context / Zustand), API client, types.
- **UX principles**: One primary action per screen, clear progress indicators, optional “What if?” and stress-assistant entry points.

## Backend Architecture

- **API surface**: REST over Next.js Route Handlers (`/app/api/...`).
- **Key endpoints**:
  - `POST /api/diagnostics` — Submit diagnostic answers; returns computed dimensions.
  - `POST /api/profile` — Create/update student profile from diagnostics + preferences.
  - `GET/POST /api/recommendations` — Get career scenarios with explanations; optional filters.
  - `GET/POST /api/mentor` — Conversational turn (message in, reply + suggestions out).
  - `GET /api/universities`, `GET /api/programs` — Catalog and filters.
  - `POST /api/match` — Match profile to programs; returns admission chance scores.
  - `GET/POST /api/roadmap` — Generate/update personalized roadmap.
  - `GET/POST /api/favorites` — Save universities/programs.
- **Persistence**: MVP uses in-memory + JSON file store; schema designed for easy swap to SQLite/PostgreSQL.

## AI Module Architecture

- **Location**: Server-side only (`/lib/ai/`), invoked from API routes.
- **Components**:
  1. **Diagnostics engine**: Maps answers to dimensions (interests, abilities, thinking style); normalized scores 0–1.
  2. **Profile builder**: Aggregates dimensions + explicit preferences into a structured `StudentProfile`.
  3. **Recommendation engine**: Rule-based matcher (profile ↔ career archetypes) + scoring; outputs 5–10 scenarios with **explanations** (which traits/dimensions drove each recommendation).
  4. **Conversational mentor**: Stateful dialogue manager; rule-based responses for priorities, doubts, “what if”; optional LLM integration point for natural language.
- **Explainability**: Every recommendation includes `reasoning: string[]` and optional `weightedFactors` so the student sees *why* each scenario fits.

## Data Flow (High Level)

1. **Student** completes diagnostics → **API** computes dimensions → **Profile** created/updated.
2. **Recommendations** API uses profile + catalog → **AI** returns scenarios + explanations.
3. **Mentor** API receives message + current profile/goals → **AI** returns reply and suggested next steps.
4. **Match** API: profile + selected programs → **AI** returns admission chance and fit reasons.
5. **Roadmap** API: profile + target programs + deadlines → **Backend** generates timeline and checklists; **AI** can adjust plan when goals change.

## Security & Consent

- Parent/counselor view: gated by consent flag in profile; separate read-only view of roadmap and progress.
- No real PII in MVP; session/localStorage for demo; auth-ready (NextAuth/session) for production.

## Scalability

- Stateless API; profile and history in store/DB.
- AI module is synchronous in-process; for scale, recommendation and mentor can be moved to queue + worker or external LLM API.
- University catalog: static or CMS-backed; cache-friendly.
