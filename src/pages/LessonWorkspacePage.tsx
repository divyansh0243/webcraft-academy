import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  HelpCircle,
  Lightbulb,
  StickyNote,
  FlaskConical,
  AlertTriangle,
} from "lucide-react";
import { ALL_LESSON_METAS, getModuleById } from "../data/curriculum";
import { loadLessonDetail } from "../data/curriculum/loader";
import type { LessonDetail } from "../types/curriculum";
import { CodeStudio } from "../components/studio/CodeStudio";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { submitContentCorrectionDoc } from "../lib/firebase/repositories";
import { LabRenderer } from "../labs/LabRegistry";

type StudioMode = "live" | "guided" | "independent";
type MobilePane = "learn" | "code" | "outline";

export function LessonWorkspacePage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const activeId = lessonId || ALL_LESSON_METAS[0]?.id || "m01-l01";

  const { user } = useAuth();
  const {
    progress,
    bookmarks,
    markLessonProgress,
    toggleBookmark,
    upsertNote,
    logStudyMinutes,
  } = useStudentStore();

  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [studioMode, setStudioMode] = useState<StudioMode>("live");
  const [mobilePane, setMobilePane] = useState<MobilePane>("learn");
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  const [evalMessage, setEvalMessage] = useState<{ pass: boolean; details: { pass: boolean; msg: string }[] } | null>(null);
  const [mcqChoice, setMcqChoice] = useState<number | null>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [noteSavedMsg, setNoteSavedMsg] = useState<string | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportType, setReportType] = useState<"typo" | "bug" | "outdated" | "clarification" | "other">("clarification");
  const [reportText, setReportText] = useState("");
  const [reportStatus, setReportStatus] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setStudioMode("live");
    setActiveStepIdx(0);
    setHintLevel(0);
    setEvalMessage(null);
    setMcqChoice(null);
    setNoteSavedMsg(null);
    setReportStatus(null);
    void loadLessonDetail(activeId).then((res) => {
      if (!cancelled) {
        setLesson(res ?? null);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeId]);

  const modDef = useMemo(() => (lesson ? getModuleById(lesson.moduleId) : undefined), [lesson]);
  const globalIdx = useMemo(() => ALL_LESSON_METAS.findIndex((l) => l.id === activeId), [activeId]);
  const prevMeta = globalIdx > 0 ? ALL_LESSON_METAS[globalIdx - 1] : null;
  const nextMeta = globalIdx >= 0 && globalIdx < ALL_LESSON_METAS.length - 1 ? ALL_LESSON_METAS[globalIdx + 1] : null;

  const isBookmarked = useMemo(
    () => bookmarks.some((b) => b.itemId === activeId && b.itemType === "lesson"),
    [bookmarks, activeId]
  );

  const isCompleted = progress[activeId]?.status === "completed";

  const studioFiles = useMemo(() => {
    if (!lesson) return { "index.html": "", "styles.css": "", "app.js": "" };
    if (studioMode === "live") {
      return {
        "index.html": lesson.liveExample.html,
        "styles.css": lesson.liveExample.css,
        "app.js": lesson.liveExample.js,
      };
    }
    if (studioMode === "guided") {
      return {
        "index.html": lesson.guidedCoding.starterHtml,
        "styles.css": lesson.guidedCoding.starterCss,
        "app.js": lesson.guidedCoding.starterJs,
      };
    }
    return {
      "index.html": `<!-- Independent Practice: ${lesson.title} -->\n<main id="practice-root">\n  \n</main>`,
      "styles.css": "body { font-family: system-ui; padding: 16px; }",
      "app.js": `// Write your independent solution for ${lesson.title}\n`,
    };
  }, [lesson, studioMode]);

  const activeAssertions = useMemo(() => {
    if (!lesson) return undefined;
    if (studioMode === "guided") {
      const step = lesson.guidedCoding.steps[activeStepIdx];
      return step ? [step.assertion] : undefined;
    }
    if (studioMode === "independent") {
      return lesson.independentPractice.acceptanceCriteria;
    }
    return undefined;
  }, [lesson, studioMode, activeStepIdx]);

  if (loading) {
    return <div className="wc-card">Loading lesson workspace...</div>;
  }

  if (!lesson) {
    return (
      <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
        <h2>Lesson not found</h2>
        <p style={{ color: "var(--text-secondary)" }}>Could not find curriculum lesson `{activeId}`.</p>
        <Link to="/roadmap" className="wc-btn wc-btn--primary" style={{ width: "fit-content" }}>Back to Roadmap</Link>
      </div>
    );
  }

  const currentStep = lesson.guidedCoding.steps[activeStepIdx];

  const handleMarkComplete = async () => {
    const score = mcqChoice === lesson.masteryCheck.correctIndex ? 100 : 85;
    await markLessonProgress({
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
      status: "completed",
      masteryScore: score,
      timeSpentSeconds: lesson.estimatedMinutes * 60,
    });
    await logStudyMinutes(lesson.estimatedMinutes, 1, 1);
  };

  const handleSaveInlineNote = async () => {
    if (!noteText.trim()) return;
    await upsertNote({
      noteId: `note-${lesson.id}-${Date.now()}`,
      lessonId: lesson.id,
      title: `${lesson.title} Study Note`,
      content: noteText.trim(),
      tags: lesson.tags.slice(0, 4),
      pinned: false,
    });
    setNoteText("");
    setNoteSavedMsg(user ? "Note saved to Firestore." : "Saved locally for session (sign in to persist).");
  };

  const handleSubmitReport = async () => {
    if (!user || !reportText.trim()) return;
    try {
      await submitContentCorrectionDoc(user.uid, lesson.id, reportType, reportText);
      setReportText("");
      setReportStatus("Thank you — correction report submitted.");
    } catch (err) {
      setReportStatus(err instanceof Error ? err.message : "Could not submit report.");
    }
  };

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {/* Lesson Top Control Bar */}
      <div className="wc-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", padding: "0.75rem 1rem" }}>
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
            <span className="wc-badge wc-badge--accent">{lesson.moduleId.toUpperCase()}</span>
            <span className="wc-badge">{lesson.track.toUpperCase()}</span>
            <span className="wc-badge">Book Ch {lesson.bookRef.chapters.join(", ")} (pp. {lesson.bookRef.pages})</span>
            <span className="wc-badge">~{lesson.estimatedMinutes} min</span>
            {isCompleted && <span className="wc-badge wc-badge--success"><CheckCircle2 size={12} /> Completed</span>}
          </div>
          <h1 style={{ fontSize: "var(--text-lg)", marginTop: "0.3rem" }}>{lesson.order}. {lesson.title}</h1>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          <button
            type="button"
            className={`wc-btn wc-btn--sm ${isBookmarked ? "wc-btn--primary" : ""}`}
            onClick={() => void toggleBookmark({ itemId: lesson.id, itemType: "lesson", title: lesson.title, subtitle: `Ch ${lesson.bookRef.chapters.join(", ")}`, route: `/learn/${lesson.id}` })}
          >
            <Bookmark size={14} /> {isBookmarked ? "Saved" : "Bookmark"}
          </button>
          <button type="button" className="wc-btn wc-btn--sm" onClick={() => setNoteOpen((v) => !v)}>
            <StickyNote size={14} /> Add Note
          </button>
          <button type="button" className="wc-btn wc-btn--sm" onClick={() => setReportOpen((v) => !v)}>
            <Flag size={14} /> Report Issue
          </button>
          <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleMarkComplete()}>
            <CheckCircle2 size={14} /> {isCompleted ? "Completed" : "Mark Complete"}
          </button>
        </div>
      </div>

      {/* Inline Note / Report Drawers */}
      {noteOpen && (
        <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
          <strong>Add Note for `{lesson.title}`</strong>
          <textarea className="wc-textarea" rows={3} value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Write key takeaways, edge cases, or viva reminders..." />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--status-success)" }}>{noteSavedMsg ?? ""}</span>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <button type="button" className="wc-btn wc-btn--sm" onClick={() => setNoteOpen(false)}>Close</button>
              <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleSaveInlineNote()}>Save Note</button>
            </div>
          </div>
        </div>
      )}

      {reportOpen && (
        <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
          <strong>Submit Content Correction Report</strong>
          {!user ? (
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>Please sign in first to submit feedback to Firestore.</p>
          ) : (
            <>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                <select value={reportType} onChange={(e) => setReportType(e.target.value as typeof reportType)} className="wc-select" style={{ maxWidth: 200 }}>
                  <option value="clarification">Clarification needed</option>
                  <option value="typo">Typo / grammar</option>
                  <option value="bug">Code example issue</option>
                  <option value="outdated">Standards update</option>
                  <option value="other">Other</option>
                </select>
                <input value={reportText} onChange={(e) => setReportText(e.target.value)} className="wc-input" placeholder="Describe what could be improved..." style={{ flex: 1, minWidth: 200 }} />
                <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleSubmitReport()}>Submit</button>
              </div>
              {reportStatus && <span style={{ fontSize: "var(--text-xs)", color: "var(--status-success)" }}>{reportStatus}</span>}
            </>
          )}
        </div>
      )}

      {/* Mobile Pane Switcher */}
      <div className="lesson-mobile-tabs" style={{ display: "none", gap: "0.4rem" }}>
        <button type="button" className={`wc-btn wc-btn--sm ${mobilePane === "learn" ? "wc-btn--primary" : ""}`} onClick={() => setMobilePane("learn")}>Lesson Guide</button>
        <button type="button" className={`wc-btn wc-btn--sm ${mobilePane === "code" ? "wc-btn--primary" : ""}`} onClick={() => setMobilePane("code")}>Interactive Studio</button>
        <button type="button" className={`wc-btn wc-btn--sm ${mobilePane === "outline" ? "wc-btn--primary" : ""}`} onClick={() => setMobilePane("outline")}>Module List</button>
      </div>

      {/* Main Split Workspace */}
      <div className="lesson-workspace-grid">
        {/* Left Module Outline */}
        <aside className={`wc-card lesson-outline ${mobilePane === "outline" ? "mobile-show" : ""}`} style={{ alignSelf: "start", position: "sticky", top: 72, maxHeight: "calc(100vh - 96px)", overflowY: "auto", padding: "0.75rem" }}>
          <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.5rem" }}>
            {modDef?.title ?? lesson.moduleId.toUpperCase()}
          </div>
          <div className="lesson-outline-list">
            {(modDef?.lessons ?? []).map((ml) => {
              const done = progress[ml.id]?.status === "completed";
              const active = ml.id === lesson.id;
              return (
                <Link
                  key={ml.id}
                  to={`/learn/${ml.id}`}
                  style={{
                    padding: "0.4rem 0.5rem",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "var(--text-xs)",
                    textDecoration: "none",
                    background: active ? "var(--accent-soft)" : "transparent",
                    color: active ? "var(--accent-primary)" : "var(--text-secondary)",
                    fontWeight: active ? 600 : 400,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.35rem",
                  }}
                >
                  <span style={{ color: done ? "var(--status-success)" : "var(--text-muted)" }}>{done ? "✓" : `${ml.order}.`}</span>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ml.title}</span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Center 16-Section Lesson Reader */}
        <article className={`wc-card lesson-reader ${mobilePane === "learn" ? "mobile-show" : ""}`} style={{ display: "grid", gap: "1.35rem", alignContent: "start" }}>
          {/* Sections 1-3: Intro, Definition, Why It Exists */}
          <section style={{ display: "grid", gap: "0.5rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>1. Overview &amp; Definition</h2>
            <p>{lesson.introduction}</p>
            <div className="wc-callout"><strong>Definition:</strong> {lesson.definition}</div>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}><strong>Why it exists:</strong> {lesson.whyItExists}</p>
            {lesson.standardClarification && (
              <div className="wc-callout wc-callout--warning">
                <AlertTriangle size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                <strong>Standard Clarification:</strong> {lesson.standardClarification}
              </div>
            )}
          </section>

          {/* Sections 4-5: Syntax & Line-by-Line */}
          <section style={{ display: "grid", gap: "0.5rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>2. Syntax &amp; Line-by-Line Breakdown</h2>
            <pre className="lab-code"><code>{lesson.syntax.code}</code></pre>
            <ul style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "0.35rem", fontSize: "var(--text-sm)" }}>
              {lesson.lineByLine.map((lbl, idx) => (
                <li key={idx}><code>{lbl.line}</code> &mdash; {lbl.explanation}</li>
              ))}
            </ul>
          </section>

          {/* Sections 6-8: When, When Not, How It Works */}
          <section style={{ display: "grid", gap: "0.65rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>3. Usage Boundaries &amp; Browser Mechanics</h2>
            <div className="lab-grid">
              <div className="kv-item">
                <strong style={{ color: "var(--status-success)" }}>When &amp; Where to Use</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "1.1rem" }}>
                  {lesson.whenAndWhere.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="kv-item">
                <strong style={{ color: "var(--status-warning)" }}>When NOT to Use</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "1.1rem" }}>
                  {lesson.whenNotToUse.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
            <p style={{ fontSize: "var(--text-sm)" }}>{lesson.howItWorks.explanation}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {lesson.howItWorks.flowSteps.map((fs, i) => (
                <span key={fs} className="wc-badge">{i + 1}. {fs}</span>
              ))}
            </div>
          </section>

          {/* Optional Embedded Interactive Visual Lab */}
          {lesson.labId && (
            <section style={{ display: "grid", gap: "0.6rem", borderTop: "1px solid var(--border-subtle)", paddingTop: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ fontSize: "var(--text-md)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <FlaskConical size={16} style={{ color: "var(--accent-primary)" }} /> Interactive Visual Laboratory
                </h2>
                <Link to={`/labs?lab=${lesson.labId}`} style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>Open full lab &rarr;</Link>
              </div>
              <LabRenderer labId={lesson.labId} />
            </section>
          )}

          {/* Sections 10-11: Comparison & Common Mistakes */}
          <section style={{ display: "grid", gap: "0.6rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>4. Comparison &amp; Common Mistakes</h2>
            <div className="wc-table-wrap">
              <table className="wc-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>{lesson.comparison.leftTitle}</th>
                    <th>{lesson.comparison.rightTitle}</th>
                  </tr>
                </thead>
                <tbody>
                  {lesson.comparison.rows.map((r) => (
                    <tr key={r.feature}>
                      <td><strong>{r.feature}</strong></td>
                      <td>{r.leftConcept}</td>
                      <td>{r.rightConcept}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {lesson.commonMistakes.map((cm, idx) => (
              <div key={idx} className="wc-callout wc-callout--danger" style={{ display: "grid", gap: "0.35rem" }}>
                <strong>Common Mistake:</strong>
                <pre className="lab-code"><code>{cm.wrongCode}</code></pre>
                <span><strong>Why it fails:</strong> {cm.whyItFails}</span>
                <strong>Corrected Fix:</strong>
                <pre className="lab-code"><code>{cm.correctedCode}</code></pre>
              </div>
            ))}
          </section>

          {/* Sections 12-15: Guided Instructions, Exam, Viva & Revision */}
          <section style={{ display: "grid", gap: "0.65rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>5. Exam, Viva &amp; Active Recall</h2>
            <details className="card" open>
              <summary style={{ cursor: "pointer", fontWeight: 600 }}>University Exam &amp; Viva Preparation (Theory + Practical + Viva)</summary>
              <div style={{ display: "grid", gap: "0.6rem", marginTop: "0.6rem", fontSize: "var(--text-sm)" }}>
                {lesson.examQuestions.theory.map((tq, i) => (
                  <div key={i} className="kv-item">
                    <strong>[{tq.marks} Marks] {tq.question}</strong>
                    <span style={{ color: "var(--text-secondary)" }}>Model Answer: {tq.modelAnswer}</span>
                  </div>
                ))}
                <div className="kv-item">
                  <strong>[Practical {lesson.examQuestions.practical.marks} Marks] {lesson.examQuestions.practical.prompt}</strong>
                  <span>Rubric: {lesson.examQuestions.practical.rubric.join(" | ")}</span>
                </div>
                {lesson.examQuestions.viva.map((vq, i) => (
                  <div key={i} className="kv-item">
                    <strong>Viva: {vq.question}</strong>
                    <span>Answer: {vq.answer}</span>
                  </div>
                ))}
              </div>
            </details>

            <details className="card">
              <summary style={{ cursor: "pointer", fontWeight: 600 }}>Quick Revision Bullets &amp; Recall Cards</summary>
              <ul style={{ marginTop: "0.5rem", paddingLeft: "1.2rem", fontSize: "var(--text-sm)" }}>
                {lesson.revision.summaryBullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div style={{ display: "grid", gap: "0.4rem", marginTop: "0.5rem" }}>
                {lesson.revision.recallPrompts.map((rp, i) => (
                  <div key={i} className="kv-item">
                    <strong>{rp.prompt}</strong>
                    <span>{rp.answer}</span>
                  </div>
                ))}
              </div>
            </details>
          </section>

          {/* Section 16: Mastery Check */}
          <section className="card" style={{ display: "grid", gap: "0.65rem", borderColor: "var(--accent-primary)" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>6. Lesson Mastery Check</h2>
            <p style={{ fontWeight: 500 }}>{lesson.masteryCheck.question}</p>
            <div style={{ display: "grid", gap: "0.4rem" }}>
              {lesson.masteryCheck.options.map((opt, idx) => {
                const chosen = mcqChoice === idx;
                const isRight = idx === lesson.masteryCheck.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    className="wc-btn"
                    style={{
                      justifyContent: "flex-start",
                      textAlign: "left",
                      height: "auto",
                      padding: "0.55rem 0.75rem",
                      borderColor: mcqChoice !== null && isRight ? "var(--status-success)" : chosen ? "var(--accent-primary)" : undefined,
                      background: mcqChoice !== null && isRight ? "var(--status-success-bg)" : undefined,
                    }}
                    onClick={() => setMcqChoice(idx)}
                  >
                    {String.fromCharCode(65 + idx)}. {opt}
                  </button>
                );
              })}
            </div>
            {mcqChoice !== null && (
              <div className={mcqChoice === lesson.masteryCheck.correctIndex ? "badge-ok" : "badge-warn"}>
                {lesson.masteryCheck.explanation}
              </div>
            )}
          </section>

          {/* Prev / Next Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", borderTop: "1px solid var(--border-subtle)", paddingTop: "1rem" }}>
            {prevMeta ? (
              <Link to={`/learn/${prevMeta.id}`} className="wc-btn">
                <ChevronLeft size={16} /> {prevMeta.title}
              </Link>
            ) : <span />}
            {nextMeta && (
              <Link to={`/learn/${nextMeta.id}`} className="wc-btn wc-btn--primary">
                Next: {nextMeta.title} <ChevronRight size={16} />
              </Link>
            )}
          </div>
        </article>

        {/* Right Interactive Code Studio & Evaluator */}
        <aside className={`lesson-studio-pane ${mobilePane === "code" ? "mobile-show" : ""}`} style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
          <div className="wc-card" style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", padding: "0.6rem" }}>
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "live" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("live"); setEvalMessage(null); }}>
              Live Example
            </button>
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "guided" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("guided"); setEvalMessage(null); }}>
              Guided Coding ({lesson.guidedCoding.steps.length} Steps)
            </button>
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "independent" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("independent"); setEvalMessage(null); }}>
              Independent Practice
            </button>
          </div>

          {studioMode === "guided" && currentStep && (
            <div className="wc-card" style={{ display: "grid", gap: "0.55rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>Step {currentStep.stepNumber} of {lesson.guidedCoding.steps.length}</strong>
                <div style={{ display: "flex", gap: "0.3rem" }}>
                  {lesson.guidedCoding.steps.map((s, idx) => (
                    <button key={s.stepNumber} type="button" className={`btn-chip ${idx === activeStepIdx ? "active" : ""}`} onClick={() => { setActiveStepIdx(idx); setHintLevel(0); setEvalMessage(null); }}>
                      #{s.stepNumber}
                    </button>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: "var(--text-sm)" }}>{currentStep.instruction}</p>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                <button type="button" className="wc-btn wc-btn--sm" onClick={() => setHintLevel((h) => Math.min(4, h + 1))}>
                  <Lightbulb size={13} /> Hint ({hintLevel}/4)
                </button>
                {hintLevel > 0 && (
                  <button type="button" className="wc-btn wc-btn--sm wc-btn--ghost" onClick={() => setHintLevel(0)}>Hide Hints</button>
                )}
              </div>
              {hintLevel > 0 && (
                <div className="wc-callout" style={{ display: "grid", gap: "0.3rem" }}>
                  {currentStep.hints.slice(0, hintLevel).map((h, i) => (
                    <div key={i} style={{ whiteSpace: "pre-wrap" }}><strong>Hint {i + 1}:</strong> {h}</div>
                  ))}
                </div>
              )}
              {evalMessage && (
                <div className={evalMessage.pass ? "badge-ok" : "badge-warn"}>
                  {evalMessage.details.map((d, i) => <div key={i}>{d.pass ? "PASS" : "CHECK"}: {d.msg}</div>)}
                </div>
              )}
            </div>
          )}

          {studioMode === "independent" && (
            <div className="wc-card" style={{ display: "grid", gap: "0.45rem" }}>
              <strong style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><HelpCircle size={15} /> Independent Practice Brief</strong>
              <p style={{ fontSize: "var(--text-sm)" }}>{lesson.independentPractice.prompt}</p>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
                {lesson.independentPractice.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
              {evalMessage && (
                <div className={evalMessage.pass ? "badge-ok" : "badge-warn"}>
                  {evalMessage.details.map((d, i) => <div key={i}>{d.pass ? "PASS" : "CHECK"}: {d.msg}</div>)}
                </div>
              )}
            </div>
          )}

          <CodeStudio
            key={`${lesson.id}-${studioMode}`}
            title={`${lesson.title} — ${studioMode === "live" ? "Live Example" : studioMode === "guided" ? "Guided Lab" : "Independent Sandbox"}`}
            initialFiles={studioFiles}
            assertions={activeAssertions}
            onAssertionResult={(passed, details) => setEvalMessage({ pass: passed, details })}
            saveState="saved"
            compact
          />
        </aside>
      </div>
    </div>
  );
}
