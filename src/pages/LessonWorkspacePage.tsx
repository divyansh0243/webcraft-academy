import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Flag,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  StickyNote,
} from "lucide-react";
import { ALL_LESSON_METAS, getModuleById } from "../data/curriculum";
import { loadLessonDetail } from "../data/curriculum/loader";
import type { LessonDetail } from "../types/curriculum";
import { CodeStudio } from "../components/studio/CodeStudio";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { submitContentCorrectionDoc } from "../lib/firebase/repositories";
import { LabRenderer } from "../labs/LabRegistry";
import { RichText } from "../components/ui/RichText";
import { CodeBlock } from "../components/ui/CodeBlock";

type StudioMode = "live" | "guided" | "independent";
type MobilePane = "learn" | "code" | "outline";

const SUBJECT_BADGE: Record<string, string> = {
  web: "Web Architecture",
  html: "HTML5 Standard",
  css: "CSS3 Layout & Style",
  javascript: "ECMAScript / JS",
  browser: "Browser DOM API",
  fullstack: "Full-Stack Engineering",
  security: "Defensive Security",
};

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
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [customStudioOverride, setCustomStudioOverride] = useState<Record<string, string> | null>(null);
  const [studioRev, setStudioRev] = useState(0);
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
    setRevealedAnswers({});
    setCustomStudioOverride(null);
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
    if (customStudioOverride) return customStudioOverride;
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
  }, [lesson, studioMode, customStudioOverride]);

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
    return <div className="wc-card">Loading interactive lesson workspace...</div>;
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

  const handleLoadIntoStudio = (snippet: string, lang: string) => {
    setStudioMode("live");
    setCustomStudioOverride({
      "index.html": lang === "html" ? snippet : lesson.liveExample.html,
      "styles.css": lang === "css" ? snippet : lesson.liveExample.css,
      "app.js": lang === "javascript" ? snippet : lesson.liveExample.js,
    });
    setStudioRev((r) => r + 1);
    setMobilePane("code");
  };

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
      setReportStatus("Thank you — feedback submitted.");
    } catch (err) {
      setReportStatus(err instanceof Error ? err.message : "Could not submit report.");
    }
  };

  const toggleReveal = (key: string) => {
    setRevealedAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {/* Lesson Top Control Bar */}
      <div className="wc-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", padding: "0.85rem 1rem", borderTop: "3px solid var(--accent-primary)" }}>
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
            <span className="wc-badge wc-badge--accent">{lesson.moduleId.toUpperCase()}</span>
            <span className={`wc-badge wc-subj-${lesson.subject}`}>{SUBJECT_BADGE[lesson.subject] ?? lesson.subject.toUpperCase()}</span>
            <span className="wc-badge">{lesson.priority}</span>
            <span className="wc-badge">~{lesson.estimatedMinutes} min</span>
            {isCompleted && <span className="wc-badge wc-badge--success"><CheckCircle2 size={12} /> Completed</span>}
          </div>
          <h1 style={{ fontSize: "var(--text-lg)", marginTop: "0.35rem" }}>{lesson.order}. {lesson.title}</h1>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          <button
            type="button"
            className={`wc-btn wc-btn--sm ${isBookmarked ? "wc-btn--primary" : ""}`}
            onClick={() => void toggleBookmark({ itemId: lesson.id, itemType: "lesson", title: lesson.title, subtitle: SUBJECT_BADGE[lesson.subject] ?? lesson.moduleId.toUpperCase(), route: `/learn/${lesson.id}` })}
          >
            <Bookmark size={14} /> {isBookmarked ? "Saved" : "Bookmark"}
          </button>
          <button type="button" className="wc-btn wc-btn--sm" onClick={() => setNoteOpen((v) => !v)}>
            <StickyNote size={14} /> Note
          </button>
          <button type="button" className="wc-btn wc-btn--sm" onClick={() => setReportOpen((v) => !v)}>
            <Flag size={14} /> Feedback
          </button>
          <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleMarkComplete()}>
            <CheckCircle2 size={14} /> {isCompleted ? "Completed" : "Mark Complete"}
          </button>
        </div>
      </div>

      {noteOpen && (
        <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
          <strong>Add Note for {lesson.title}</strong>
          <textarea className="wc-textarea" rows={3} value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Write key takeaways, edge cases, or revision prompts..." />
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
          <strong>Submit Lesson Feedback</strong>
          {!user ? (
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>Sign in first to submit feedback.</p>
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

        {/* Center 16-Section Lesson Reader with RichText + Syntax Highlighted CodeBlock */}
        <article className={`wc-card lesson-reader ${mobilePane === "learn" ? "mobile-show" : ""}`} style={{ display: "grid", gap: "1.35rem", alignContent: "start" }}>
          <section style={{ display: "grid", gap: "0.55rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>1. Overview &amp; Definition</h2>
            <p><RichText text={lesson.introduction} /></p>
            <div className="wc-callout"><strong>Definition:</strong> <RichText text={lesson.definition} /></div>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              <strong>Why it matters:</strong> <RichText text={lesson.whyItExists} />
            </p>
            {lesson.standardClarification && (
              <div className="wc-callout wc-callout--warning">
                <AlertTriangle size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                <strong>Standards Clarification:</strong>{" "}
                <RichText text={lesson.standardClarification.replace(/^Chapter\s+\d+(?:\.\d+)?\s+note:\s*/i, "")} />
              </div>
            )}
          </section>

          <section style={{ display: "grid", gap: "0.6rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>2. Syntax &amp; Line-by-Line Breakdown</h2>
            <CodeBlock
              code={lesson.syntax.code}
              language={lesson.syntax.language}
              title={lesson.title}
              onTryInStudio={handleLoadIntoStudio}
            />
            <ul style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "0.4rem", fontSize: "var(--text-sm)" }}>
              {lesson.lineByLine.map((lbl, idx) => (
                <li key={idx}>
                  <code className="wc-inline-code">{lbl.line}</code> &mdash; <RichText text={lbl.explanation} />
                </li>
              ))}
            </ul>
          </section>

          <section style={{ display: "grid", gap: "0.65rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>3. Usage Boundaries &amp; Execution Flow</h2>
            <div className="lab-grid">
              <div className="kv-item" style={{ borderLeft: "3px solid var(--status-success)" }}>
                <strong style={{ color: "var(--status-success)" }}>When &amp; Where to Use</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "1.1rem" }}>
                  {lesson.whenAndWhere.map((item) => <li key={item}><RichText text={item} /></li>)}
                </ul>
              </div>
              <div className="kv-item" style={{ borderLeft: "3px solid var(--status-warning)" }}>
                <strong style={{ color: "var(--status-warning)" }}>When NOT to Use</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "1.1rem" }}>
                  {lesson.whenNotToUse.map((item) => <li key={item}><RichText text={item} /></li>)}
                </ul>
              </div>
            </div>
            <p style={{ fontSize: "var(--text-sm)" }}><RichText text={lesson.howItWorks.explanation} /></p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {lesson.howItWorks.flowSteps.map((fs, i) => (
                <span key={fs} className="wc-badge wc-badge--accent">{i + 1}. {fs}</span>
              ))}
            </div>
          </section>

          {lesson.labId && (
            <section style={{ display: "grid", gap: "0.6rem", borderTop: "1px solid var(--border-subtle)", paddingTop: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ fontSize: "var(--text-md)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <FlaskConical size={16} style={{ color: "var(--track-css)" }} /> Interactive Visual Simulator
                </h2>
                <Link to={`/labs?lab=${lesson.labId}`} style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>Open full lab &rarr;</Link>
              </div>
              <LabRenderer labId={lesson.labId} />
            </section>
          )}

          <section style={{ display: "grid", gap: "0.65rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>4. Comparison &amp; Common Pitfalls</h2>
            <div className="wc-table-wrap">
              <table className="wc-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th><RichText text={lesson.comparison.leftTitle} /></th>
                    <th><RichText text={lesson.comparison.rightTitle} /></th>
                  </tr>
                </thead>
                <tbody>
                  {lesson.comparison.rows.map((r) => (
                    <tr key={r.feature}>
                      <td><strong>{r.feature}</strong></td>
                      <td><RichText text={r.leftConcept} /></td>
                      <td><RichText text={r.rightConcept} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {lesson.commonMistakes.map((cm, idx) => (
              <div key={idx} className="wc-callout wc-callout--danger" style={{ display: "grid", gap: "0.45rem" }}>
                <strong>Avoid This Bug:</strong>
                <CodeBlock code={cm.wrongCode} language={lesson.syntax.language} title="Broken / Anti-Pattern" />
                <span><strong>Why it fails:</strong> <RichText text={cm.whyItFails} /></span>
                <strong>Production Fix:</strong>
                <CodeBlock code={cm.correctedCode} language={lesson.syntax.language} title="Recommended Fix" onTryInStudio={handleLoadIntoStudio} />
              </div>
            ))}
          </section>

          <section style={{ display: "grid", gap: "0.65rem" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>5. Interactive Exam, Viva &amp; Active Recall</h2>
            <div style={{ display: "grid", gap: "0.6rem" }}>
              {lesson.examQuestions.theory.map((tq, i) => {
                const key = `th-${i}`;
                return (
                  <div key={i} className="kv-item" style={{ gap: "0.45rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <strong>[{tq.marks} Marks] <RichText text={tq.question} /></strong>
                      <button type="button" className="wc-btn wc-btn--sm" onClick={() => toggleReveal(key)}>
                        <Eye size={12} /> {revealedAnswers[key] ? "Hide" : "Reveal"}
                      </button>
                    </div>
                    {revealedAnswers[key] && (
                      <div className="wc-callout wc-callout--success" style={{ fontSize: "var(--text-xs)" }}>
                        <RichText text={tq.modelAnswer} />
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="kv-item" style={{ gap: "0.35rem" }}>
                <strong>[Practical {lesson.examQuestions.practical.marks} Marks] <RichText text={lesson.examQuestions.practical.prompt} /></strong>
                <span style={{ color: "var(--text-secondary)" }}>Rubric: {lesson.examQuestions.practical.rubric.join(" | ")}</span>
              </div>

              {lesson.examQuestions.viva.map((vq, i) => {
                const key = `vv-${i}`;
                return (
                  <div key={i} className="kv-item" style={{ gap: "0.45rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <strong>Viva: <RichText text={vq.question} /></strong>
                      <button type="button" className="wc-btn wc-btn--sm" onClick={() => toggleReveal(key)}>
                        <Eye size={12} /> {revealedAnswers[key] ? "Hide" : "Answer"}
                      </button>
                    </div>
                    {revealedAnswers[key] && (
                      <div className="wc-callout" style={{ fontSize: "var(--text-xs)" }}>
                        <RichText text={vq.answer} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <details className="card">
              <summary style={{ cursor: "pointer", fontWeight: 600 }}>Quick Revision Bullets &amp; Flashcard Prompts</summary>
              <ul style={{ marginTop: "0.5rem", paddingLeft: "1.2rem", fontSize: "var(--text-sm)", display: "grid", gap: "0.3rem" }}>
                {lesson.revision.summaryBullets.map((b) => <li key={b}><RichText text={b} /></li>)}
              </ul>
              <div style={{ display: "grid", gap: "0.4rem", marginTop: "0.5rem" }}>
                {lesson.revision.recallPrompts.map((rp, i) => (
                  <div key={i} className="kv-item">
                    <strong><RichText text={rp.prompt} /></strong>
                    <span><RichText text={rp.answer} /></span>
                  </div>
                ))}
              </div>
            </details>
          </section>

          <section className="card" style={{ display: "grid", gap: "0.65rem", borderColor: "var(--accent-primary)", borderLeftWidth: "3px" }}>
            <h2 style={{ fontSize: "var(--text-md)" }}>6. Lesson Mastery Check</h2>
            <p style={{ fontWeight: 500 }}><RichText text={lesson.masteryCheck.question} /></p>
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
                    <span><strong>{String.fromCharCode(65 + idx)}.</strong> <RichText text={opt} /></span>
                  </button>
                );
              })}
            </div>
            {mcqChoice !== null && (
              <div className={mcqChoice === lesson.masteryCheck.correctIndex ? "badge-ok" : "badge-warn"}>
                <RichText text={lesson.masteryCheck.explanation} />
              </div>
            )}
          </section>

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
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "live" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("live"); setCustomStudioOverride(null); setEvalMessage(null); }}>
              Live Example
            </button>
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "guided" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("guided"); setCustomStudioOverride(null); setEvalMessage(null); }}>
              Guided Coding ({lesson.guidedCoding.steps.length} Steps)
            </button>
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "independent" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("independent"); setCustomStudioOverride(null); setEvalMessage(null); }}>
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
              <p style={{ fontSize: "var(--text-sm)" }}><RichText text={currentStep.instruction} /></p>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                <button type="button" className="wc-btn wc-btn--sm" onClick={() => setHintLevel((h) => Math.min(4, h + 1))}>
                  <Lightbulb size={13} /> Hint ({hintLevel}/4)
                </button>
                {hintLevel > 0 && (
                  <button type="button" className="wc-btn wc-btn--sm wc-btn--ghost" onClick={() => setHintLevel(0)}>Hide Hints</button>
                )}
              </div>
              {hintLevel > 0 && (
                <div className="wc-callout" style={{ display: "grid", gap: "0.35rem" }}>
                  {currentStep.hints.slice(0, hintLevel).map((h, i) => (
                    <div key={i} style={{ whiteSpace: "pre-wrap" }}><strong>Hint {i + 1}:</strong> <RichText text={h} /></div>
                  ))}
                </div>
              )}
              {evalMessage && (
                <div className={evalMessage.pass ? "badge-ok" : "badge-warn"}>
                  {evalMessage.details.map((d, i) => <div key={i}>{d.pass ? "PASS" : "CHECK"}: <RichText text={d.msg} /></div>)}
                </div>
              )}
            </div>
          )}

          {studioMode === "independent" && (
            <div className="wc-card" style={{ display: "grid", gap: "0.45rem" }}>
              <strong style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><HelpCircle size={15} /> Independent Practice Brief</strong>
              <p style={{ fontSize: "var(--text-sm)" }}><RichText text={lesson.independentPractice.prompt} /></p>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
                {lesson.independentPractice.requirements.map((r) => <li key={r}><RichText text={r} /></li>)}
              </ul>
              {evalMessage && (
                <div className={evalMessage.pass ? "badge-ok" : "badge-warn"}>
                  {evalMessage.details.map((d, i) => <div key={i}>{d.pass ? "PASS" : "CHECK"}: <RichText text={d.msg} /></div>)}
                </div>
              )}
            </div>
          )}

          <CodeStudio
            key={`${lesson.id}-${studioMode}-${studioRev}`}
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
