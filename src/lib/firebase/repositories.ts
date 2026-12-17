import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
  writeBatch,
} from "firebase/firestore";
import { getFirebaseServices } from "./client";
import type {
  BookmarkItem,
  DailyActivityRecord,
  ExamAttemptRecord,
  FlashcardRecord,
  LessonProgressRecord,
  SavedProjectRecord,
  StudyNote,
  UserProfile,
  WorkspaceRecord,
} from "../../types/user";

function requireDb() {
  const { db } = getFirebaseServices();
  if (!db) throw new Error("Cloud Firestore is unavailable.");
  return db;
}

export async function loadOrCreateProfile(
  uid: string,
  email: string,
  displayName: string
): Promise<UserProfile> {
  const db = requireDb();
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    const d = snap.data();
    return {
      uid: String(d.uid ?? uid),
      displayName: String(d.displayName ?? (displayName || "Student")),
      email: String(d.email ?? email),
      institution: d.institution ? String(d.institution) : "South Asian University (Practice)",
      semester: d.semester ?? "Semester 3",
      role: d.role === "admin" ? "admin" : "student",
      learningMode: (d.learningMode as UserProfile["learningMode"]) ?? "complete",
      dailyGoalMinutes: Number(d.dailyGoalMinutes ?? 45),
      preferredTheme: (d.preferredTheme as UserProfile["preferredTheme"]) ?? "light",
      editorFontSize: Number(d.editorFontSize ?? 14),
    };
  }

  const cleanName = (displayName || email.split("@")[0] || "Student").slice(0, 100);
  const now = serverTimestamp();
  await setDoc(ref, {
    uid,
    displayName: cleanName,
    email: email.slice(0, 200),
    institution: "South Asian University (Representative Prep)",
    semester: "Semester 3",
    role: "student",
    learningMode: "complete",
    dailyGoalMinutes: 45,
    preferredTheme: "light",
    editorFontSize: 14,
    createdAt: now,
    updatedAt: now,
  });

  return {
    uid,
    displayName: cleanName,
    email,
    institution: "South Asian University (Representative Prep)",
    semester: "Semester 3",
    role: "student",
    learningMode: "complete",
    dailyGoalMinutes: 45,
    preferredTheme: "light",
    editorFontSize: 14,
  };
}

export async function updateStudentProfileFields(
  uid: string,
  patch: Partial<
    Pick<
      UserProfile,
      | "displayName"
      | "institution"
      | "semester"
      | "learningMode"
      | "dailyGoalMinutes"
      | "preferredTheme"
      | "editorFontSize"
    >
  >
): Promise<void> {
  const db = requireDb();
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (patch.displayName !== undefined) payload.displayName = patch.displayName.trim().slice(0, 100);
  if (patch.institution !== undefined) payload.institution = patch.institution.trim().slice(0, 160);
  if (patch.semester !== undefined) payload.semester = String(patch.semester).slice(0, 60);
  if (patch.learningMode !== undefined) payload.learningMode = patch.learningMode;
  if (patch.dailyGoalMinutes !== undefined)
    payload.dailyGoalMinutes = Math.max(5, Math.min(480, Math.round(patch.dailyGoalMinutes)));
  if (patch.preferredTheme !== undefined) payload.preferredTheme = patch.preferredTheme.slice(0, 40);
  if (patch.editorFontSize !== undefined)
    payload.editorFontSize = Math.max(10, Math.min(32, Math.round(patch.editorFontSize)));

  await updateDoc(doc(db, "users", uid), payload);
}

