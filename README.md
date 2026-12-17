# WebCraft Academy

**Complete Interactive Web Engineering, Security & University Examination Platform**

WebCraft Academy transforms all 65 chapters (393 pages) of *Web Development and Security — Extended Edition* into a multi-user, interactive educational studio built for B.Tech Computer Science and Engineering mastery across HTML, CSS, JavaScript, Browser APIs, Full-Stack engineering, and Web Security.

## Highlights
- **260 Substantive Interactive Lessons** across 24 Modules & 5 Tracks (A–E), every lesson formatted with the **16-Section Universal Structure**, live runnable examples, and exact textbook chapter/page citations.
- **Multi-File CodeMirror 6 Studio** with null-origin `<iframe sandbox="allow-scripts">` execution isolation, live preview, virtual console, infinite-loop guard, ZIP project download, and debounced Firebase cloud autosave.
- **Guided Coding System** using semantic DOM assertions, computed style checks, and JS behavioral tests with 4-tier progressive hints.
- **34 Interactive Visual Laboratories** (Box Model, Specificity & Cascade, Flexbox, Grid, Positioning/Stacking, Event Loop, Closures, Promises, Event Bubbling/Capturing, Request-Response Pipeline, etc.).
- **1,050+ Representative Practice Questions & Timed Exam Engine** supporting 20 question types, configurable 30/50/70-mark/Practical/Viva papers, automatic grading, and topic diagnostics.
- **30 Progressive Projects** (Beginner, Intermediate, Advanced) with milestones, automated verification, checklists, and export.
- **Spaced-Repetition Flashcards & Notes** synced per authenticated student in Cloud Firestore.

## Technology Stack
- **Frontend**: React 19, TypeScript, Vite, React Router, CodeMirror 6, Lucide Icons, JSZip
- **Backend / Database / Auth / Hosting**: Firebase Authentication (Email/Password), Cloud Firestore Standard Edition (`asia-south2`), Firebase Hosting (Spark no-cost plan compatible)
- **Testing & QA**: Vitest, Node test runner, automated content-coverage validator, concurrent-user load tester

## Quick Start
```bash
npm install
cp .env.example .env.local
# Populate VITE_FIREBASE_* keys (from `npx -y firebase-tools@latest apps:sdkconfig WEB <APP_ID>`)
npm run dev
```

See [DEPLOYMENT.md](DEPLOYMENT.md), [SOURCE_COVERAGE.md](SOURCE_COVERAGE.md), [SECURITY.md](SECURITY.md), and [TESTING.md](TESTING.md) for complete setup, coverage, security, and verification details.

## License
Released under the [MIT License](LICENSE).
