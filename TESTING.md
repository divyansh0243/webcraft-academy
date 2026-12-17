# TESTING.md — Quality Assurance, Automated Verification & Load Testing

## 1. Test Suites
- **Content Coverage & Schema Validator (`scripts/validate-content.mjs`)**:
  - Verifies >= 250 unique interactive lessons, all 16 universal lesson sections non-empty per lesson, zero duplicate IDs, 100% mapping of textbook chapters 1–65, >= 1,000 distinct questions with valid rubrics/answers, >= 30 projects, and valid starter/reference HTML/CSS/JS bundles.
- **Unit & Engine Tests (`npm run test`)**:
  - Vitest unit suites verifying:
    - Guided Coding DOM/CSS/JS evaluator assertions
    - Spaced-repetition interval scheduler (`1, 3, 7, 14, 30` days & SM-2 easing adjustments)
    - Deterministic personalized learning recommender across Crash / Complete / Advanced / Exam modes
    - Exam paper generator & automatic objective grader + weak-topic extraction
    - Security output escaping & sandbox runner message validation
- **Firestore Security Rules Tests (`tests/firestore.rules.test.mjs`)**:
  - Verified syntax compilation via `firebase deploy --only firestore:rules --dry-run` and live rules deployment.
  - Note: Local Java runtime is required for running `@firebase/rules-unit-testing` against the local Firestore Emulator (`firebase emulators:exec`); instructions and full test matrix covering allowed & denied operations for Students, Cross-User isolation, Answer-Key protection, and Admin claims are included in `tests/firestore.rules.test.mjs`.
- **Concurrent-User Load Test (`scripts/load-test-concurrent.mjs`)**:
  - Simulates 10+ concurrent authenticated student sessions against Firebase Auth REST + Firestore REST/hosting endpoints executing realistic study workflows (login, fetch profile, save lesson progress, create/update note, save workspace, load dashboard) and asserts zero cross-user leakage, zero 5xx errors, and p95 latency metrics.
- **Visual & Accessibility QA**:
  - Verified via automated browser inspection across `1440px`, `1280px`, `1024px`, `768px`, `390px`, `320px` in both Light and Dark themes for alignment, overflow, keyboard navigation (`:focus-visible`), and empty/loading/error states.
