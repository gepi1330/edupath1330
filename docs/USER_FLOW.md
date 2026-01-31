# EduPath AI — User Flow & Page Structure

## Global Navigation

- **Dashboard** — Home; progress summary; quick links to Career, Universities, Roadmap, Mentor.
- **Career** — Diagnostics → Profile → Recommendations (with explanations).
- **Universities** — Catalog, search, filters, matching, favorites.
- **Roadmap** — Generated plan, timeline, checklists, “What if?” link.
- **Mentor** — Conversational AI; available from any step.
- **Stress assistant** — Accessible from header or after diagnostics (advanced).

---

## Page Structure & Routes

| Route | Purpose | Key components |
|-------|--------|----------------|
| `/` | Landing / Dashboard | Hero, CTA, progress summary, next steps |
| `/dashboard` | Main hub (post-login) | Summary cards, shortcuts, recent activity |
| `/career` | Career guidance hub | Tabs: Diagnostics \| Profile \| Recommendations |
| `/career/diagnostics` | Step-by-step diagnostics | Wizard (interests → abilities → thinking style) |
| `/career/profile` | View/edit AI profile | ProfileCard, dimensions, edit priorities |
| `/career/recommendations` | Career scenarios | List of 5–10 with explanations, filters |
| `/universities` | Catalog & search | Filters, list, map view (optional) |
| `/universities/program?id=` | Program detail | Requirements, match score, favorite |
| `/universities/compare` | Compare selected | Side-by-side programs, requirements |
| `/roadmap` | Admission plan | Timeline, checklists, “Update plan” |
| `/mentor` | AI mentor chat | Chat UI, suggested replies, link to change priorities |
| `/stress` | Stress-reduction (advanced) | Short exercises, breathing, reframing |

---

## Primary User Flows

### Flow A: First-time — From zero to roadmap

1. **Landing** → “Start your path” → optional short onboarding (grade, region).
2. **Diagnostics** (`/career/diagnostics`): 3 blocks (interests, abilities, thinking style); progress bar; one block at a time; “Save and continue later” supported.
3. **Profile** (`/career/profile`): Auto-generated profile; student can adjust “priority” sliders (e.g. salary vs. meaning); “Confirm” saves.
4. **Recommendations** (`/career/recommendations`): 5–10 scenarios; each card shows **why** it fits (explainable AI); student can “Like” or “Explore”; optional “What if I change X?”.
5. **Universities** (`/universities`): Search/filter by scenario or name; open program → see **admission chance** (color-coded) and requirements; “Add to favorites”.
6. **Roadmap** (`/roadmap`): “Generate my plan” → timeline + checklists; student checks off steps; plan updates if they change goals (dynamic).

### Flow B: Return visit — Continue where left off

1. **Dashboard** shows: “Continue diagnostics” or “View recommendations” or “Next step: submit documents”.
2. Direct links to Mentor, Favorites, Roadmap.

### Flow C: Doubts and “What if?”

1. From **Recommendations** or **Profile**: “Not sure?” → open **Mentor** with context (“I’m unsure about these options”).
2. Mentor asks clarifying questions; student can change priorities in Profile; recommendations refresh.
3. **“What if?”** from Roadmap or Universities: e.g. “What if I aim for University B instead?” → scenario comparison; roadmap can be regenerated.

---

## Step-by-Step Navigation Rules

- One main CTA per screen when possible.
- “Back” and “Save and continue later” always available in wizards.
- Progress: step X of Y + optional substeps (e.g. Diagnostics 2/3).
- After major actions (e.g. “Confirm profile”): clear “Next: See recommendations” (single next step).

---

## Parent / Counselor View (Advanced)

- Gated by consent toggle in profile/settings.
- Read-only dashboard: progress, roadmap, favorite programs (no chat, no editing).
- Route: `/counselor` or `/parent` with token or role.
