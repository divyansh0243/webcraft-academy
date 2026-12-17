import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Clock, GraduationCap, Play } from "lucide-react";
import { loadAllQuestions } from "../data/questions/loader";
import {
  buildExamPaper,
  EXAM_BLUEPRINTS,
  gradeObjectiveQuestion,
  type ExamFormatId,
} from "../lib/engines/examEngine";
import type { PracticeQuestion } from "../types/curriculum";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";
import { CodeBlock } from "../components/ui/CodeBlock";

export function ExamCenterPage() {
  const { user } = useAuth();
  const { examAttempts, recordExamAttempt, logStudyMinutes } = useStudentStore();

  const [bank, setBank] = useState<PracticeQuestion[]>([]);
  const [format, setFormat] = useState<ExamFormatId>("30-mark");
  const [subject, setSubject] = useState("all");
  const [paper, setPaper] = useState<PracticeQuestion[] | null>(null);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [resultSummary, setResultSummary] = useState<{
    earned: number;
    total: number;
    pct: number;
    weakTopics: string[];
  } | null>(null);

  useEffect(() => {
    let cancel = false;
    void loadAllQuestions().then((all) => {
      if (!cancel) setBank(all);
    });
    return () => { cancel = true; };
  }, []);

  useEffect(() => {
    if (!paper || submitted || secondsLeft <= 0) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [paper, submitted, secondsLeft]);

  const startExam = (fmt: ExamFormatId) => {
    if (!bank.length) return;
    const built = buildExamPaper(bank, fmt, subject);
    setFormat(fmt);
    setPaper(built.questions);
    setAnswers({});
    setSecondsLeft(built.blueprint.durationMinutes * 60);
    setSubmitted(false);
    setResultSummary(null);
  };

  const handleSubmitExam = async () => {
    if (!paper) return;
    let earned = 0;
    let total = 0;
    const topicBreakdown: Record<string, { earned: number; total: number }> = {};

    for (const q of paper) {
      const graded = gradeObjectiveQuestion(q, answers[q.id]);
      earned += graded.earnedMarks;
      total += q.marks;
      if (!topicBreakdown[q.topic]) topicBreakdown[q.topic] = { earned: 0, total: 0 };
      topicBreakdown[q.topic].earned += graded.earnedMarks;
      topicBreakdown[q.topic].total += q.marks;
    }

    const pct = total > 0 ? Math.round((earned / total) * 100) : 0;
    const weakTopics = Object.entries(topicBreakdown)
      .filter(([, s]) => s.total > 0 && s.earned / s.total < 0.7)
      .map(([t]) => t);

    const bp = EXAM_BLUEPRINTS.find((b) => b.id === format) ?? EXAM_BLUEPRINTS[0];
    setSubmitted(true);
    setResultSummary({ earned, total, pct, weakTopics });

    const spentSeconds = Math.max(60, bp.durationMinutes * 60 - secondsLeft);
    await recordExamAttempt({
      attemptId: `attempt-${Date.now()}`,
      uid: user?.uid ?? "guest",
      examId: bp.id,
      examTitle: bp.title,
      mode: "timed",
      status: "graded",
      score: pct,
      totalMarks: total,
      earnedMarks: earned,
      durationSeconds: spentSeconds,
      topicBreakdown,
      weakTopics,
      submittedAt: Date.now(),
    });
    await logStudyMinutes(Math.max(1, Math.round(spentSeconds / 60)), paper.length, 0);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
        <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <GraduationCap size={22} style={{ color: "var(--accent-primary)" }} /> Representative University Examination Center
        </h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Timed 30-mark, 50-mark, and 70-mark representative university mock papers, practical coding labs, and oral viva assessments across core web engineering topics.
        </p>
      </div>

      {!paper ? (
        <>
          <div className="wc-card" style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
            <strong style={{ fontSize: "var(--text-sm)" }}>Optional Subject Focus:</strong>
            <select className="wc-select" style={{ maxWidth: 220 }} value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="all">Full Syllabus</option>
              <option value="html">HTML5</option>
              <option value="css">CSS3</option>
              <option value="javascript">JavaScript</option>
              <option value="browser">Browser &amp; DOM</option>
              <option value="security">Web Security</option>
            </select>
          </div>

          <div className="wc-grid-cards">
            {EXAM_BLUEPRINTS.map((bp) => (
              <article key={bp.id} className="wc-card" style={{ display: "grid", gap: "0.65rem", alignContent: "space-between" }}>
                <div style={{ display: "grid", gap: "0.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="wc-badge wc-badge--accent">{bp.totalMarks} Marks</span>
                    <span className="wc-badge"><Clock size={12} /> {bp.durationMinutes} min</span>
                  </div>
                  <h2 style={{ fontSize: "var(--text-md)" }}>{bp.title}</h2>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>{bp.description}</p>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{bp.disclaimer}</p>
                </div>
                <button type="button" className="wc-btn wc-btn--primary" disabled={!bank.length} onClick={() => startExam(bp.id)}>
                  <Play size={15} /> {bank.length ? "Start Timed Paper" : "Loading Bank..."}
                </button>
              </article>
            ))}
          </div>

          {examAttempts.length > 0 && (
            <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
              <h2 style={{ fontSize: "var(--text-md)" }}>Saved Exam History ({examAttempts.length})</h2>
              <div className="wc-table-wrap">
                <table className="wc-table">
                  <thead><tr><th>Examination</th><th>Score</th><th>Duration</th></tr></thead>
                  <tbody>
                    {examAttempts.slice(0, 8).map((att) => (
                      <tr key={att.attemptId}>
                        <td>{att.examTitle}</td>
                        <td><strong>{att.score}%</strong> ({att.earnedMarks}/{att.totalMarks})</td>
                        <td>{Math.round(att.durationSeconds / 60)}m</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        <div style={{ display: "grid", gap: "1rem" }}>
          <div className="wc-card" style={{ position: "sticky", top: 64, zIndex: 20, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
            <div>
              <strong>{EXAM_BLUEPRINTS.find((b) => b.id === format)?.title}</strong>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                {paper.length} Questions &bull; Time Remaining: <strong>{formatTimer(secondsLeft)}</strong>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button type="button" className="wc-btn wc-btn--sm" onClick={() => setPaper(null)}>Exit Paper</button>
              {!submitted && (
                <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleSubmitExam()}>
                  Submit &amp; Grade Exam
                </button>
              )}
            </div>
          </div>

          {resultSummary && (
            <div className="wc-card" style={{ borderColor: "var(--accent-primary)", display: "grid", gap: "0.5rem" }}>
              <h2 style={{ fontSize: "var(--text-lg)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <CheckCircle2 size={20} style={{ color: "var(--status-success)" }} />
                Scored {resultSummary.earned} / {resultSummary.total} Marks ({resultSummary.pct}%)
              </h2>
              {resultSummary.weakTopics.length > 0 && (
                <div className="wc-callout wc-callout--warning">
                  <AlertCircle size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                  Suggested Review Topics: {resultSummary.weakTopics.join(", ")}
                </div>
              )}
            </div>
          )}

          {paper.map((q, index) => {
            const ans = answers[q.id];
            const graded = submitted ? gradeObjectiveQuestion(q, ans) : null;
            return (
              <div key={q.id} className="wc-card" style={{ display: "grid", gap: "0.65rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                  <span>Q{index + 1} &bull; {q.topic} ({q.type})</span>
                  <strong>[{q.marks} Marks]</strong>
                </div>
                <p style={{ fontWeight: 500 }}><RichText text={q.prompt} /></p>
                {q.codeSnippet && (
                  <CodeBlock
                    code={q.codeSnippet}
                    language={q.subject === "css" ? "css" : q.subject === "html" ? "html" : "javascript"}
                    title={q.topic}
                  />
                )}

                {q.options && (q.type === "mcq" || q.type === "true-false") ? (
                  <div style={{ display: "grid", gap: "0.35rem" }}>
                    {q.options.map((opt, oi) => {
                      const val = q.type === "true-false" ? oi === 0 : oi;
                      return (
                        <label key={opt} className="lab-check">
                          <input
                            type="radio"
                            name={q.id}
                            disabled={submitted}
                            checked={ans === val}
                            onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: val }))}
                          />
                          {opt}
                        </label>
                      );
                    })}
                  </div>
                ) : q.options && q.type === "multi-select" ? (
                  <div style={{ display: "grid", gap: "0.35rem" }}>
                    {q.options.map((opt, oi) => {
                      const selected = Array.isArray(ans) ? (ans as number[]) : [];
                      const isOn = selected.includes(oi);
                      return (
                        <label key={opt} className="lab-check">
                          <input
                            type="checkbox"
                            disabled={submitted}
                            checked={isOn}
                            onChange={(e) => {
                              const next = e.target.checked ? [...selected, oi] : selected.filter((x) => x !== oi);
                              setAnswers((prev) => ({ ...prev, [q.id]: next }));
                            }}
                          />
                          {opt}
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ display: "grid", gap: "0.5rem" }}>
                    <textarea
                      className="wc-textarea mono"
                      rows={3}
                      disabled={submitted}
                      value={typeof ans === "string" ? ans : ""}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      placeholder="Write structured response, trace, or code..."
                    />
                    {!submitted && (
                      <label className="lab-check" style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
                        <input
                          type="checkbox"
                          checked={ans === true}
                          onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.checked ? true : "" }))}
                        />
                        Mark self-assessed complete against rubric (for open theory/viva prompts)
                      </label>
                    )}
                  </div>
                )}

                {submitted && graded && (
                  <div className={graded.isCorrect ? "badge-ok" : "badge-warn"}>
                    <strong>Earned {graded.earnedMarks}/{q.marks}.</strong> Model: <RichText text={String(q.correctAnswer)} /> &mdash; <RichText text={q.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
