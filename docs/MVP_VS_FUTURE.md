# EduPath AI — MVP vs Future Extensions

## MVP (Hackathon Deliverable)

| Area | In scope |
|------|----------|
| **Career** | Full diagnostics (3 blocks), profile with dimensions and priority sliders, 5–10 recommendations with **explanations** (reasoning text), conversational mentor (rule-based, with suggestions). |
| **Universities** | Catalog (universities + programs + requirements), search/filter, AI-based matching and **admission chance** (color-coded), favorites, basic compare. |
| **Roadmap** | One-click generation of personalized roadmap, timeline of exams/deadlines, checklists, progress tracking, **dynamic update** when goals change (e.g. “What if?”). |
| **UX** | Dashboard, step-by-step navigation, minimalist stress-reducing UI, one primary CTA per screen. |
| **Tech** | Next.js (App Router), API routes, persistent profile/roadmap/favorites (session + JSON or SQLite), explainable rule-based AI. |

## Future Extensions (Post–Hackathon)

| Feature | Description |
|---------|-------------|
| **LLM mentor** | Replace or augment rule-based mentor with LLM for natural dialogue; keep same output shape (reply + suggestions) and explainability hooks. |
| **Real university data** | Integrate official admission APIs or CMS; regional quotas, passing scores, live updates. |
| **Stress assistant** | Dedicated flow: short exercises, breathing, reframing; optional after diagnostics. |
| **“What if?” simulation** | Full scenario comparison: “If I aim for University B, my roadmap shifts like this” with side-by-side. |
| **Decision history** | Log interest and priority changes over time; show “Your path evolution” to student/counselor. |
| **Parent/counselor view** | Consent-gated read-only dashboard (progress, roadmap, favorites); separate route and role. |
| **Auth & multi-device** | Real auth (NextAuth); sync profile and roadmap across devices. |
| **Scalable backend** | PostgreSQL, queue for AI jobs, optional external recommendation service. |

## Criteria Mapping (Hackathon)

- **Unified platform** → One product covering career + universities + roadmap.
- **Conscious choice** → Diagnostics + profile + explainable recommendations.
- **Scalable guidance** → Mentor + self-service flows.
- **Reuse of tests** → Profile and dimensions persist; recommendations and roadmap reuse them.
- **Clear admission plan** → Roadmap with timeline and checklists; dynamic updates.
- **Transparency** → Explainable AI (reasoning per recommendation), admission chance with short reasons.
- **Stress reduction** → Calm UI, step-by-step, optional stress-assistant entry point (advanced).
