# EduPath AI — Repository Structure

```
nis/
├── app/
│   ├── api/
│   │   ├── diagnostics/route.ts   # POST: submit answers → dimension scores
│   │   ├── profile/route.ts       # POST: create/update student profile
│   │   ├── recommendations/route.ts # POST: get career scenarios + explanations
│   │   ├── mentor/route.ts        # POST: conversational turn (message → reply + suggestions)
│   │   ├── universities/route.ts  # GET: list universities
│   │   ├── programs/route.ts      # GET: list programs (?universityId, ?field)
│   │   ├── match/route.ts         # POST: admission chance (profile + program)
│   │   └── roadmap/route.ts      # POST: generate/update roadmap
│   ├── career/
│   │   ├── page.tsx               # Career hub (links to diagnostics, profile, recommendations)
│   │   ├── diagnostics/page.tsx   # Step-by-step diagnostics wizard
│   │   ├── profile/page.tsx       # View/edit AI profile, priorities
│   │   └── recommendations/page.tsx # 5–10 career scenarios with explainable fit
│   ├── universities/
│   │   ├── page.tsx               # Catalog, search, filters, match badges, favorites
│   │   └── program/page.tsx       # Program detail (?id=), admission chance, favorite
│   ├── roadmap/page.tsx           # Generate roadmap, timeline, checklists
│   ├── mentor/page.tsx            # AI mentor chat
│   ├── dashboard/page.tsx          # Progress summary, next step CTA
│   ├── layout.tsx                 # Root layout, header nav
│   ├── page.tsx                   # Landing, CTA to start path
│   └── globals.css                # Tailwind, CSS variables
├── components/
│   ├── LayoutClient.tsx          # Header nav, layout wrapper (client)
│   ├── DiagnosticsWizard.tsx      # 3-block diagnostics, progress, submit
│   ├── ProfileCard.tsx            # Dimension bars, priority sliders
│   ├── RecommendationCard.tsx     # Scenario card, "Why this fits you" (explainable)
│   └── MentorChat.tsx             # Chat UI, send, suggestions
├── lib/
│   ├── types.ts                  # DiagnosticDimensions, StudentProfile, CareerScenario, etc.
│   ├── store.ts                  # Zustand store (profile, recommendations, roadmap, favorites, mentor)
│   ├── ai/
│   │   ├── dimensions.ts          # computeDimensions(answers)
│   │   ├── recommendations.ts    # getRecommendations(profile), archetypes, explainable scoring
│   │   ├── mentor.ts             # getMentorReply(message, profile), intent + suggestions
│   │   ├── match.ts              # computeAdmissionChance(profile, program)
│   │   └── roadmap.ts            # generateRoadmap(profileId, targetProgramIds, programs)
│   └── data/
│       ├── diagnostics.ts        # DIAGNOSTIC_BLOCKS, DIAGNOSTIC_QUESTIONS
│       └── universities.ts       # UNIVERSITIES, PROGRAMS (catalog)
├── docs/
│   ├── ARCHITECTURE.md            # System architecture (frontend, backend, AI)
│   ├── USER_FLOW.md              # User flow, page structure, primary flows
│   ├── AI_LOGIC.md               # AI logic (diagnostics, recommendations, mentor, explainability)
│   ├── DEMO_SCENARIO.md          # 5-minute demo script
│   ├── MVP_VS_FUTURE.md          # MVP vs future extensions
│   └── REPOSITORY_STRUCTURE.md   # This file
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

## Key entry points

- **Landing**: `app/page.tsx` → CTA "Start your path" → `/career/diagnostics`
- **Career flow**: Diagnostics → Profile → Recommendations (each with one primary CTA)
- **Universities**: Catalog with search/filter, program detail at `/universities/program?id=<id>`
- **Roadmap**: Generate from profile + favorites; toggle steps
- **Mentor**: Chat at `/mentor`; available from recommendations ("Not sure? Talk to mentor")

## Data flow

- **Client state**: Zustand store (`lib/store.ts`) — profile, recommendations, roadmap, favorites, mentor messages. Persistence: in-memory for MVP; extend with localStorage or API persistence.
- **Server**: API routes read/write no DB in MVP; catalog is static (`lib/data/universities.ts`). AI logic is in `lib/ai/*`, invoked from API routes.
