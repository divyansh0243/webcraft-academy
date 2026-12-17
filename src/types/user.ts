import type { LearningMode, TrackId } from "./curriculum";

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  institution?: string;
  semester?: string | number;
  role: "student" | "admin";
  learningMode: LearningMode;
  dailyGoalMinutes: number;
  preferredTheme: "light" | "dark" | "midnight" | "sepia" | "emerald" | "system";
  editorFontSize: number;
  activeTrack?: TrackId;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface LessonProgressRecord {
  lessonId: string;
  moduleId: string;
  courseId?: string;
  status: "not_started" | "in_progress" | "completed";
  masteryScore: number;
  timeSpentSeconds: number;
  completedExercises?: string[];
  lastVisitedAt?: unknown;
  completedAt?: unknown;
  updatedAt?: unknown;
}

export interface StudyNote {
  noteId: string;
  lessonId: string;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BookmarkItem {
  itemId: string;
  itemType: "lesson" | "reference" | "lab" | "project";
  title: string;
  subtitle?: string;
  route?: string;
  createdAt?: unknown;
}

export interface FlashcardRecord {
  cardId: string;
  lessonId: string;
  topic: string;
  front: string;
  back: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewAt: number; // ms epoch locally, Firestore Timestamp in DB
  lastReviewedAt?: number;
}

export interface ExamAttemptRecord {
  attemptId: string;
  uid: string;
  examId: string;
  examTitle: string;
  mode: "practice" | "timed" | "mock" | "exam";
  status: "in_progress" | "submitted" | "graded";
  score: number;
  totalMarks: number;
  earnedMarks: number;
  durationSeconds: number;
  topicBreakdown?: Record<string, { earned: number; total: number }>;
  weakTopics?: string[];
  submittedAt?: number;
}

export interface SavedProjectRecord {
  projectId: string;
  templateId?: string;
  title: string;
  description?: string;
  files: Record<string, string>;
  completedMilestones: string[];
  activeFile: string;
  updatedAt?: number;
}

export interface WorkspaceRecord {
  workspaceId: string;
  lessonId?: string;
  title: string;
  html: string;
  css: string;
  js: string;
  files?: Record<string, string>;
  activeTab: string;
  updatedAt?: number;
}

export interface DailyActivityRecord {
  dateKey: string;
  minutesStudied: number;
  lessonsCompleted: number;
  exercisesSolved: number;
}

export type SaveState = "saved" | "saving" | "unsaved" | "offline" | "error";