export async function fetchAllStudentData(uid: string): Promise<{
  progress: Record<string, LessonProgressRecord>;
  notes: StudyNote[];
  bookmarks: BookmarkItem[];
  flashcards: FlashcardRecord[];
  examAttempts: ExamAttemptRecord[];
  savedProjects: SavedProjectRecord[];
  workspaces: Record<string, WorkspaceRecord>;
  activity: Record<string, DailyActivityRecord>;
}> {
  const db = requireDb();

  const [progSnap, noteSnap, bmSnap, fcSnap, examSnap, projSnap, wsSnap, actSnap] = await Promise.all([
    getDocs(collection(db, "users", uid, "progress")),
    getDocs(query(collection(db, "users", uid, "notes"), orderBy("updatedAt", "desc"), limit(200))),
    getDocs(collection(db, "users", uid, "bookmarks")),
    getDocs(collection(db, "users", uid, "flashcards")),
    getDocs(query(collection(db, "users", uid, "examAttempts"), orderBy("submittedAt", "desc"), limit(100))),
    getDocs(collection(db, "users", uid, "savedProjects")),
    getDocs(collection(db, "users", uid, "workspaces")),
    getDocs(query(collection(db, "users", uid, "activity"), limit(90))),
  ]);

  const progress: Record<string, LessonProgressRecord> = {};
  progSnap.forEach((s) => {
    const d = s.data();
    progress[s.id] = {
      lessonId: String(d.lessonId ?? s.id),
      moduleId: String(d.moduleId ?? ""),
      courseId: d.courseId ? String(d.courseId) : undefined,
      status: (d.status as LessonProgressRecord["status"]) ?? "not_started",
      masteryScore: Number(d.masteryScore ?? 0),
      timeSpentSeconds: Math.round(Number(d.timeSpentSeconds ?? 0)),
      completedExercises: Array.isArray(d.completedExercises) ? d.completedExercises.map(String) : [],
    };
  });

  const notes: StudyNote[] = noteSnap.docs.map((s) => {
    const d = s.data();
    return {
      noteId: s.id,
      lessonId: String(d.lessonId ?? "general"),
      title: String(d.title ?? "Untitled Note"),
      content: String(d.content ?? ""),
      tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
      pinned: Boolean(d.pinned),
      updatedAt: d.updatedAt instanceof Timestamp ? d.updatedAt.toMillis() : Date.now(),
    };
  });

  const bookmarks: BookmarkItem[] = bmSnap.docs.map((s) => {
    const d = s.data();
    return {
      itemId: String(d.itemId ?? s.id),
      itemType: (d.itemType as BookmarkItem["itemType"]) ?? "lesson",
      title: String(d.title ?? ""),
      subtitle: d.subtitle ? String(d.subtitle) : undefined,
      route: d.route ? String(d.route) : undefined,
    };
  });

  const flashcards: FlashcardRecord[] = fcSnap.docs.map((s) => {
    const d = s.data();
    return {
      cardId: s.id,
      lessonId: String(d.lessonId ?? ""),
      topic: String(d.topic ?? "General"),
      front: String(d.front ?? ""),
      back: String(d.back ?? ""),
      intervalDays: Math.max(1, Math.round(Number(d.intervalDays ?? 1))),
      easeFactor: Number(d.easeFactor ?? 2.5),
      repetitions: Math.max(0, Math.round(Number(d.repetitions ?? 0))),
      nextReviewAt: d.nextReviewAt instanceof Timestamp ? d.nextReviewAt.toMillis() : Date.now(),
      lastReviewedAt: d.lastReviewedAt instanceof Timestamp ? d.lastReviewedAt.toMillis() : undefined,
    };
  });

  const examAttempts: ExamAttemptRecord[] = examSnap.docs.map((s) => {
    const d = s.data();
    return {
      attemptId: s.id,
      uid: String(d.uid ?? uid),
      examId: String(d.examId ?? s.id),
      examTitle: String(d.examTitle ?? "Practice Examination"),
      mode: (d.mode as ExamAttemptRecord["mode"]) ?? "practice",
      status: (d.status as ExamAttemptRecord["status"]) ?? "graded",
      score: Number(d.score ?? 0),
      totalMarks: Number(d.totalMarks ?? 0),
      earnedMarks: Number(d.earnedMarks ?? 0),
      durationSeconds: Math.round(Number(d.durationSeconds ?? 0)),
      submittedAt: d.submittedAt instanceof Timestamp ? d.submittedAt.toMillis() : Date.now(),
    };
  });

  const savedProjects: SavedProjectRecord[] = projSnap.docs.map((s) => {
    const d = s.data();
    return {
      projectId: s.id,
      templateId: d.templateId ? String(d.templateId) : undefined,
      title: String(d.title ?? "Project"),
      description: d.description ? String(d.description) : undefined,
      files: (d.files as Record<string, string>) ?? {},
      completedMilestones: Array.isArray(d.completedMilestones) ? d.completedMilestones.map(String) : [],
      activeFile: String(d.activeFile ?? "index.html"),
      updatedAt: d.updatedAt instanceof Timestamp ? d.updatedAt.toMillis() : Date.now(),
    };
  });

  const workspaces: Record<string, WorkspaceRecord> = {};
  wsSnap.forEach((s) => {
    const d = s.data();
    workspaces[s.id] = {
      workspaceId: s.id,
      lessonId: d.lessonId ? String(d.lessonId) : undefined,
      title: String(d.title ?? "Workspace"),
      html: String(d.html ?? ""),
      css: String(d.css ?? ""),
      js: String(d.js ?? ""),
      files: (d.files as Record<string, string>) ?? undefined,
      activeTab: String(d.activeTab ?? "index.html"),
      updatedAt: d.updatedAt instanceof Timestamp ? d.updatedAt.toMillis() : Date.now(),
    };
  });

  const activity: Record<string, DailyActivityRecord> = {};
  actSnap.forEach((s) => {
    const d = s.data();
    activity[s.id] = {
      dateKey: s.id,
      minutesStudied: Math.round(Number(d.minutesStudied ?? 0)),
      lessonsCompleted: Math.round(Number(d.lessonsCompleted ?? 0)),
      exercisesSolved: Math.round(Number(d.exercisesSolved ?? 0)),
    };
  });

  return { progress, notes, bookmarks, flashcards, examAttempts, savedProjects, workspaces, activity };
}

