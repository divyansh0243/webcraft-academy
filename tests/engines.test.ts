import { describe, expect, it } from "vitest";
import { getDueFlashcards, scheduleNextFlashcardReview } from "../src/lib/engines/spacedRepetition";
import { computeDeterministicRecommendations } from "../src/lib/engines/recommender";
import { buildExamPaper, gradeObjectiveQuestion } from "../src/lib/engines/examEngine";
import { buildSandboxedSrcDoc, instrumentStudentJs } from "../src/lib/engines/evaluator";
import type { LessonMeta, PracticeQuestion } from "../src/types/curriculum";
import type { FlashcardRecord } from "../src/types/user";

describe("Spaced Repetition Engine", () => {
  const baseCard: FlashcardRecord = {
    cardId: "fc-1",
    lessonId: "m01-l01",
    topic: "HTTP",
    front: "What does GET signify?",
    back: "Safe idempotent read",
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewAt: 1000,
  };

  it("advances along 1 -> 3 -> 7 -> 14 -> 30d intervals on good ratings", () => {
    const now = 1_700_000_000_000;
    const c1 = scheduleNextFlashcardReview(baseCard, "good", undefined, now);
    expect(c1.intervalDays).toBe(1);
    expect(c1.repetitions).toBe(1);

    const c2 = scheduleNextFlashcardReview(c1, "good", undefined, now);
    expect(c2.intervalDays).toBe(3);

    const c3 = scheduleNextFlashcardReview(c2, "good", undefined, now);
    expect(c3.intervalDays).toBe(7);

    const c4 = scheduleNextFlashcardReview(c3, "good", undefined, now);
    expect(c4.intervalDays).toBe(14);

    const c5 = scheduleNextFlashcardReview(c4, "good", undefined, now);
    expect(c5.intervalDays).toBe(30);
  });

  it("resets repetition counter on 'again' rating and filters due cards", () => {
    const reviewed = scheduleNextFlashcardReview({ ...baseCard, repetitions: 3, intervalDays: 14 }, "again", undefined, 5000);
    expect(reviewed.repetitions).toBe(0);
    expect(reviewed.intervalDays).toBe(1);
    expect(getDueFlashcards([baseCard, reviewed], 2000)).toHaveLength(1);
  });
});

describe("Deterministic Recommender Engine", () => {
  const sampleLessons: LessonMeta[] = [
    { id: "m01-l01", moduleId: "m01", order: 1, title: "URLs", subject: "web", track: "track-a", estimatedMinutes: 10, priority: "Essential", prerequisites: [], bookRef: { chapters: [1], pages: "7-8" }, tags: [], modes: ["crash", "complete"] },
    { id: "m01-l02", moduleId: "m01", order: 2, title: "DNS", subject: "web", track: "track-a", estimatedMinutes: 12, priority: "Core", prerequisites: ["m01-l01"], bookRef: { chapters: [1], pages: "9-10" }, tags: [], modes: ["complete"] },
  ];

  it("recommends prerequisite-ready uncompleted lesson and flags weak topics", () => {
    const rec = computeDeterministicRecommendations({
      lessons: sampleLessons,
      progress: {
        "m01-l01": { lessonId: "m01-l01", moduleId: "m01", status: "completed", masteryScore: 90, timeSpentSeconds: 600 },
      },
      examAttempts: [
        {
          attemptId: "a1", uid: "u1", examId: "30-mark", examTitle: "Mock", mode: "timed", status: "graded",
          score: 50, totalMarks: 10, earnedMarks: 5, durationSeconds: 300,
          topicBreakdown: { "Flexbox": { earned: 1, total: 5 } },
        },
      ],
      flashcards: [],
      mode: "complete",
    });

    expect(rec.nextLesson?.id).toBe("m01-l02");
    expect(rec.weakTopics[0]?.topic).toBe("Flexbox");
    expect(rec.weakTopics[0]?.priority).toBe("High");
  });
});

describe("Exam Engine", () => {
  const bank: PracticeQuestion[] = [
    { id: "q1", moduleId: "m01", subject: "html", topic: "Doctype", type: "mcq", difficulty: "Beginner", marks: 2, estimatedMinutes: 2, learningObjective: "", sourceRef: "Ch 2", isRepresentative: true, prompt: "Pick", options: ["A", "B"], correctAnswer: 1, explanation: "B" },
    { id: "q2", moduleId: "m01", subject: "html", topic: "Tags", type: "multi-select", difficulty: "Beginner", marks: 2, estimatedMinutes: 2, learningObjective: "", sourceRef: "Ch 3", isRepresentative: true, prompt: "Multi", options: ["A", "B", "C"], correctAnswer: [0, 2], explanation: "AC" },
    { id: "q3", moduleId: "m01", subject: "css", topic: "Grid", type: "true-false", difficulty: "Beginner", marks: 2, estimatedMinutes: 1, learningObjective: "", sourceRef: "Ch 15", isRepresentative: true, prompt: "TF", correctAnswer: false, explanation: "False" },
  ];

  it("grades MCQ, multi-select, and true-false objectively", () => {
    expect(gradeObjectiveQuestion(bank[0], 1).isCorrect).toBe(true);
    expect(gradeObjectiveQuestion(bank[0], 0).isCorrect).toBe(false);
    expect(gradeObjectiveQuestion(bank[1], [2, 0]).isCorrect).toBe(true);
    expect(gradeObjectiveQuestion(bank[2], false).earnedMarks).toBe(2);
    expect(buildExamPaper(bank, "30-mark").questions.length).toBeGreaterThan(0);
  });
});

describe("Sandbox & Infinite Loop Evaluator", () => {
  it("instruments while/for loops with step budget guard", () => {
    const out = instrumentStudentJs("while(true){}");
    expect(out).toContain("__wcStep()");
    expect(out).toContain("Execution halted: potential infinite loop");
  });

  it("escapes </script> sequences inside assertions cleanly", () => {
    const doc = buildSandboxedSrcDoc({
      runId: "r1",
      html: "<p>Safe</p>",
      css: "",
      js: "",
      assertions: [{ kind: "dom-text", selector: "p", expected: "</script><script>alert(1)</script>", description: "Safe check" }],
    });
    expect(doc).toContain("<\\/script>");
    expect(doc).not.toContain('expected":"</script>');
  });
});
