import type { TrackDefinition } from "../../types/curriculum";

export const LEARNING_TRACKS: TrackDefinition[] = [
  {
    id: "track-a",
    code: "A",
    title: "University Web Design",
    subtitle: "Primary B.Tech CSE Core Pathway (Representative Preparation)",
    description:
      "Complete HTML, CSS, JavaScript, browser fundamentals, responsive design, DOM events, forms, and practical exam readiness. Completable cleanly without backend or security extensions.",
    priority: "Core University",
    moduleIds: [
      "m01", "m02", "m03", "m04", "m05", "m06",
      "m07", "m08", "m09", "m10", "m11", "m12",
      "m13", "m14", "m15", "m17", "m18", "m20", "m21",
    ],
  },
  {
    id: "track-b",
    code: "B",
    title: "Professional Frontend Development",
    subtitle: "Modern CSS Architecture, Async Internals & Browser Engineering",
    description:
      "Advanced HTML content models, @layer, @scope, subgrid, component galleries, execution contexts, event loop, Canvas, Workers, Core Web Vitals, TypeScript, and UI architecture.",
    priority: "Professional",
    moduleIds: ["m06", "m10", "m13", "m14", "m15", "m16", "m18", "m19", "m22"],
  },
  {
    id: "track-c",
    code: "C",
    title: "Backend & Full-Stack Development",
    subtitle: "Node.js, Express 5, REST Contracts, PostgreSQL, Caching, Queues & Cloud DevOps",
    description:
      "Complete Full-Stack engineering pathway covering Node streams & backpressure, Express middleware, REST API contracts, PostgreSQL normalization/indexing/ACID transactions, Redis caching, SSE/WebSockets, Auth/JWT, and Docker CI/CD.",
    priority: "Extension",
    moduleIds: ["m23", "m25", "m26"],
  },
  {
    id: "track-d",
    code: "D",
    title: "Web Security (Optional)",
    subtitle: "Defensive Frontend Engineering & Isolated Lab Practice",
    description:
      "Dedicated defensive application-security module organized strictly as optional educational material using isolated synthetic browser demonstrations—never directed at unauthorized live systems.",
    priority: "Optional Security",
    moduleIds: ["m24"],
  },
  {
    id: "track-e",
    code: "E",
    title: "Examination & Revision",
    subtitle: "Mock Papers, Viva Cards, Output Prediction & Spaced Repetition",
    description:
      "Timed 30/50/70-mark representative university practice examinations, practical coding labs, 150+ interactive viva cards, 1,132 question drills, and automated flashcard scheduling.",
    priority: "Exam Prep",
    moduleIds: ["m01", "m02", "m05", "m07", "m09", "m12", "m13", "m17", "m18", "m20", "m21"],
  },
];
