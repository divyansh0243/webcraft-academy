import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award, BookOpen, Clock, Flame, GraduationCap, Repeat, Target, AlertTriangle, Zap } from "lucide-react";
import { ALL_LESSON_METAS, ALL_MODULES } from "../data/curriculum";
import { ALL_LABS } from "../labs/LabRegistry";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { computeDeterministicRecommendations } from "../lib/engines/recommender";
import type { LearningMode } from "../types/curriculum";

export function DashboardPage() {
  const { user, profile } = useAuth();
  const {
    progress,
    examAttempts,
    flashcards,
    activity,
    notes,
    bookmarks,
    learningMode,
    setLearningMode,
    syncing,
  } = useStudentStore();

  const completedCount = useMemo(
    () => Object.values(progress).filter((p) => p.status === "completed").length,
    [progress]
  );
  const xpEarned = completedCount * 150 + examAttempts.length * 100;
  const rank =
    completedCount >= 180
      ? "Principal Full-Stack Architect"
      : completedCount >= 90
        ? "Full-Stack Engineer"
        : completedCount >= 30
          ? "Backend & UI Builder"
          : completedCount >= 5
            ? "Web Apprentice"
            : "Academy Recruit";

  const trackACompleted = useMemo(() => {
    const trackAIds = new Set(ALL_LESSON_METAS.filter((l) => l.track === "track-a").map((l) => l.id));
    return Object.values(progress).filter((p) => p.status === "completed" && trackAIds.has(p.lessonId)).length;
  }, [progress]);
  const trackATotal = useMemo(() => ALL_LESSON_METAS.filter((l) => l.track === "track-a").length, []);

  const rec = useMemo(
    () =>
      computeDeterministicRecommendations({
        lessons: ALL_LESSON_METAS,
        progress,
        examAttempts,
        flashcards,
        mode: learningMode,
      }),
    [progress, examAttempts, flashcards, learningMode]
  );

  const todayKey = new Date().toISOString().slice(0, 10);
  const todayMinutes = activity[todayKey]?.minutesStudied ?? 0;
  const dailyGoal = profile?.dailyGoalMinutes ?? 30;
  const goalPct = Math.min(100, Math.round((todayMinutes / Math.max(1, dailyGoal)) * 100));

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem" }}>
        <div>
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
            <span className="wc-badge wc-badge--accent"><Award size={12} /> {rank}</span>
            <span className="wc-badge wc-badge--success"><Zap size={12} /> {xpEarned.toLocaleString()} XP</span>
          </div>
          <h1 style={{ fontSize: "var(--text-xl)" }}>
            {profile?.displayName ? `Welcome back, ${profile.displayName}` : "Student Study Dashboard"}
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
            {user ? `Synced cleanly to ${user.email}` : "Guest preview mode — sign in to save cloud progress across devices."}
            {syncing ? " (Syncing...)" : ""}
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {(["crash", "complete", "advanced", "exam"] as LearningMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => void setLearningMode(m)}
              className={`wc-btn wc-btn--sm ${learningMode === m ? "wc-btn--primary" : ""}`}
            >
              {m === "crash" ? "Crash Mode" : m === "complete" ? "Complete" : m === "advanced" ? "Advanced" : "Exam Prep"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Metrics Row */}
      <div className="kv-grid">
        <div className="wc-card">
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>
            <span>Lessons Completed</span><BookOpen size={15} />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: "0.25rem" }}>
            {completedCount} <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>/ {ALL_LESSON_METAS.length}</span>
          </div>
          <div className="wc-progress-bar" style={{ marginTop: "0.5rem" }}>
            <div className="wc-progress-bar__fill" style={{ width: `${Math.round((completedCount / ALL_LESSON_METAS.length) * 100)}%` }} />
          </div>
        </div>

        <div className="wc-card">
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>
            <span>Track A University Core</span><GraduationCap size={15} />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: "0.25rem" }}>
            {trackACompleted} <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>/ {trackATotal}</span>
          </div>
          <div className="wc-progress-bar" style={{ marginTop: "0.5rem" }}>
            <div className="wc-progress-bar__fill" style={{ width: `${Math.round((trackACompleted / Math.max(1, trackATotal)) * 100)}%` }} />
          </div>
        </div>

        <div className="wc-card">
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>
            <span>Daily Study Target</span><Clock size={15} />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: "0.25rem" }}>
            {todayMinutes} <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>/ {dailyGoal} min</span>
          </div>
          <div className="wc-progress-bar" style={{ marginTop: "0.5rem" }}>
            <div className="wc-progress-bar__fill" style={{ width: `${goalPct}%` }} />
          </div>
        </div>

        <div className="wc-card">
          <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>
            <span>Due Flashcards &amp; Notes</span><Repeat size={15} />
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, marginTop: "0.25rem" }}>
            {rec.dueFlashcardCount} <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>due | {notes.length} notes | {bookmarks.length} saved</span>
          </div>
        </div>
      </div>

      {/* Deterministic Recommendation Card */}
      <div className="wc-card" style={{ display: "grid", gap: "0.85rem", borderColor: "var(--accent-primary)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <span className="wc-badge wc-badge--accent"><Flame size={13} /> Recommended Next Step</span>
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>{rec.rationale}</span>
        </div>

        {rec.nextLesson && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                Module {rec.nextLesson.moduleId.toUpperCase()} &bull; {rec.nextLesson.subject.toUpperCase()} &bull; ~{rec.nextLesson.estimatedMinutes} min
              </div>
              <h2 style={{ fontSize: "var(--text-lg)", marginTop: "0.2rem" }}>{rec.nextLesson.title}</h2>
            </div>
            <Link to={`/learn/${rec.nextLesson.id}`} className="wc-btn wc-btn--primary">
              Launch Lesson Workspace <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>

      {/* Two-Column Action & Weak Topics */}
      <div className="lab-grid">
        <div className="wc-card" style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
          <h3 style={{ fontSize: "var(--text-md)" }}>Quick Study Destinations</h3>
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <Link to="/playground" className="wc-btn" style={{ justifyContent: "space-between" }}>
              <span>Open Multi-File Coding Studio</span><span>&rarr;</span>
            </Link>
            <Link to="/labs" className="wc-btn" style={{ justifyContent: "space-between" }}>
              <span>Explore {ALL_LABS.length} Visual Laboratories</span><span>&rarr;</span>
            </Link>
            <Link to="/practice" className="wc-btn" style={{ justifyContent: "space-between" }}>
              <span><Target size={15} /> Solve 1,212 Practice Drills</span><span>&rarr;</span>
            </Link>
            <Link to="/exams" className="wc-btn" style={{ justifyContent: "space-between" }}>
              <span><GraduationCap size={15} /> Take Timed Mock University Exam</span><span>&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="wc-card" style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
          <h3 style={{ fontSize: "var(--text-md)" }}>Weak Topics &amp; Revision Queue</h3>
          {rec.weakTopics.length === 0 && rec.revisionLessons.length === 0 ? (
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              No weak exam topics flagged yet. Take a Practice Arena set or Mock Exam to unlock targeted weak-topic guidance.
            </p>
          ) : (
            <div style={{ display: "grid", gap: "0.5rem" }}>
              {rec.weakTopics.map((wt) => (
                <div key={wt.topic} className="wc-callout wc-callout--warning" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span><AlertTriangle size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />{wt.topic}</span>
                  <strong>{wt.accuracy}% ({wt.priority})</strong>
                </div>
              ))}
              {rec.revisionLessons.map((rl) => (
                <Link key={rl.id} to={`/learn/${rl.id}`} className="wc-btn wc-btn--sm" style={{ justifyContent: "space-between" }}>
                  <span>Review: {rl.title}</span>
                  <span>Revisit</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Module Strip */}
      <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontSize: "var(--text-md)" }}>Curriculum Progress by Module ({ALL_MODULES.length})</h3>
          <Link to="/roadmap" style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>View all &rarr;</Link>
        </div>
        <div className="kv-grid">
          {ALL_MODULES.slice(0, 8).map((m) => {
            const done = m.lessons.filter((l) => progress[l.id]?.status === "completed").length;
            return (
              <Link key={m.id} to={`/learn/${m.lessons[0]?.id ?? "m01-l01"}`} className="kv-item" style={{ textDecoration: "none", color: "inherit" }}>
                <span>{m.id.toUpperCase()} &bull; {m.subject.toUpperCase()}</span>
                <strong>{m.title}</strong>
                <span style={{ color: "var(--accent-primary)" }}>{done} / {m.lessons.length} complete</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
