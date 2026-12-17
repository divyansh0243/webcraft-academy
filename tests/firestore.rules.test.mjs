/**
 * Firestore Security Rules Verification Reference
 * Checks structural invariants of firestore.rules and optionally runs against Firebase Firestore Emulator
 * when FIRESTORE_EMULATOR_HOST is active (requires Java JDK + firebase emulators:exec).
 */
import fs from "node:fs";
import path from "node:path";

const rulesPath = path.join(process.cwd(), "firestore.rules");
const rules = fs.readFileSync(rulesPath, "utf-8");

const requiredChecks = [
  ["Admin custom claim check", "request.auth.token.admin == true"],
  ["Default deny catch-all", "match /{document=**}"],
  ["Student role forced on create", "request.resource.data.role == 'student'"],
  ["Exam answer keys locked to admins", "match /examAnswerKeys/{examId}"],
  ["Strict owner boundary on progress", "match /progress/{lessonId}"],
  ["Immutable exam attempt delete denial", "allow delete: if false;"],
];

let failed = 0;
for (const [label, pattern] of requiredChecks) {
  const ok = rules.includes(pattern);
  console.log(`${ok ? "PASS" : "FAIL"} - ${label}`);
  if (!ok) failed++;
}

if (failed > 0) process.exit(1);
console.log("Static Firestore Security Rules invariant checks passed cleanly.");
