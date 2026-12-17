/**
 * Concurrent Multi-Student Verification & Load Script (10 Simulated Simultaneous Students)
 * Uses `.env.local` public Firebase config to test real Auth + Firestore multi-user isolation
 * and clean up all ephemeral accounts when finished.
 */
import fs from "node:fs";
import path from "node:path";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    throw new Error(".env.local not found — cannot run live Firebase concurrent test");
  }
  const env = {};
  for (const line of fs.readFileSync(envPath, "utf-8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq > 0) env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1);
  }
  return env;
}

const env = loadEnvLocal();
const API_KEY = env.VITE_FIREBASE_API_KEY;
const PROJECT_ID = env.VITE_FIREBASE_PROJECT_ID;
if (!API_KEY || !PROJECT_ID) throw new Error("Missing VITE_FIREBASE_API_KEY or VITE_FIREBASE_PROJECT_ID");

const AUTH_BASE = "https://identitytoolkit.googleapis.com/v1";
const DB_BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

async function createEphemeralStudent(idx) {
  const email = `loadtest_${Date.now()}_${idx}@webcraft-test.local`;
  const password = `TestPass_${idx}_98765!`;
  const res = await fetch(`${AUTH_BASE}/accounts:signUp?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Auth signup failed (${idx}): ${JSON.stringify(data)}`);
  return { idx, uid: data.localId, idToken: data.idToken, email };
}

async function deleteEphemeralStudent(student) {
  await fetch(`${AUTH_BASE}/accounts:delete?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken: student.idToken }),
  });
}

async function runStudentSession(student) {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${student.idToken}`,
  };
  const nowIso = new Date().toISOString();

  // 0. Privilege escalation guard: creating profile with role="admin" MUST be rejected with 403
  const privUrl = `${DB_BASE}/users/${student.uid}`;
  const escalateRes = await fetch(privUrl, {
    method: "PATCH",
    headers,
    body: JSON.stringify({
      fields: {
        uid: { stringValue: student.uid },
        displayName: { stringValue: `Student ${student.idx}` },
        email: { stringValue: student.email },
        role: { stringValue: "admin" },
        learningMode: { stringValue: "complete" },
        dailyGoalMinutes: { integerValue: "30" },
        createdAt: { timestampValue: nowIso },
        updatedAt: { timestampValue: nowIso },
      },
    }),
  });
  if (escalateRes.status !== 403) {
    throw new Error(`Privilege escalation check failed for ${student.idx}: got HTTP ${escalateRes.status}`);
  }

  // 1. Write student profile document obeying strict field allowlist & role='student'
  const profRes = await fetch(privUrl, {
    method: "PATCH",
    headers,
    body: JSON.stringify({
      fields: {
        uid: { stringValue: student.uid },
        displayName: { stringValue: `Student ${student.idx}` },
        email: { stringValue: student.email },
        role: { stringValue: "student" },
        learningMode: { stringValue: "complete" },
        dailyGoalMinutes: { integerValue: "30" },
        preferredTheme: { stringValue: "light" },
        editorFontSize: { integerValue: "14" },
        createdAt: { timestampValue: nowIso },
        updatedAt: { timestampValue: nowIso },
      },
    }),
  });
  if (!profRes.ok) throw new Error(`Profile write failed for ${student.idx}: ${await profRes.text()}`);

  // 2. Write private lesson progress doc
  const progUrl = `${DB_BASE}/users/${student.uid}/progress/m01-l01`;
  const progRes = await fetch(progUrl, {
    method: "PATCH",
    headers,
    body: JSON.stringify({
      fields: {
        lessonId: { stringValue: "m01-l01" },
        moduleId: { stringValue: "m01" },
        status: { stringValue: "completed" },
        masteryScore: { integerValue: "95" },
        timeSpentSeconds: { integerValue: "420" },
      },
    }),
  });
  if (!progRes.ok) throw new Error(`Progress write failed for ${student.idx}: ${await progRes.text()}`);

  // 3. Verify student can read own progress
  const readOwn = await fetch(progUrl, { headers });
  if (!readOwn.ok) throw new Error(`Own read failed for ${student.idx}`);

  // 4. Verify blocked from admin examAnswerKeys
  const adminKeyRead = await fetch(`${DB_BASE}/examAnswerKeys/30-mark`, { headers });
  if (adminKeyRead.status !== 403) {
    throw new Error(`Security breach: student ${student.idx} got HTTP ${adminKeyRead.status} on examAnswerKeys!`);
  }
}

async function main() {
  const N = 10;
  console.log(`Creating ${N} concurrent ephemeral Firebase Auth sessions against ${PROJECT_ID}...`);
  const students = await Promise.all(Array.from({ length: N }, (_, i) => createEphemeralStudent(i + 1)));

  try {
    // Run all 10 concurrent sessions in parallel
    await Promise.all(students.map((s) => runStudentSession(s)));

    // Cross-user isolation check: Student 0 reads Student 1's progress -> MUST receive HTTP 403
    const crossRead = await fetch(`${DB_BASE}/users/${students[1].uid}/progress/m01-l01`, {
      headers: { Authorization: `Bearer ${students[0].idToken}` },
    });
    if (crossRead.status !== 403) {
      throw new Error(`Cross-user isolation failed! Expected 403, got ${crossRead.status}`);
    }

    // Also test public hosting availability if deployed URL reachable
    console.log(`PASS: All ${N} concurrent student sessions completed Firestore writes, own reads, and cross-user 403 isolation checks.`);
  } finally {
    // Always delete temporary Firestore docs + Auth accounts cleanly
    await Promise.all(students.map(async (s) => {
      await fetch(`${DB_BASE}/users/${s.uid}/progress/m01-l01`, { method: "DELETE", headers: { Authorization: `Bearer ${s.idToken}` } });
      await fetch(`${DB_BASE}/users/${s.uid}`, { method: "DELETE", headers: { Authorization: `Bearer ${s.idToken}` } });
      await deleteEphemeralStudent(s);
    }));
    console.log(`Cleaned up all ${N} ephemeral test accounts and Firestore records.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
