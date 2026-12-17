export type TrackId = "track-a" | "track-b" | "track-c" | "track-d" | "track-e";

export type LearningMode = "crash" | "complete" | "advanced" | "exam";

export type SubjectArea = "web" | "html" | "css" | "javascript" | "browser" | "fullstack" | "security";

export interface TrackDefinition {
  id: TrackId;
  code: "A" | "B" | "C" | "D" | "E";
  title: string;
  subtitle: string;
  description: string;
  priority: "Core University" | "Professional" | "Extension" | "Optional Security" | "Exam Prep";
  moduleIds: string[];
}

export interface LessonMeta {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subject: SubjectArea;
  track: TrackId;
  estimatedMinutes: number;
  priority: "Essential" | "Core" | "Enrichment" | "Optional";
  prerequisites: string[];
  bookRef: {
    chapters: number[];
    pages: string;
    section?: string;
  };
  tags: string[];
  modes: LearningMode[];
  labId?: string;
}

export interface GuidedStepAssertion {
  kind: "dom-exists" | "dom-text" | "dom-attr" | "css-computed" | "js-eval";
  selector?: string;
  attr?: string;
  expected?: string;
  cssProperty?: string;
  jsExpression?: string;
  description: string;
}

export interface GuidedCodingStep {
  stepNumber: number;
  instruction: string;
  hints: [string, string, string, string]; // Conceptual, Syntax, Partial, Complete Explained Solution
  assertion: GuidedStepAssertion;
  solutionSnippet: string;
}

export interface LessonComparisonRow {
  feature: string;
  leftConcept: string;
  rightConcept: string;
}

export interface LessonMistake {
  wrongCode: string;
  whyItFails: string;
  correctedCode: string;
}

export interface LessonDetail extends LessonMeta {
  introduction: string;
  definition: string;
  whyItExists: string;
  syntax: {
    code: string;
    language: "html" | "css" | "javascript" | "http" | "sql" | "bash";
    highlights: string[];
  };
  lineByLine: { line: string; explanation: string }[];
  whenAndWhere: string[];
  whenNotToUse: string[];
  howItWorks: {
    explanation: string;
    flowSteps: string[];
  };
  liveExample: {
    html: string;
    css: string;
    js: string;
    description: string;
  };
  comparison: {
    leftTitle: string;
    rightTitle: string;
    rows: LessonComparisonRow[];
  };
  commonMistakes: LessonMistake[];
  guidedCoding: {
    starterHtml: string;
    starterCss: string;
    starterJs: string;
    steps: GuidedCodingStep[];
  };
  independentPractice: {
    prompt: string;
    requirements: string[];
    acceptanceCriteria: GuidedStepAssertion[];
    sampleSolution: { html: string; css: string; js: string };
  };
  examQuestions: {
    theory: { marks: number; question: string; modelAnswer: string }[];
    practical: { marks: number; prompt: string; rubric: string[] };
    viva: { question: string; answer: string }[];
  };
  revision: {
    summaryBullets: string[];
    keySyntax: string[];
    recallPrompts: { prompt: string; answer: string }[];
  };
  masteryCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  standardClarification?: string;
}

export interface ModuleDefinition {
  id: string;
  number: number;
  title: string;
  track: TrackId;
  subject: SubjectArea;
  bookChapters: number[];
  bookPages: string;
  summary: string;
  estimatedHours: number;
  prerequisites: string[];
  lessons: LessonMeta[];
}

export type QuestionType =
  | "mcq"
  | "multi-select"
  | "true-false"
  | "fill-blank"
  | "match"
  | "syntax-correction"
  | "identify-error"
  | "predict-output"
  | "explain-output"
  | "complete-code"
  | "write-code"
  | "short-answer"
  | "long-answer"
  | "comparison"
  | "diagram-based"
  | "practical-coding"
  | "viva"
  | "design-challenge"
  | "debugging"
  | "scenario";

export interface PracticeQuestion {
  id: string;
  moduleId: string;
  subject: SubjectArea;
  topic: string;
  type: QuestionType;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  marks: 2 | 3 | 5 | 10 | 15;
  estimatedMinutes: number;
  learningObjective: string;
  sourceRef: string;
  isRepresentative: true;
  prompt: string;
  codeSnippet?: string;
  diagramAscii?: string;
  options?: string[];
  matchPairs?: { left: string; right: string }[];
  correctAnswer: string | string[] | number | number[] | boolean;
  rubric?: string[];
  explanation: string;
}

export interface ProjectSpecification {
  id: string;
  number: number;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  track: TrackId;
  estimatedHours: number;
  bookRef?: string;
  brief: string;
  learningObjectives: string[];
  requirements: string[];
  starterFiles: Record<string, string>;
  referenceSolution: Record<string, string>;
  milestones: { id: string; title: string; checkDescription: string; assertion?: GuidedStepAssertion }[];
  accessibilityChecklist: string[];
  codeQualityChecklist: string[];
  responsiveRequirements: string[];
}

export interface ReferenceEntry {
  id: string;
  category: "html" | "css" | "javascript" | "security";
  name: string;
  definition: string;
  syntax: string;
  parametersOrValues: string[];
  returnValue?: string;
  exampleCode: { html: string; css: string; js: string };
  commonMistakes: string[];
  relatedConcepts: string[];
  browserCompatibility: string;
  relatedLessonIds: string[];
  obsoleteWarning?: string;
  bookRef?: string;
}
