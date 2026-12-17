import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, PlusCircle, Target } from "lucide-react";
import { loadAllQuestions } from "../data/questions/loader";
import type { PracticeQuestion, QuestionType, SubjectArea } from "../types/curriculum";
import { gradeObjectiveQuestion } from "../lib/engines/examEngine";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";
import { CodeBlock } from "../components/ui/CodeBlock";

const QUESTION_TYPES: ("all" | QuestionType)[] = [
  "all", "mcq", "multi-select", "true-false", "fill-blank", "match",
  "syntax-correction", "identify-error", "predict-output", "explain-output",
  "complete-code", "write-code", "short-answer", "long-answer", "comparison",
  "diagram-based", "practical-coding", "viva", "design-challenge", "debugging", "scenario",
];

export function PracticeArenaPage() {
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [subject, setSubject] = useState<"all" | SubjectArea>("all");
  const [qType, setQType] = useState<"all" | QuestionType>("all");
  const [diff, setDiff] = useState<"all" | "Beginner" | "Intermediate" | "Advanced">("all");
  const [idx, setIdx] = useState(0);
  const [response, setResponse] = useState<unknown>(null);
  const [checked, setChecked] = useState<{ isCorrect: boolean; earnedMarks: number; needsSelfReview: boolean } | null>(null);
  const [addedFlashcard, setAddedFlashcard] = useState(false);

  const { upsertFlashcard, logStudyMinutes } = useStudentStore();

  useEffect(() => {
    let cancel = false;
    void loadAllQuestions().then((all) => {
      if (!cancel) {
        setQuestions(all);
        setLoading(false);
      }
    });
    return () => { cancel = true; };
  }, []);

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      if (subject !== "all" && q.subject !== subject) return false;
      if (qType !== "all" && q.type !== qType) return false;
      if (diff !== "all" && q.difficulty !== diff) return false;
      return true;
    });
  }, [questions, subject, qType, diff]);

  const active = filtered[idx] ?? filtered[0] ?? null;

  const resetCurrent = (nextIdx: number) => {
    setIdx(Math.max(0, Math.min(filtered.length - 1, nextIdx)));
    setResponse(null);
    setChecked(null);
    setAddedFlashcard(false);
  };

  if (loading) return <div className="wc-card">Loading 1,132 practice drills...</div>;

  const handleCheck = async () => {
    if (!active) return;
    const res = gradeObjectiveQuestion(active, response);
    setChecked(res);
    await logStudyMinutes(Math.max(1, active.estimatedMinutes), 1, 0);
  };

  const handleSendToFlashcards = async () => {
    if (!active) return;
    await upsertFlashcard({
      cardId: `fc-${active.id}`,
      lessonId: active.moduleId,
      topic: active.topic,
      front: active.prompt,
      back: `${String(active.correctAnswer)} — ${active.explanation}`,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewAt: Date.now(),
    });
    setAddedFlashcard(true);
  };

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <div>
        <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Target size={20} style={{ color: "var(--accent-primary)" }} /> Practice &amp; Question Arena ({questions.length} Drills)
        </h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Representative drills spanning all 20 exam formats, oral viva cards, output prediction, and interactive debugging traps.
        </p>
      </div>

      {/* Filters */}
      <div className="wc-card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem" }}>
        <label className="lab-field"><span>Subject</span>
          <select className="wc-select" value={subject} onChange={(e) => { setSubject(e.target.value as typeof subject); setIdx(0); setResponse(null); setChecked(null); }}>
            <option value="all">All Subjects</option>
            <option value="web">Web Architecture</option>
            <option value="html">HTML5</option>
            <option value="css">CSS3</option>
            <option value="javascript">JavaScript</option>
            <option value="browser">Browser &amp; DOM</option>
            <option value="fullstack">Full-Stack</option>
            <option value="security">Security</option>
          </select>
        </label>
        <label className="lab-field"><span>Question Format (20 Types)</span>
          <select className="wc-select" value={qType} onChange={(e) => { setQType(e.target.value as typeof qType); setIdx(0); setResponse(null); setChecked(null); }}>
            {QUESTION_TYPES.map((t) => <option key={t} value={t}>{t === "all" ? "All 20 Formats" : t}</option>)}
          </select>
        </label>
        <label className="lab-field"><span>Difficulty</span>
          <select className="wc-select" value={diff} onChange={(e) => { setDiff(e.target.value as typeof diff); setIdx(0); setResponse(null); setChecked(null); }}>
            <option value="all">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </label>
      </div>

      {active ? (
        <div className="wc-card" style={{ display: "grid", gap: "1rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              <span className="wc-badge wc-badge--accent">{active.type}</span>
              <span className={`wc-badge wc-subj-${active.subject}`}>{active.subject.toUpperCase()}</span>
              <span className="wc-badge">{active.difficulty}</span>
              <span className="wc-badge">{active.marks} Marks</span>
              <span className="wc-badge">{active.topic}</span>
            </div>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
              Question {idx + 1} of {filtered.length}
            </span>
          </div>

          <h2 style={{ fontSize: "var(--text-md)" }}><RichText text={active.prompt} /></h2>

          {active.diagramAscii && <pre className="lab-code"><code>{active.diagramAscii}</code></pre>}
          {active.codeSnippet && (
            <CodeBlock
              code={active.codeSnippet}
              language={active.subject === "css" ? "css" : active.subject === "html" ? "html" : "javascript"}
              title={active.topic}
            />
          )}

          {/* Question Input Modes */}
          {active.type === "mcq" && active.options && (
            <div style={{ display: "grid", gap: "0.4rem" }}>
              {active.options.map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  className="wc-btn"
                  style={{
                    justifyContent: "flex-start",
                    textAlign: "left",
                    height: "auto",
                    padding: "0.6rem 0.8rem",
                    borderColor: response === i ? "var(--accent-primary)" : undefined,
                    background: response === i ? "var(--accent-soft)" : undefined,
                  }}
                  onClick={() => setResponse(i)}
                >
                  {String.fromCharCode(65 + i)}. {opt}
                </button>
              ))}
            </div>
          )}

          {active.type === "multi-select" && active.options && (
            <div style={{ display: "grid", gap: "0.4rem" }}>
              {active.options.map((opt, i) => {
                const selected = Array.isArray(response) ? (response as number[]) : [];
                const isOn = selected.includes(i);
                return (
                  <label key={opt} className="lab-check card" style={{ padding: "0.55rem 0.75rem" }}>
                    <input
                      type="checkbox"
                      checked={isOn}
                      onChange={(e) => {
                        const next = e.target.checked ? [...selected, i] : selected.filter((x) => x !== i);
                        setResponse(next);
                      }}
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
          )}

          {active.type === "true-false" && (
            <div style={{ display: "flex", gap: "0.6rem" }}>
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  className={`wc-btn ${response === val ? "wc-btn--primary" : ""}`}
                  onClick={() => setResponse(val)}
                >
                  {val ? "True" : "False"}
                </button>
              ))}
            </div>
          )}

          {active.type !== "mcq" && active.type !== "multi-select" && active.type !== "true-false" && (
            <div style={{ display: "grid", gap: "0.5rem" }}>
              {active.matchPairs && (
                <div className="kv-grid">
                  {active.matchPairs.map((pair) => (
                    <div key={pair.left} className="kv-item">
                      <strong>{pair.left}</strong>
                      <span>{pair.right}</span>
                    </div>
                  ))}
                </div>
              )}
              <textarea
                className="wc-textarea mono"
                rows={4}
                value={typeof response === "string" ? response : ""}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Type your exact answer, code, or explanation..."
              />
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.6rem" }}>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button type="button" className="wc-btn wc-btn--sm" disabled={idx === 0} onClick={() => resetCurrent(idx - 1)}>Previous</button>
              <button type="button" className="wc-btn wc-btn--sm" disabled={idx >= filtered.length - 1} onClick={() => resetCurrent(idx + 1)}>Next Question</button>
            </div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              <button type="button" className="wc-btn wc-btn--sm" onClick={() => void handleSendToFlashcards()}>
                <PlusCircle size={14} /> {addedFlashcard ? "Added to Flashcards" : "Add to Flashcards"}
              </button>
              <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleCheck()}>
                <CheckCircle2 size={14} /> Check Answer
              </button>
            </div>
          </div>

          {checked && (
            <div className={checked.isCorrect ? "badge-ok" : "badge-warn"} style={{ display: "grid", gap: "0.35rem" }}>
              <strong>
                {checked.needsSelfReview
                  ? "Model Answer & Grading Rubric Revealed (Self-Review)"
                  : checked.isCorrect
                    ? `Correct! (+${checked.earnedMarks} marks)`
                    : "Review Reference Answer:"}
              </strong>
              <div><strong>Answer:</strong> <RichText text={Array.isArray(active.correctAnswer) ? active.correctAnswer.join(", ") : String(active.correctAnswer)} /></div>
              {active.rubric && <div><strong>Rubric:</strong> {active.rubric.join(" | ")}</div>}
              <div><RichText text={active.explanation} /></div>
            </div>
          )}
        </div>
      ) : (
        <div className="wc-card">No questions match those filters.</div>
      )}
    </div>
  );
}
