# ARCHITECTURE.md — WebCraft Academy

## 1. System Overview
WebCraft Academy is a modular React 19 + TypeScript + Vite single-page application deployed on **Firebase Hosting**, backed by **Firebase Authentication** and **Cloud Firestore (Standard Edition)** in `asia-south2` (Delhi), operating cleanly inside Firebase's **Spark (no-cost)** plan.

```
[Student Browser]
   ├── React 19 SPA (Code-split routes & lazy module JSON/TS chunks)
   ├── CodeMirror 6 IDE ──> Null-Origin <iframe sandbox="allow-scripts"> Runner
   ├── Local Draft Buffer (localStorage / IndexedDB) ──(debounced 2.5s)──> Cloud Firestore
   └── Firebase Auth (Email/Password + ID Token JWT) ──> Firestore Security Rules
```

## 2. Why This Stack Fits the Requirements
- **Zero-Cost Spark Reliability**: Static curriculum shards (256 lessons, 1,050+ questions, 30 projects, 300+ reference items) are bundled as lazy-loaded per-module chunks cached cleanly by Firebase Hosting CDN (`Cache-Control`), keeping Firestore reads focused strictly on *personal student state* (progress, notes, bookmarks, flashcards, exam attempts, saved workspaces, activity).
- **Safe Code Execution Architecture**:
  - Arbitrary student HTML/CSS/JS runs inside an `<iframe sandbox="allow-scripts">` WITHOUT `allow-same-origin`.
  - Because `allow-same-origin` is omitted, the iframe runs in a unique opaque `"null"` origin: student scripts CANNOT access parent `window`, `document`, cookies, `localStorage`, or Firebase Auth's `IndexedDB` tokens.
  - A loop-guard instrumentation wrapper + execution watchdog terminates infinite `while`/`for` loops cleanly inside the sandbox.
  - Structured results (`console`, `runtimeError`, `domAssertions`, `computedStyles`) communicate strictly via `window.postMessage` verified with `event.source === iframeRef.current?.contentWindow` and strict runtime type validation.
- **No PostgreSQL Redundancy**: Per Module 27 architectural override, all PostgreSQL/Prisma dependencies are omitted; Firestore is the single cloud database, while PostgreSQL/SQL/MongoDB remain interactive curriculum subjects taught inside Track C.

## 3. Data Splitting & Bundle Strategy
- Initial entry bundle ships only the Landing / Dashboard shell, Auth SDK, Theme system, and Module index metadata (`src/data/curriculum/index.ts`).
- Full lesson bodies (`m01`–`m24`), question bank shards (`qb-html`, `qb-css`, `qb-js`, `qb-browser`, `qb-fullstack`, `qb-security`, `qb-exam`), and project starters load dynamically on demand via ES dynamic `import()`.
- Avoids fetching the 65-chapter curriculum in one request while supporting instant offline-friendly in-session navigation.

## 4. State Persistence & Offline Handling
1. UI edits in the Coding Studio & Notes trigger immediate local draft storage (`webcraft_draft_<uid>_<id>`), never losing work on tab refresh or brief disconnects.
2. Meaningful changes trigger a 2.5s debounced Firestore write displaying live status badges: `Saved` · `Saving...` · `Unsaved changes` · `Offline (queued locally)` · `Save failed` (never falsified!).
3. Read optimization: User state initializes once per login and updates optimistically with server-timestamped Firestore writes, minimizing read quota across >=10 concurrent students.
