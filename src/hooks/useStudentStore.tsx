import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "./useAuth";
import {
  fetchAllStudentData,
  saveDailyActivityDoc,
  saveExamAttemptDoc,
  saveLessonProgressDoc,
  saveProjectDoc,
  saveWorkspaceDoc,
  toggleBookmarkDoc,
  updateStudentProfileFields,
  upsertFlashcardDoc,
  upsertNoteDoc,
  deleteNoteDoc,
} from "../lib/firebase/repositories";
import type {
  BookmarkItem,
  DailyActivityRecord,
  ExamAttemptRecord,
  FlashcardRecord,
  LessonProgressRecord,
  SavedProjectRecord,
  StudyNote,
  WorkspaceRecord,
} from "../types/user";
import type { LearningMode } from "../types/curriculum";

interface StudentStoreValue {
  syncing: boolean;
  syncError: string | null;
  progress: Record<string, LessonProgressRecord>;
  notes: StudyNote[];
  bookmarks: BookmarkItem[];
  flashcards: FlashcardRecord[];
  examAttempts: ExamAttemptRecord[];
  savedProjects: Record<string, SavedProjectRecord>;
  workspaces: Record<string, WorkspaceRecord>;
  activity: Record<string, DailyActivityRecord>;
  learningMode: LearningMode;
  setLearningMode: (mode: LearningMode) => Promise<void>;
  markLessonProgress: (record: LessonProgressRecord) => Promise<void>;
  upsertNote: (note: StudyNote) => Promise<void>;
  removeNote: (noteId: string) => Promise<void>;
  toggleBookmark: (item: BookmarkItem) => Promise<void>;
  upsertFlashcard: (card: FlashcardRecord) => Promise<void>;
  recordExamAttempt: (attempt: ExamAttemptRecord) => Promise<void>;
  saveProject: (project: SavedProjectRecord) => Promise<void>;
  saveWorkspace: (ws: WorkspaceRecord) => Promise<void>;
  logStudyMinutes: (minutes: number, exercisesDelta?: number, lessonsDelta?: number) => Promise<void>;
  reloadStudentData: () => Promise<void>;
}

