import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  AlertTriangle,
  Award,
  Bookmark,
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  Flag,
  FlaskConical,
  HelpCircle,
  Layers,
  Lightbulb,
  StickyNote,
  Terminal,
  Zap,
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
  const [doneTasks, setDoneTasks] = useState<Record<number, boolean>>({ 1: true });
  const [collapsedTasks, setCollapsedTasks] = useState<Record<number, boolean>>({});
  const [selectedLineIdx, setSelectedLineIdx] = useState(0);
  const [bugRevealed, setBugRevealed] = useState(false);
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
    setDoneTasks({ 1: true });
    setCollapsedTasks({});
    setSelectedLineIdx(0);
    setBugRevealed(false);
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
    return <div className="wc-card">Loading interactive learning room...</div>;
  }

  if (!lesson) {
    return (
      <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
        <h2>Room not found</h2>
        <p style={{ color: "var(--text-secondary)" }}>Could not find lesson `{activeId}`.</p>
        <Link to="/roadmap" className="wc-btn wc-btn--primary" style={{ width: "fit-content" }}>Back to Roadmap</Link>
      </div>
    );
  }

  const currentStep = lesson.guidedCoding.steps[activeStepIdx];
  const tasksDoneCount = isCompleted ? 6 : Object.values(doneTasks).filter(Boolean).length;
  const roomPct = Math.min(100, Math.round((tasksDoneCount / 6) * 100));

  const markTaskDone = (taskNum: number) => {
    setDoneTasks((prev) => ({ ...prev, [taskNum]: true }));
  };

  const toggleCollapse = (taskNum: number) => {
    setCollapsedTasks((prev) => ({ ...prev, [taskNum]: !prev[taskNum] }));
  };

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
    setDoneTasks({ 1: true, 2: true, 3: true, 4: true, 5: true, 6: true });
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

  const activeLine = lesson.lineByLine[selectedLineIdx] ?? lesson.lineByLine[0];

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      {/* Gamified Room Mission Banner */}
      <div className="wc-card" style={{ display: "grid", gap: "0.75rem", padding: "0.95rem 1.1rem", borderTop: "3px solid var(--accent-primary)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
              <span className="wc-badge wc-badge--accent">ROOM {lesson.moduleId.toUpperCase()}-L{String(lesson.order).padStart(2, "0")}</span>
              <span className={`wc-badge wc-subj-${lesson.subject}`}>{SUBJECT_BADGE[lesson.subject] ?? lesson.subject.toUpperCase()}</span>
              <span className="wc-badge">{lesson.priority}</span>
              <span className="wc-badge">~{lesson.estimatedMinutes} min</span>
              <span className="wc-badge wc-badge--success"><Zap size={11} /> +150 XP</span>
              {isCompleted && <span className="wc-badge wc-badge--success"><CheckCircle2 size={12} /> Room Completed</span>}
            </div>
            <h1 style={{ fontSize: "var(--text-xl)", marginTop: "0.4rem" }}>{lesson.order}. {lesson.title}</h1>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            <button
              type="button"
              className={`wc-btn wc-btn--sm ${isBookmarked ? "wc-btn--primary" : ""}`}
              onClick={() => void toggleBookmark({ itemId: lesson.id, itemType: "lesson", title: lesson.title, subtitle: SUBJECT_BADGE[lesson.subject] ?? lesson.moduleId.toUpperCase(), route: `/learn/${lesson.id}` })}
            >
              <Bookmark size={14} /> {isBookmarked ? "Saved" : "Save"}
            </button>
            <button type="button" className="wc-btn wc-btn--sm" onClick={() => setNoteOpen((v) => !v)}>
              <StickyNote size={14} /> Note
            </button>
            <button type="button" className="wc-btn wc-btn--sm" onClick={() => setReportOpen((v) => !v)}>
              <Flag size={14} /> Report
            </button>
            <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleMarkComplete()}>
              <Award size={14} /> {isCompleted ? "Completed (+150 XP)" : "Complete Room"}
            </button>
          </div>
        </div>

        {/* Interactive Mission Task Progress Strip */}
        <div style={{ display: "grid", gap: "0.35rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
            <span><strong>Mission Progress:</strong> {tasksDoneCount} / 6 Interactive Tasks Completed</span>
            <strong style={{ color: "var(--accent-primary)" }}>{roomPct}%</strong>
          </div>
          <div className="wc-progress-bar" style={{ height: 8 }}>
            <div className="wc-progress-bar__fill" style={{ width: `${roomPct}%`, background: roomPct === 100 ? "var(--status-success)" : "var(--accent-primary)" }} />
          </div>
        </div>
      </div>

      {noteOpen && (
        <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
          <strong>Add Note for {lesson.title}</strong>
          <textarea className="wc-textarea" rows={3} value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Write key takeaways, commands, or viva reminders..." />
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
        <button type="button" className={`wc-btn wc-btn--sm ${mobilePane === "learn" ? "wc-btn--primary" : ""}`} onClick={() => setMobilePane("learn")}>Mission Tasks</button>
        <button type="button" className={`wc-btn wc-btn--sm ${mobilePane === "code" ? "wc-btn--primary" : ""}`} onClick={() => setMobilePane("code")}>Interactive Studio</button>
        <button type="button" className={`wc-btn wc-btn--sm ${mobilePane === "outline" ? "wc-btn--primary" : ""}`} onClick={() => setMobilePane("outline")}>Module Rooms</button>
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
                    padding: "0.4rem 0.55rem",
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
                  <span><RichText text={ml.title} /></span>
                </Link>
              );
            })}
          </div>
        </aside>

        {/* Center Interactive HTB/TryHackMe-Style Task Sequence */}
        <article className={`lesson-reader ${mobilePane === "learn" ? "mobile-show" : ""}`} style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
          {/* TASK 1: Concept Briefing & Highlights */}
          <section className={`wc-task-card ${doneTasks[1] ? "is-done" : ""}`}>
            <div className="wc-task-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="wc-task-num">TASK 1</span>
                <strong style={{ fontSize: "var(--text-md)" }}>Mission Briefing &amp; Core Mental Model</strong>
              </div>
              <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => toggleCollapse(1)} aria-label="Toggle Task 1">
                {collapsedTasks[1] ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
              </button>
            </div>
            {!collapsedTasks[1] && (
              <div className="wc-task-body">
                <div className="kv-item" style={{ borderLeft: "4px solid var(--accent-primary)", padding: "0.85rem 1rem", fontSize: "var(--text-base)" }}>
                  <strong style={{ color: "var(--accent-primary)", fontSize: "var(--text-xs)", textTransform: "uppercase" }}>Core Definition</strong>
                  <div style={{ marginTop: 4 }}><RichText text={lesson.definition} /></div>
                </div>

                <div className="lab-grid">
                  <div className="kv-item" style={{ padding: "0.75rem" }}>
                    <strong style={{ color: "var(--track-browser)", fontSize: "var(--text-xs)", textTransform: "uppercase" }}>Context</strong>
                    <div style={{ fontSize: "var(--text-sm)", marginTop: 4 }}><RichText text={lesson.introduction} /></div>
                  </div>
                  <div className="kv-item" style={{ padding: "0.75rem", borderLeft: "3px solid var(--track-js)" }}>
                    <strong style={{ color: "var(--track-js)", fontSize: "var(--text-xs)", textTransform: "uppercase" }}>Why Engineers Need This</strong>
                    <div style={{ fontSize: "var(--text-sm)", marginTop: 4 }}><RichText text={lesson.whyItExists} /></div>
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
                  <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)" }}>KEY TOKENS:</span>
                  {lesson.syntax.highlights.map((h) => (
                    <code key={h} className="wc-inline-code">{h}</code>
                  ))}
                </div>

                {lesson.standardClarification && (
                  <div className="wc-callout wc-callout--warning">
                    <AlertTriangle size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                    <strong>Standards Note:</strong>{" "}
                    <RichText text={lesson.standardClarification.replace(/^Chapter\s+\d+(?:\.\d+)?\s+note:\s*/i, "")} />
                  </div>
                )}
              </div>
            )}
          </section>

          {/* TASK 2: Syntax + Interactive Clickable Line-by-Line Code Inspector */}
          <section className={`wc-task-card ${doneTasks[2] ? "is-done" : ""}`}>
            <div className="wc-task-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="wc-task-num">TASK 2</span>
                <strong style={{ fontSize: "var(--text-md)" }}>Interactive Syntax &amp; Line Inspector</strong>
              </div>
              <div style={{ display: "flex", gap: "0.35rem" }}>
                <button
                  type="button"
                  className={`wc-btn wc-btn--sm ${doneTasks[2] ? "wc-btn--primary" : ""}`}
                  onClick={() => markTaskDone(2)}
                >
                  <CheckCircle2 size={13} /> {doneTasks[2] ? "Inspected" : "Mark Understood"}
                </button>
                <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => toggleCollapse(2)} aria-label="Toggle Task 2">
                  {collapsedTasks[2] ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
                </button>
              </div>
            </div>
            {!collapsedTasks[2] && (
              <div className="wc-task-body">
                <CodeBlock
                  code={lesson.syntax.code}
                  language={lesson.syntax.language}
                  title={lesson.title}
                  onTryInStudio={handleLoadIntoStudio}
                />

                <div style={{ display: "grid", gap: "0.5rem" }}>
                  <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <Terminal size={13} /> CLICK ANY LINE TO INSPECT MECHANICS ({lesson.lineByLine.length} STEPS)
                  </div>
                  <div style={{ display: "grid", gap: "0.35rem" }}>
                    {lesson.lineByLine.map((lbl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`wc-line-btn ${selectedLineIdx === idx ? "active" : ""}`}
                        onClick={() => {
                          setSelectedLineIdx(idx);
                          markTaskDone(2);
                        }}
                      >
                        <code className="mono" style={{ fontSize: "0.78rem", fontWeight: 600 }}>Line {idx + 1}: {lbl.line}</code>
                      </button>
                    ))}
                  </div>
                  {activeLine && (
                    <div className="wc-callout">
                      <strong>Line {selectedLineIdx + 1} Explanation:</strong> <RichText text={activeLine.explanation} />
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* TASK 3: Visual Architecture Pipeline + Tactile Decision Rules + Embedded Simulator */}
          <section className={`wc-task-card ${doneTasks[3] ? "is-done" : ""}`}>
            <div className="wc-task-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="wc-task-num">TASK 3</span>
                <strong style={{ fontSize: "var(--text-md)" }}>Engine Flow, Trade-Offs &amp; Visual Lab</strong>
              </div>
              <div style={{ display: "flex", gap: "0.35rem" }}>
                <button
                  type="button"
                  className={`wc-btn wc-btn--sm ${doneTasks[3] ? "wc-btn--primary" : ""}`}
                  onClick={() => markTaskDone(3)}
                >
                  <CheckCircle2 size={13} /> {doneTasks[3] ? "Explored" : "Complete Step"}
                </button>
                <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => toggleCollapse(3)} aria-label="Toggle Task 3">
                  {collapsedTasks[3] ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
                </button>
              </div>
            </div>
            {!collapsedTasks[3] && (
              <div className="wc-task-body">
                <div style={{ fontSize: "var(--text-sm)" }}><RichText text={lesson.howItWorks.explanation} /></div>

                {/* Step-by-Step Visual Pipeline Boxes */}
                <div className="wc-flow-grid">
                  {lesson.howItWorks.flowSteps.map((fs, i) => (
                    <div key={fs} className="wc-flow-step">
                      <span style={{ color: "var(--accent-primary)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>STEP 0{i + 1}</span>
                      <strong>{fs}</strong>
                    </div>
                  ))}
                </div>

                {lesson.labId && (
                  <div className="card" style={{ display: "grid", gap: "0.6rem", background: "var(--bg-subtle)", borderTop: "3px solid var(--track-css)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.4rem" }}>
                      <strong style={{ fontSize: "var(--text-sm)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                        <FlaskConical size={15} style={{ color: "var(--track-css)" }} /> Live Interactive Engine Lab
                      </strong>
                      <Link to={`/labs?lab=${lesson.labId}`} style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>Open Full Screen &rarr;</Link>
                    </div>
                    <LabRenderer labId={lesson.labId} />
                  </div>
                )}

                <div className="lab-grid">
                  <div className="kv-item" style={{ borderLeft: "4px solid var(--status-success)", padding: "0.75rem" }}>
                    <strong style={{ color: "var(--status-success)" }}>DO: When to Apply</strong>
                    <ul style={{ margin: "6px 0 0", paddingLeft: "1.1rem", display: "grid", gap: "0.25rem", fontSize: "var(--text-sm)" }}>
                      {lesson.whenAndWhere.map((item) => <li key={item}><RichText text={item} /></li>)}
                    </ul>
                  </div>
                  <div className="kv-item" style={{ borderLeft: "4px solid var(--status-warning)", padding: "0.75rem" }}>
                    <strong style={{ color: "var(--status-warning)" }}>AVOID: Anti-Patterns</strong>
                    <ul style={{ margin: "6px 0 0", paddingLeft: "1.1rem", display: "grid", gap: "0.25rem", fontSize: "var(--text-sm)" }}>
                      {lesson.whenNotToUse.map((item) => <li key={item}><RichText text={item} /></li>)}
                    </ul>
                  </div>
                </div>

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
              </div>
            )}
          </section>

          {/* TASK 4: Interactive Bug-Hunting & Patch Challenge */}
          <section className={`wc-task-card ${doneTasks[4] ? "is-done" : ""}`}>
            <div className="wc-task-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="wc-task-num">TASK 4</span>
                <strong style={{ fontSize: "var(--text-md)" }}>Interactive Debug Challenge: Spot &amp; Patch the Bug</strong>
              </div>
              <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => toggleCollapse(4)} aria-label="Toggle Task 4">
                {collapsedTasks[4] ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
              </button>
            </div>
            {!collapsedTasks[4] && (
              <div className="wc-task-body">
                {lesson.commonMistakes.map((cm, idx) => (
                  <div key={idx} style={{ display: "grid", gap: "0.65rem" }}>
                    <p style={{ fontSize: "var(--text-sm)", margin: 0 }}>
                      <Bug size={15} style={{ verticalAlign: "text-bottom", marginRight: 6, color: "var(--status-danger)" }} />
                      Inspect this buggy or insecure snippet carefully before checking the patch:
                    </p>
                    <CodeBlock code={cm.wrongCode} language={lesson.syntax.language} title="Vulnerable / Buggy Snippet" />

                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className={`wc-btn wc-btn--sm ${bugRevealed ? "wc-btn--primary" : ""}`}
                        onClick={() => {
                          setBugRevealed((r) => !r);
                          markTaskDone(4);
                        }}
                      >
                        <Eye size={13} /> {bugRevealed ? "Hide Patch Solution" : "Reveal Root Cause & Patched Fix"}
                      </button>
                    </div>

                    {bugRevealed && (
                      <div className="wc-callout wc-callout--success" style={{ display: "grid", gap: "0.55rem" }}>
                        <div><strong>Root Cause:</strong> <RichText text={cm.whyItFails} /></div>
                        <CodeBlock
                          code={cm.correctedCode}
                          language={lesson.syntax.language}
                          title="Verified Production Patch"
                          onTryInStudio={handleLoadIntoStudio}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* TASK 5: Interactive Exam, Viva & Active Recall Drills */}
          <section className={`wc-task-card ${doneTasks[5] ? "is-done" : ""}`}>
            <div className="wc-task-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="wc-task-num">TASK 5</span>
                <strong style={{ fontSize: "var(--text-md)" }}>Active Recall, Viva &amp; Exam Practice</strong>
              </div>
              <button
                type="button"
                className={`wc-btn wc-btn--sm ${doneTasks[5] ? "wc-btn--primary" : ""}`}
                onClick={() => markTaskDone(5)}
              >
                <CheckCircle2 size={13} /> {doneTasks[5] ? "Reviewed" : "Mark Reviewed"}
              </button>
            </div>
            <div className="wc-task-body">
              <div style={{ display: "grid", gap: "0.55rem" }}>
                {lesson.examQuestions.theory.map((tq, i) => {
                  const key = `th-${i}`;
                  return (
                    <div key={i} className="kv-item" style={{ gap: "0.45rem", padding: "0.75rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                        <strong style={{ fontSize: "var(--text-sm)" }}>[{tq.marks} Marks] <RichText text={tq.question} /></strong>
                        <button type="button" className="wc-btn wc-btn--sm" onClick={() => { toggleReveal(key); markTaskDone(5); }}>
                          <Eye size={12} /> {revealedAnswers[key] ? "Hide" : "Reveal"}
                        </button>
                      </div>
                      {revealedAnswers[key] && (
                        <div className="wc-callout wc-callout--success" style={{ fontSize: "var(--text-sm)" }}>
                          <RichText text={tq.modelAnswer} />
                        </div>
                      )}
                    </div>
                  );
                })}

                {lesson.examQuestions.viva.map((vq, i) => {
                  const key = `vv-${i}`;
                  return (
                    <div key={i} className="kv-item" style={{ gap: "0.45rem", padding: "0.75rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                        <strong style={{ fontSize: "var(--text-sm)" }}>Viva: <RichText text={vq.question} /></strong>
                        <button type="button" className="wc-btn wc-btn--sm" onClick={() => { toggleReveal(key); markTaskDone(5); }}>
                          <Eye size={12} /> {revealedAnswers[key] ? "Hide" : "Answer"}
                        </button>
                      </div>
                      {revealedAnswers[key] && (
                        <div className="wc-callout" style={{ fontSize: "var(--text-sm)" }}>
                          <RichText text={vq.answer} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <details className="card">
                <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: "var(--text-sm)" }}>
                  <Layers size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                  Quick Cheat Bullets &amp; Flashcard Prompts
                </summary>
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
            </div>
          </section>

          {/* TASK 6: Final Flag Mastery Check */}
          <section className={`wc-task-card ${doneTasks[6] ? "is-done" : ""}`}>
            <div className="wc-task-header">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="wc-task-num">TASK 6</span>
                <strong style={{ fontSize: "var(--text-md)" }}>Room Verification Challenge</strong>
              </div>
              {mcqChoice === lesson.masteryCheck.correctIndex && (
                <span className="wc-badge wc-badge--success"><CheckCircle2 size={12} /> Flag Verified</span>
              )}
            </div>
            <div className="wc-task-body">
              <p style={{ fontWeight: 600, margin: 0 }}><RichText text={lesson.masteryCheck.question} /></p>
              <div style={{ display: "grid", gap: "0.45rem" }}>
                {lesson.masteryCheck.options.map((opt, idx) => {
                  const chosen = mcqChoice === idx;
                  const isRight = idx === lesson.masteryCheck.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className="wc-btn wc-btn--wrap"
                      style={{
                        padding: "0.6rem 0.85rem",
                        borderColor: mcqChoice !== null && isRight ? "var(--status-success)" : chosen ? "var(--accent-primary)" : undefined,
                        background: mcqChoice !== null && isRight ? "var(--status-success-bg)" : undefined,
                      }}
                      onClick={() => {
                        setMcqChoice(idx);
                        if (isRight) markTaskDone(6);
                      }}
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
            </div>
          </section>

          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", paddingTop: "0.5rem" }}>
            {prevMeta ? (
              <Link to={`/learn/${prevMeta.id}`} className="wc-btn">
                <ChevronLeft size={16} /> {prevMeta.title}
              </Link>
            ) : <span />}
            {nextMeta && (
              <Link to={`/learn/${nextMeta.id}`} className="wc-btn wc-btn--primary">
                Next Room: {nextMeta.title} <ChevronRight size={16} />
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
              Guided Mission ({lesson.guidedCoding.steps.length} Steps)
            </button>
            <button type="button" className={`wc-btn wc-btn--sm ${studioMode === "independent" ? "wc-btn--primary" : ""}`} onClick={() => { setStudioMode("independent"); setCustomStudioOverride(null); setEvalMessage(null); }}>
              Independent Build
            </button>
          </div>

          {studioMode === "guided" && currentStep && (
            <div className="wc-card" style={{ display: "grid", gap: "0.55rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>Mission Step {currentStep.stepNumber} of {lesson.guidedCoding.steps.length}</strong>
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
              <strong style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}><HelpCircle size={15} /> Independent Challenge Brief</strong>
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