export async function saveLessonProgressDoc(uid: string, record: LessonProgressRecord): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "progress", record.lessonId);
  const snap = await getDoc(ref);
  const now = serverTimestamp();
  const payload: Record<string, unknown> = {
    lessonId: record.lessonId.slice(0, 120),
    moduleId: record.moduleId.slice(0, 120),
    status: record.status,
    masteryScore: Math.max(0, Math.min(100, Number(record.masteryScore))),
    timeSpentSeconds: Math.max(0, Math.round(record.timeSpentSeconds)),
    completedExercises: (record.completedExercises ?? []).slice(0, 100),
    lastVisitedAt: now,
    updatedAt: now,
  };
  if (record.courseId) payload.courseId = record.courseId.slice(0, 120);
  if (record.status === "completed") payload.completedAt = now;
  if (!snap.exists()) payload.createdAt = now;
  await setDoc(ref, payload, { merge: true });
}

export async function upsertNoteDoc(uid: string, note: StudyNote): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "notes", note.noteId);
  const snap = await getDoc(ref);
  const now = serverTimestamp();
  const payload: Record<string, unknown> = {
    noteId: note.noteId.slice(0, 120),
    lessonId: note.lessonId.slice(0, 120),
    title: note.title.trim().slice(0, 160) || "Untitled Note",
    content: note.content.slice(0, 20000),
    tags: note.tags.slice(0, 10).map((t) => t.slice(0, 40)),
    pinned: Boolean(note.pinned),
    updatedAt: now,
  };
  if (!snap.exists()) payload.createdAt = now;
  await setDoc(ref, payload, { merge: true });
}

export async function deleteNoteDoc(uid: string, noteId: string): Promise<void> {
  const db = requireDb();
  await deleteDoc(doc(db, "users", uid, "notes", noteId));
}

export async function toggleBookmarkDoc(uid: string, item: BookmarkItem, exists: boolean): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "bookmarks", item.itemId);
  if (exists) {
    await deleteDoc(ref);
  } else {
    await setDoc(ref, {
      itemId: item.itemId.slice(0, 120),
      itemType: item.itemType,
      title: item.title.slice(0, 160),
      subtitle: (item.subtitle ?? "").slice(0, 240),
      route: (item.route ?? "/").slice(0, 300),
      createdAt: serverTimestamp(),
    });
  }
}

export async function upsertFlashcardDoc(uid: string, card: FlashcardRecord): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "flashcards", card.cardId);
  const snap = await getDoc(ref);
  const now = serverTimestamp();
  const payload: Record<string, unknown> = {
    cardId: card.cardId.slice(0, 120),
    lessonId: (card.lessonId || "general").slice(0, 120),
    topic: (card.topic || "General").slice(0, 120),
    front: card.front.slice(0, 1000),
    back: card.back.slice(0, 4000),
    intervalDays: Math.max(1, Math.min(365, Math.round(card.intervalDays))),
    easeFactor: Math.max(1.0, Math.min(5.0, Number(card.easeFactor))),
    repetitions: Math.max(0, Math.round(card.repetitions)),
    nextReviewAt: Timestamp.fromMillis(card.nextReviewAt),
    lastReviewedAt: card.lastReviewedAt ? Timestamp.fromMillis(card.lastReviewedAt) : now,
    updatedAt: now,
  };
  if (!snap.exists()) payload.createdAt = now;
  await setDoc(ref, payload, { merge: true });
}

