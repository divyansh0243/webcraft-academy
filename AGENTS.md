# AGENTS.md — WebCraft Academy Repository Guide

## Mission
WebCraft Academy is an interactive, production-grade university web engineering platform teaching HTML, CSS, JavaScript, Browser APIs, Full-Stack concepts, Web Security, and university examination preparation—synthesizing all 65 chapters (393 pages) of *Web Development and Security — Extended Edition* into interactive lessons, guided coding labs, visual simulators, an isolated multi-file coding studio, 1,000+ representative practice questions, and 30 progressive projects.

## Architecture Constraints
- **Primary Backend & Database**: Firebase Authentication (Email/Password) + Cloud Firestore Standard Edition (`(default)` database, `nam5` multi-region, `freeTier: true`) + Firebase Hosting (`dist/`). No PostgreSQL dependencies.
- **No-Cost Spark Tier Design**: Runs cleanly on Firebase Spark (no-cost tier) for >=10 concurrent students:
  - Avoid persistent broad `onSnapshot` listeners across catalog collections; cache static curriculum chunks with immutable Vite builds and short HTTP cache headers.
  - Debounce coding workspace cloud saves (2.5s debounce + local IndexedDB/localStorage draft recovery) so typing does not trigger per-keystroke Firestore writes.
  - Cloud Functions and Cloud Storage remain optional Blaze-plan extensions documented in `DEPLOYMENT.md` rather than mandatory dependencies.
- **Security Boundaries**:
  - Student HTML/CSS/JS execution ALWAYS runs inside an `<iframe sandbox="allow-scripts">` WITHOUT `allow-same-origin` (null opaque origin), isolating student code from Firebase Auth IndexedDB tokens, cookies, DOM, and parent origin state.
  - Admin privilege is verified strictly via Firebase Auth Custom Claims (`request.auth.token.admin == true`), NEVER from client-writable Firestore document fields.
  - Security demonstrations use isolated simulated local labs with synthetic data only.

## Repository Layout
- `src/` — React 19 + TypeScript + Vite application
  - `src/design-system/` — CSS tokens, themes (light archival paper / deep graphite), UI primitives
  - `src/lib/firebase/` — Firebase SDK initialization, Auth, Firestore repositories, debounced autosave
  - `src/data/curriculum/` — 24 lazy-loaded curriculum modules (250+ lessons, 16 sections each)
  - `src/data/questions/` — Sharded question bank (1,000+ questions across 20 types)
  - `src/data/projects/` — 30 progressive projects with multi-file starters, milestones, and test specs
  - `src/data/reference/` — Searchable HTML, CSS, JS, and Security Master Reference
  - `src/labs/` — 34 interactive visual laboratories
  - `src/components/studio/` — Multi-file CodeMirror 6 IDE, sandboxed runner, DOM/CSS/JS evaluator, ZIP exporter
  - `src/pages/` — Landing, Dashboard, Roadmap, Lesson Workspace, Playground, Labs, Practice Arena, Exam Center, Reference, Projects, Notes/Bookmarks, Revision/Flashcards, Analytics, Settings, Administration
- `docs/` & Root Specs — Complete engineering, security, database, coverage, and deployment specifications
- `scripts/` — Automated content validation, coverage audit, and load testing scripts
- `tests/` — Unit, integration, sandbox evaluator, accessibility, and concurrent-user tests

## Rules for Contributors & Agents
1. **Verify TypeScript & Build**: Run `npm run typecheck` and `npm run build` after changes.
2. **Validate Curriculum Integrity**: Run `node scripts/validate-content.mjs` to ensure zero duplicate IDs, missing sections, broken examples, or uncovered textbook chapters.
3. **Never Commit Secrets**: `.env.local` and service-account files are gitignored; never embed secrets in frontend code or docs.
4. **Preserve Curriculum Honesty**: Never fabricate previous-year SAU exam papers; label practice questions as representative university preparation and attribute textbook chapters/pages clearly.
