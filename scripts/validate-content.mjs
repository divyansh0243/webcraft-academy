import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function parseExportedArray(filePath) {
  const raw = fs.readFileSync(filePath, "utf-8");
  const eqIdx = raw.indexOf("=");
  const bracketIdx = raw.indexOf("[", eqIdx);
  const lastSemi = raw.lastIndexOf("];");
  if (bracketIdx < 0 || lastSemi < 0) {
    throw new Error(`Could not locate exported JSON array in ${filePath}`);
  }
  const jsonText = raw.slice(bracketIdx, lastSemi + 1);
  return JSON.parse(jsonText);
}

const modulesDir = path.join(ROOT, "src/data/curriculum/modules");
const modFiles = fs.readdirSync(modulesDir).filter((f) => f.endsWith(".ts")).sort();
if (modFiles.length !== 24) {
  throw new Error(`Expected 24 modules, found ${modFiles.length}`);
}

const allLessons = [];
const lessonIds = new Set();
const coveredChapters = new Set();

for (const mf of modFiles) {
  const lessons = parseExportedArray(path.join(modulesDir, mf));
  for (const les of lessons) {
    if (lessonIds.has(les.id)) throw new Error(`Duplicate lesson ID: ${les.id}`);
    lessonIds.add(les.id);
    allLessons.push(les);

    for (const ch of les.bookRef?.chapters ?? []) coveredChapters.add(ch);

    const requiredStrings = ["introduction", "definition", "whyItExists"];
    for (const field of requiredStrings) {
      if (!les[field] || typeof les[field] !== "string" || !les[field].trim()) {
        throw new Error(`Lesson ${les.id} missing section: ${field}`);
      }
    }
    if (!les.syntax?.code?.trim()) throw new Error(`Lesson ${les.id} missing syntax.code`);
    if (!les.lineByLine?.length) throw new Error(`Lesson ${les.id} missing lineByLine`);
    if (!les.whenAndWhere?.length || !les.whenNotToUse?.length) throw new Error(`Lesson ${les.id} missing usage guidance`);
    if (!les.howItWorks?.explanation || !les.howItWorks?.flowSteps?.length) throw new Error(`Lesson ${les.id} missing howItWorks`);
    if (!les.liveExample?.html && !les.liveExample?.css && !les.liveExample?.js) {
      throw new Error(`Lesson ${les.id} missing runnable liveExample code`);
    }
    if (!les.comparison?.rows?.length) throw new Error(`Lesson ${les.id} missing comparison`);
    if (!les.commonMistakes?.length) throw new Error(`Lesson ${les.id} missing commonMistakes`);
    if (!les.guidedCoding?.steps?.length) throw new Error(`Lesson ${les.id} missing guidedCoding steps`);
    for (const step of les.guidedCoding.steps) {
      if (!Array.isArray(step.hints) || step.hints.length !== 4) {
        throw new Error(`Lesson ${les.id} step ${step.stepNumber} must have 4 progressive hints`);
      }
    }
    if (!les.independentPractice?.prompt) throw new Error(`Lesson ${les.id} missing independentPractice`);
    if (!les.examQuestions?.theory?.length || !les.examQuestions?.viva?.length) throw new Error(`Lesson ${les.id} missing examQuestions`);
    if (!les.revision?.summaryBullets?.length) throw new Error(`Lesson ${les.id} missing revision`);
    if (!les.masteryCheck?.question || !les.masteryCheck?.options?.length) throw new Error(`Lesson ${les.id} missing masteryCheck`);
  }
}

if (allLessons.length < 250) {
  throw new Error(`Expected >= 250 lessons, found ${allLessons.length}`);
}

for (let ch = 1; ch <= 65; ch++) {
  if (!coveredChapters.has(ch)) {
    throw new Error(`Textbook chapter ${ch} is not covered by any lesson!`);
  }
}

// Validate Question Shards
const qDir = path.join(ROOT, "src/data/questions");
const qFiles = fs.readdirSync(qDir).filter((f) => f.startsWith("qb_") && f.endsWith(".ts")).sort();
const allQuestions = [];
const questionIds = new Set();
const seenTypes = new Set();

for (const qf of qFiles) {
  const qs = parseExportedArray(path.join(qDir, qf));
  for (const q of qs) {
    if (questionIds.has(q.id)) throw new Error(`Duplicate question ID: ${q.id}`);
    questionIds.add(q.id);
    seenTypes.add(q.type);
    if (q.isRepresentative !== true) throw new Error(`Question ${q.id} must mark isRepresentative: true`);
    allQuestions.push(q);
  }
}

if (allQuestions.length < 1000) {
  throw new Error(`Expected >= 1,000 questions, found ${allQuestions.length}`);
}
if (seenTypes.size < 20) {
  throw new Error(`Expected all 20 QuestionTypes covered, found ${seenTypes.size}: ${[...seenTypes].join(", ")}`);
}

// Validate Projects
const projects = parseExportedArray(path.join(ROOT, "src/data/projects/projects.ts"));
if (projects.length !== 30) throw new Error(`Expected 30 projects, found ${projects.length}`);
const levelCounts = { Beginner: 0, Intermediate: 0, Advanced: 0 };
for (const p of projects) {
  levelCounts[p.level] = (levelCounts[p.level] || 0) + 1;
  if (!p.starterFiles["index.html"] || !p.referenceSolution["index.html"]) {
    throw new Error(`Project ${p.id} missing starter/reference HTML`);
  }
}
if (levelCounts.Beginner !== 10 || levelCounts.Intermediate !== 10 || levelCounts.Advanced !== 10) {
  throw new Error(`Project level balance incorrect: ${JSON.stringify(levelCounts)}`);
}

// Validate Reference Entries
const refs = parseExportedArray(path.join(ROOT, "src/data/reference/reference.ts"));
if (refs.length < 150) throw new Error(`Expected >= 150 reference entries, found ${refs.length}`);

console.log(JSON.stringify({
  status: "OK",
  modules: modFiles.length,
  lessons: allLessons.length,
  coveredChapters: coveredChapters.size,
  questions: allQuestions.length,
  questionTypes: seenTypes.size,
  projects: projects.length,
  projectLevels: levelCounts,
  referenceEntries: refs.length,
}, null, 2));
