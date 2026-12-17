import type { LearningMode, LessonMeta } from "../../types/curriculum";
import type { ExamAttemptRecord, FlashcardRecord, LessonProgressRecord } from "../../types/user";

export interface StudyRecommendation {
  nextLesson: LessonMeta | null;
  revisionLessons: LessonMeta[];
  weakTopics: { topic: string; accuracy: number; priority: "High" | "Medium" }[];
  dueFlashcardCount: number;
  examPriorityCount: number;
  rationale: string;
}

export function computeDeterministicRecommendations(params: {
  lessons: LessonMeta[];
  progress: Record<string, LessonProgressRecord>;
  examAttempts: ExamAttemptRecord[];
  flashcards: FlashcardRecord[];
  mode: LearningMode;
  nowMs?: number;
}): StudyRecommendation {
  const { lessons, progress, examAttempts, flashcards, mode, nowMs = Date.now() } = params;

  const isCompleted = (id: string) => progress[id]?.status === "completed";

  // Filter curriculum according to chosen learning mode without hiding/losing progress
  const prioritized = lessons.filter((l) => {
    if (mode === "crash") return l.priority === "Essential" || l.modes.includes("crash");
    if (mode === "exam") return l.priority === "Essential" || l.priority === "Core" || l.modes.includes("exam");
    if (mode === "advanced") return l.priority === "Enrichment" || l.modes.includes("advanced") || l.track === "track-b";
    return l.track === "track-a" || l.track === "track-b";
  });

  const pool = prioritized.length > 0 ? prioritized : lessons;

  // Next uncompleted lesson whose prerequisites are met
  const nextUnmet =
    pool.find((l) => !isCompleted(l.id) && l.prerequisites.every((p) => isCompleted(p))) ??
    pool.find((l) => !isCompleted(l.id)) ??
    lessons[0] ??
    null;

  // Weak topics derived from exam topic breakdowns and low-mastery completed lessons
  const topicTotals: Record<string, { earned: number; total: number }> = {};
  for (const att of examAttempts) {
    if (!att.topicBreakdown) continue;
    for (const [topic, stats] of Object.entries(att.topicBreakdown)) {
      if (!topicTotals[topic]) topicTotals[topic] = { earned: 0, total: 0 };
      topicTotals[topic].earned += stats.earned;
      topicTotals[topic].total += stats.total;
    }
  }

  const weakTopics = Object.entries(topicTotals)
    .map(([topic, s]) => ({
      topic,
      accuracy: s.total > 0 ? Math.round((s.earned / s.total) * 100) : 100,
    }))
    .filter((t) => t.accuracy < 75)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5)
    .map((t) => ({
      ...t,
      priority: t.accuracy < 55 ? ("High" as const) : ("Medium" as const),
    }));

  // Revision candidates: completed with mastery < 80 or in_progress
  const revisionLessons = lessons
    .filter((l) => {
      const p = progress[l.id];
      return p && (p.status === "in_progress" || (p.status === "completed" && p.masteryScore < 80));
    })
    .slice(0, 4);

  const dueFlashcardCount = flashcards.filter((c) => c.nextReviewAt <= nowMs).length;
  const examPriorityCount = lessons.filter((l) => l.priority === "Essential").length;

  const modeLabels: Record<LearningMode, string> = {
    crash: "Crash Course Mode prioritizes high-yield essential syntax and exam concepts.",
    complete: "Complete Course Mode follows prerequisites sequentially across Core Web Design.",
    advanced: "Advanced Mode emphasizes modern CSS, async JS internals, and professional patterns.",
    exam: "Examination Mode highlights high-weight theory, practicals, viva, and weak-topic drills.",
  };

  return {
    nextLesson: nextUnmet,
    revisionLessons,
    weakTopics,
    dueFlashcardCount,
    examPriorityCount,
    rationale: modeLabels[mode],
  };
}