export async function saveExamAttemptDoc(uid: string, attempt: ExamAttemptRecord): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "examAttempts", attempt.attemptId);
  const now = serverTimestamp();
  await setDoc(ref, {
    attemptId: attempt.attemptId.slice(0, 120),
    uid,
    examId: attempt.examId.slice(0, 120),
    examTitle: attempt.examTitle.slice(0, 200),
    mode: attempt.mode,
    status: attempt.status,
    score: Math.max(0, Math.min(100, Number(attempt.score))),
    totalMarks: Math.max(0, Math.min(500, Number(attempt.totalMarks))),
    earnedMarks: Math.max(0, Math.min(attempt.totalMarks, Number(attempt.earnedMarks))),
    durationSeconds: Math.max(0, Math.min(86400, Math.round(attempt.durationSeconds))),
    startedAt: now,
    submittedAt: now,
    createdAt: now,
    updatedAt: now,
  });
}

export async function saveProjectDoc(uid: string, project: SavedProjectRecord): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "savedProjects", project.projectId);
  const snap = await getDoc(ref);
  const now = serverTimestamp();
  const payload: Record<string, unknown> = {
    projectId: project.projectId.slice(0, 120),
    title: project.title.slice(0, 120),
    files: project.files,
    completedMilestones: project.completedMilestones.slice(0, 50),
    activeFile: project.activeFile.slice(0, 120),
    updatedAt: now,
  };
  if (project.templateId) payload.templateId = project.templateId.slice(0, 120);
  if (project.description) payload.description = project.description.slice(0, 1000);
  if (!snap.exists()) payload.createdAt = now;
  await setDoc(ref, payload, { merge: true });
}

export async function saveWorkspaceDoc(uid: string, ws: WorkspaceRecord): Promise<void> {
  const db = requireDb();
  const ref = doc(db, "users", uid, "workspaces", ws.workspaceId);
  const snap = await getDoc(ref);
  const now = serverTimestamp();
  const payload: Record<string, unknown> = {
    workspaceId: ws.workspaceId.slice(0, 120),
    title: ws.title.slice(0, 160),
    html: ws.html.slice(0, 50000),
    css: ws.css.slice(0, 50000),
    js: ws.js.slice(0, 50000),
    activeTab: ws.activeTab.slice(0, 40),
    lastRunAt: now,
    updatedAt: now,
  };
  if (ws.lessonId) payload.lessonId = ws.lessonId.slice(0, 120);
  if (ws.files) payload.files = ws.files;
  if (!snap.exists()) payload.createdAt = now;
  await setDoc(ref, payload, { merge: true });
}

export async function saveDailyActivityDoc(uid: string, activity: DailyActivityRecord): Promise<void> {
  const db = requireDb();
  await setDoc(
    doc(db, "users", uid, "activity", activity.dateKey),
    {
      dateKey: activity.dateKey.slice(0, 20),
      minutesStudied: Math.max(0, Math.min(1440, Math.round(activity.minutesStudied))),
      lessonsCompleted: Math.max(0, Math.min(500, Math.round(activity.lessonsCompleted))),
      exercisesSolved: Math.max(0, Math.min(1000, Math.round(activity.exercisesSolved))),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function submitContentCorrectionDoc(
  uid: string,
  lessonId: string,
  reportType: "typo" | "bug" | "outdated" | "clarification" | "other",
  description: string
): Promise<void> {
  const db = requireDb();
  const ref = doc(collection(db, "contentCorrections"));
  const now = serverTimestamp();
  await setDoc(ref, {
    lessonId: lessonId.slice(0, 120),
    reportType,
    description: description.trim().slice(0, 2000),
    status: "open",
    reporterUid: uid,
    createdAt: now,
    updatedAt: now,
  });
}

export async function deleteAllStudentFirestoreRecords(uid: string): Promise<void> {
  const db = requireDb();
  const subcollections = [
    "progress",
    "notes",
    "bookmarks",
    "flashcards",
    "revision",
    "savedProjects",
    "workspaces",
    "activity",
  ];
  const batch = writeBatch(db);
  for (const sub of subcollections) {
    const snap = await getDocs(collection(db, "users", uid, sub));
    snap.forEach((docSnap) => batch.delete(docSnap.ref));
  }
  batch.delete(doc(db, "users", uid));
  await batch.commit();
}
