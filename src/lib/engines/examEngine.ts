import type { PracticeQuestion } from "../../types/curriculum";

export type ExamFormatId = "30-mark" | "50-mark" | "70-mark" | "practical" | "viva";

export interface ExamBlueprint {
  id: ExamFormatId;
  title: string;
  totalMarks: number;
  durationMinutes: number;
  description: string;
  disclaimer: string;
}

export const EXAM_BLUEPRINTS: ExamBlueprint[] = [
  {
    id: "30-mark",
    title: "Mid-Semester Representative Paper (30 Marks)",
    totalMarks: 30,
    durationMinutes: 60,
    description: "Section A: 5 x 2-mark foundational questions; Section B: 2 x 5-mark applied explanations; Section C: 1 x 10-mark practical construction.",
    disclaimer: "Representative university practice paper inspired by Chapter 64 — not an official SAU paper.",
  },
  {
    id: "50-mark",
    title: "Comprehensive Term Practice Paper (50 Marks)",
    totalMarks: 50,
    durationMinutes: 90,
    description: "Balanced objective, code-tracing, debugging, and 10-mark system design questions across HTML, CSS, and JavaScript.",
    disclaimer: "Representative university practice paper — not an official institutional examination.",
  },
  {
    id: "70-mark",
    title: "End-Semester Full Syllabus Mock (70 Marks)",
    totalMarks: 70,
    durationMinutes: 150,
    description: "Full-breadth theory + practical coding + output prediction covering Track A core modules.",
    disclaimer: "Representative university practice paper — not an official institutional examination.",
  },
  {
    id: "practical",
    title: "Practical Laboratory Assessment",
    totalMarks: 40,
    durationMinutes: 75,
    description: "Hands-on code writing, syntax correction, and debugging tasks evaluated against DOM & JS checks.",
    disclaimer: "Representative practical examination simulation.",
  },
  {
    id: "viva",
    title: "Oral Viva Voce Simulator",
    totalMarks: 20,
    durationMinutes: 25,
    description: "Rapid conceptual + example-first viva cards modeled on textbook Chapters 22 and 34.",
    disclaimer: "Representative oral examination preparation session.",
  },
];

export function buildExamPaper(
  bank: PracticeQuestion[],
  format: ExamFormatId,
  subjectFilter?: string
): { blueprint: ExamBlueprint; questions: PracticeQuestion[] } {
  const blueprint = EXAM_BLUEPRINTS.find((b) => b.id === format) ?? EXAM_BLUEPRINTS[0];
  const filtered = subjectFilter && subjectFilter !== "all"
    ? bank.filter((q) => q.subject === subjectFilter)
    : bank;
  const pool = filtered.length >= 10 ? filtered : bank;

  let chosen: PracticeQuestion[] = [];
  if (format === "practical") {
    chosen = pool
      .filter((q) =>
        ["write-code", "practical-coding", "complete-code", "syntax-correction", "debugging"].includes(q.type)
      )
      .slice(0, 8);
  } else if (format === "viva") {
    chosen = pool.filter((q) => q.type === "viva" || q.marks === 2).slice(0, 10);
  } else {
    const targetMarks = blueprint.totalMarks;
    const picked: PracticeQuestion[] = [];
    let running = 0;
    const twoMark = pool.filter((q) => q.marks === 2);
    const threeOrFive = pool.filter((q) => q.marks === 3 || q.marks === 5);
    const tenOrFifteen = pool.filter((q) => q.marks === 10 || q.marks === 15);

    for (const q of [...twoMark.slice(0, 8), ...threeOrFive.slice(0, 6), ...tenOrFifteen.slice(0, 3)]) {
      if (running + q.marks <= targetMarks) {
        picked.push(q);
        running += q.marks;
      }
    }
    chosen = picked;
  }

  return { blueprint, questions: chosen };
}

export function gradeObjectiveQuestion(
  question: PracticeQuestion,
  userResponse: unknown
): { isCorrect: boolean; earnedMarks: number; needsSelfReview: boolean } {
  if (
    ["long-answer", "short-answer", "comparison", "design-challenge", "viva", "explain-output"].includes(
      question.type
    )
  ) {
    // Rubric-graded open response: award provisional marks if self-marked true
    const selfPassed = userResponse === true || userResponse === "self-pass";
    return {
      isCorrect: selfPassed,
      earnedMarks: selfPassed ? question.marks : 0,
      needsSelfReview: true,
    };
  }

  if (question.type === "multi-select" && Array.isArray(question.correctAnswer) && Array.isArray(userResponse)) {
    const expected = [...question.correctAnswer].map(String).sort().join(",");
    const actual = [...userResponse].map(String).sort().join(",");
    const ok = expected === actual;
    return { isCorrect: ok, earnedMarks: ok ? question.marks : 0, needsSelfReview: false };
  }

  if (typeof question.correctAnswer === "boolean") {
    const ok = Boolean(userResponse) === question.correctAnswer;
    return { isCorrect: ok, earnedMarks: ok ? question.marks : 0, needsSelfReview: false };
  }

  if (typeof question.correctAnswer === "number") {
    const ok = Number(userResponse) === question.correctAnswer;
    return { isCorrect: ok, earnedMarks: ok ? question.marks : 0, needsSelfReview: false };
  }

  const normalizedActual = String(userResponse ?? "").trim().replace(/\s+/g, " ").toLowerCase();
  const normalizedExpected = String(question.correctAnswer).trim().replace(/\s+/g, " ").toLowerCase();
  const ok = normalizedActual.length > 0 && normalizedActual === normalizedExpected;
  return { isCorrect: ok, earnedMarks: ok ? question.marks : 0, needsSelfReview: false };
}