const StudentStoreContext = createContext<StudentStoreValue | null>(null);

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function StudentStoreProvider({ children }: { children: ReactNode }) {
  const { user, profile, setProfileLocal } = useAuth();
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [progress, setProgress] = useState<Record<string, LessonProgressRecord>>({});
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [flashcards, setFlashcards] = useState<FlashcardRecord[]>([]);
  const [examAttempts, setExamAttempts] = useState<ExamAttemptRecord[]>([]);
  const [savedProjects, setSavedProjects] = useState<Record<string, SavedProjectRecord>>({});
  const [workspaces, setWorkspaces] = useState<Record<string, WorkspaceRecord>>({});
  const [activity, setActivity] = useState<Record<string, DailyActivityRecord>>({});

  const reloadStudentData = useCallback(async () => {
    if (!user) {
      setProgress({});
      setNotes([]);
      setBookmarks([]);
      setFlashcards([]);
      setExamAttempts([]);
      setSavedProjects({});
      setWorkspaces({});
      setActivity({});
      setSyncError(null);
      return;
    }
    setSyncing(true);
    try {
      const data = await fetchAllStudentData(user.uid);
      setProgress(data.progress);
      setNotes(data.notes);
      setBookmarks(data.bookmarks);
      setFlashcards(data.flashcards);
      setExamAttempts(data.examAttempts);
      const projMap: Record<string, SavedProjectRecord> = {};
      for (const p of data.savedProjects) projMap[p.projectId] = p;
      setSavedProjects(projMap);
      setWorkspaces(data.workspaces);
      setActivity(data.activity);
      setSyncError(null);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : "Failed to load student data");
    } finally {
      setSyncing(false);
    }
  }, [user]);

  useEffect(() => {
    void reloadStudentData();
  }, [reloadStudentData]);

  const setLearningMode = useCallback(
    async (mode: LearningMode) => {
      if (profile) setProfileLocal({ ...profile, learningMode: mode });
      if (user) await updateStudentProfileFields(user.uid, { learningMode: mode });
    },
    [profile, setProfileLocal, user]
  );

  const markLessonProgress = useCallback(
    async (record: LessonProgressRecord) => {
      setProgress((prev) => ({ ...prev, [record.lessonId]: record }));
      if (!user) return;
      await saveLessonProgressDoc(user.uid, record);
    },
    [user]
  );

  const upsertNote = useCallback(
    async (note: StudyNote) => {
      setNotes((prev) => {
        const idx = prev.findIndex((n) => n.noteId === note.noteId);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = note;
          return copy;
        }
        return [note, ...prev];
      });
      if (!user) return;
      await upsertNoteDoc(user.uid, note);
    },
    [user]
  );

  const removeNote = useCallback(
    async (noteId: string) => {
      setNotes((prev) => prev.filter((n) => n.noteId !== noteId));
      if (!user) return;
      await deleteNoteDoc(user.uid, noteId);
    },
    [user]
  );

  const toggleBookmark = useCallback(
    async (item: BookmarkItem) => {
      const exists = bookmarks.some((b) => b.itemId === item.itemId);
      setBookmarks((prev) =>
        exists ? prev.filter((b) => b.itemId !== item.itemId) : [item, ...prev]
      );
      if (!user) return;
      await toggleBookmarkDoc(user.uid, item, exists);
    },
    [bookmarks, user]
  );

  const upsertFlashcard = useCallback(
    async (card: FlashcardRecord) => {
      setFlashcards((prev) => {
        const idx = prev.findIndex((c) => c.cardId === card.cardId);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = card;
          return copy;
        }
        return [card, ...prev];
      });
      if (!user) return;
      await upsertFlashcardDoc(user.uid, card);
    },
    [user]
  );

  const recordExamAttempt = useCallback(
    async (attempt: ExamAttemptRecord) => {
      setExamAttempts((prev) => [attempt, ...prev]);
      if (!user) return;
      await saveExamAttemptDoc(user.uid, attempt);
    },
    [user]
  );

  const saveProject = useCallback(
    async (project: SavedProjectRecord) => {
      setSavedProjects((prev) => ({ ...prev, [project.projectId]: project }));
      if (!user) return;
      await saveProjectDoc(user.uid, project);
    },
    [user]
  );

  const saveWorkspace = useCallback(
    async (ws: WorkspaceRecord) => {
      setWorkspaces((prev) => ({ ...prev, [ws.workspaceId]: ws }));
      if (!user) return;
      await saveWorkspaceDoc(user.uid, ws);
    },
    [user]
  );

  const logStudyMinutes = useCallback(
    async (minutes: number, exercisesDelta = 0, lessonsDelta = 0) => {
      const key = todayKey();
      const current = activity[key] ?? {
        dateKey: key,
        minutesStudied: 0,
        lessonsCompleted: 0,
        exercisesSolved: 0,
      };
      const updated: DailyActivityRecord = {
        dateKey: key,
        minutesStudied: current.minutesStudied + minutes,
        lessonsCompleted: current.lessonsCompleted + lessonsDelta,
        exercisesSolved: current.exercisesSolved + exercisesDelta,
      };
      setActivity((prev) => ({ ...prev, [key]: updated }));
      if (!user) return;
      await saveDailyActivityDoc(user.uid, updated);
    },
    [activity, user]
  );

  const learningMode = profile?.learningMode ?? "complete";

  const value = useMemo(
    () => ({
      syncing,
      syncError,
      progress,
      notes,
      bookmarks,
      flashcards,
      examAttempts,
      savedProjects,
      workspaces,
      activity,
      learningMode,
      setLearningMode,
      markLessonProgress,
      upsertNote,
      removeNote,
      toggleBookmark,
      upsertFlashcard,
      recordExamAttempt,
      saveProject,
      saveWorkspace,
      logStudyMinutes,
      reloadStudentData,
    }),
    [
      activity,
      bookmarks,
      examAttempts,
      flashcards,
      learningMode,
      logStudyMinutes,
      markLessonProgress,
      notes,
      progress,
      recordExamAttempt,
      reloadStudentData,
      removeNote,
      saveProject,
      saveWorkspace,
      savedProjects,
      setLearningMode,
      syncError,
      syncing,
      toggleBookmark,
      upsertFlashcard,
      upsertNote,
      workspaces,
    ]
  );

  return <StudentStoreContext.Provider value={value}>{children}</StudentStoreContext.Provider>;
}

export function useStudentStore(): StudentStoreValue {
  const ctx = useContext(StudentStoreContext);
  if (!ctx) throw new Error("useStudentStore must be used inside StudentStoreProvider");
  return ctx;
}
