# DATABASE_SCHEMA.md — Cloud Firestore Relational Model

Target Database: `(default)` — **Cloud Firestore Standard Edition**, Location: `nam5` (multi-region, Spark `freeTier: true`).

## 1. Collection Hierarchy

### Public Catalog Collections (Admin-Write, Public/Student-Read)
Used for dynamic admin curriculum additions, overrides, and live announcements:
- `courses/{courseId}` — Track definitions (`track-a`..`track-e`, title, priority, order)
- `modules/{moduleId}` — Module metadata (`m01`..`m24`, trackId, bookChapters, estimatedMinutes)
- `lessons/{lessonId}` — Dynamic lesson overrides/supplements
- `exercises/{exerciseId}` — Interactive coding challenge definitions
- `questions/{questionId}` — Public question prompt payloads (NO raw answer keys for gated admin exams)
- `examinations/{examId}` — Configured mock exam templates (`30-mark`, `50-mark`, `70-mark`, `practical`, `viva`)
- `projects/{projectId}` — Progressive project specs
- `referenceLibrary/{itemId}` — Reference overrides

### Protected Grading Collection (Admin Read/Write Only)
- `examAnswerKeys/{examId}` — Official instructor grading keys and model rubrics. Denied to all student clients in `firestore.rules`.

### Content Moderation Collection
- `contentCorrections/{reportId}` — Student-submitted textbook errata, outdated browser-feature flags, or typo reports (`reporterUid`, `lessonId`, `reportType`, `description`, `status`, `adminNotes`, `createdAt`).

### Private Student Document Tree (`/users/{uid}`)
Every authenticated student owns an isolated subtree enforced by `isOwner(uid)` in `firestore.rules`:
- `users/{uid}` — Profile (`uid`, `displayName`, `email`, `institution`, `semester`, `role: 'student'|'admin'`, `learningMode: 'crash'|'complete'|'advanced'|'exam'`, `dailyGoalMinutes`, `preferredTheme`, `editorFontSize`, `createdAt`, `updatedAt`).
- `users/{uid}/progress/{lessonId}` — `status` (`not_started` | `in_progress` | `completed`), `masteryScore` (`0..100`), `timeSpentSeconds`, `completedExercises[]`, `lastVisitedAt`, `completedAt`.
- `users/{uid}/notes/{noteId}` — `lessonId`, `title`, `content`, `tags[]`, `pinned`, `createdAt`, `updatedAt`.
- `users/{uid}/bookmarks/{bookmarkId}` — `itemId`, `itemType` (`lesson` | `reference` | `lab` | `project`), `title`, `subtitle`, `route`, `createdAt`.
- `users/{uid}/flashcards/{cardId}` — `lessonId`, `topic`, `front`, `back`, `intervalDays` (`1..365`), `easeFactor`, `repetitions`, `nextReviewAt`, `lastReviewedAt`.
- `users/{uid}/revision/{topicId}` — Weak-topic queue entries auto-flagged by failed questions (`mistakeCount`, `confidence`, `status`, `nextReviewAt`).
- `users/{uid}/examAttempts/{attemptId}` — Immutable-key exam submissions (`uid`, `examId`, `examTitle`, `mode`, `score`, `totalMarks`, `earnedMarks`, `answers`, `questionResults`, `durationSeconds`, `startedAt`, `submittedAt`). Delete denied (`allow delete: if false`) to preserve exam audit integrity.
- `users/{uid}/savedProjects/{projectId}` — Student workspace files (`title`, `templateId`, `files` map, `completedMilestones[]`, `activeFile`, `updatedAt`).
- `users/{uid}/workspaces/{workspaceId}` — Multi-file coding studio buffers (`html`, `css`, `js`, `files`, `activeTab`, `lastRunAt`, `updatedAt`).
- `users/{uid}/activity/{dateKey}` — Daily study telemetry (`YYYY-MM-DD`, `minutesStudied`, `lessonsCompleted`, `exercisesSolved`, `xpEarned`).

## 2. Composite Indexes (`firestore.indexes.json`)
1. `progress` collection group: `(status ASC, updatedAt DESC)`
2. `notes` collection group: `(lessonId ASC, updatedAt DESC)`
3. `examAttempts` collection group: `(examType ASC, submittedAt DESC)`
4. `flashcards` collection group: `(nextReviewAt ASC)`

## 3. Quota & Read/Write Discipline (10+ Concurrent Students)
- Estimated daily footprint for 10 active students (~1 hour study/day): ~350 reads & ~180 writes total/day — <1% of Spark's 50,000 reads & 20,000 writes/day limit.
- Zero broad collection listeners on static catalog documents; studio autosave uses dirty-checking + 2.5s debounce.
