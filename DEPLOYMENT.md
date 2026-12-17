# DEPLOYMENT.md — Local Setup, Firebase Spark Hosting & CI/CD

## 1. Prerequisites
- Node.js 20+ (tested on Node v26.15.0, npm v11.21.3)
- Firebase CLI via `npx -y firebase-tools@latest`
- Git & GitHub CLI (`gh`)
- Optional for local Firebase Emulators: Java JDK 17+

## 2. Firebase Architecture & Spark vs. Blaze Transparency
This deployment uses **Firebase Spark (No-Cost Plan)** for zero mandatory monthly fees:
- **Included on Spark**:
  - Firebase Authentication (Email/Password sign-up, login, verification, password reset)
  - Cloud Firestore Standard Edition (`(default)` in `nam5` multi-region — 1 GiB storage, 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day)
  - Firebase Hosting (`dist/` SPA — 10 GB storage, 360 MB/day transfer)
- **Features Deferred to Blaze (Pay-As-You-Go) Plan** *(NOT enabled automatically)*:
  - Cloud Functions for server-side exam key verification (`functions/` reference templates can be added when upgrading)
  - Firebase Cloud Storage for binary file uploads
  - Firestore Enterprise Edition / multi-database instances
- **Important Billing Warning**: For ~10 active students (<500 Firestore reads/writes per day), Spark free quotas are ample. If upgraded to Blaze in the future, configure Google Cloud **Budget Alerts** at \$1 / \$5 thresholds — noting explicitly that *budget alerts send notifications and do NOT impose an automatic hard spending cap*.

## 3. Local Development Commands
```bash
npm install
cp .env.example .env.local   # Add your Firebase Web SDK keys
npm run dev                  # Start Vite dev server (http://localhost:5173)
```

### Firebase Emulator Suite (Optional, requires Java)
```bash
npx -y firebase-tools@latest emulators:start
```

## 4. Build, Validation & Deployment
```bash
npm run typecheck
npm run validate:content
npm run test
npm run build
npx -y firebase-tools@latest deploy --only firestore,hosting --project webcraft-academy-sau
```

## 5. GitHub Repository & Actions CI/CD
- `.github/workflows/ci-deploy.yml` runs on every push/PR to `main`: `npm ci` -> `typecheck` -> `validate:content` -> `test` -> `build` -> Firebase Hosting deployment (when `FIREBASE_SERVICE_ACCOUNT_WEBCRAFT_ACADEMY_SAU` or Workload Identity Federation secret is configured in GitHub repository secrets).

## 6. Backup & Recovery
- Personal student notes, progress, flashcards, and projects can be exported as JSON/ZIP anytime directly from **Settings -> Data Export**.
- Firestore managed scheduled backups require the Blaze plan (`gcloud firestore export`).
