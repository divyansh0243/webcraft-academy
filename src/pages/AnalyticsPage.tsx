import { useMemo } from "react";
import { BarChart3 } from "lucide-react";
import { ALL_LESSON_METAS, LEARNING_TRACKS } from "../data/curriculum";
import { useStudentStore } from "../hooks/useStudentStore";

export function AnalyticsPage() {
  const { progress, examAttempts, activity, flashcards } = useStudentStore();

  const statsByTrack = useMemo(() => {
    return LEARNING_TRACKS.map((t) => {
      const trackLessons = ALL_LESSON_METAS.filter((l) => t.moduleIds.includes(l.moduleId));
      const done = trackLessons.filter((l) => progress[l.id]?.status === "completed").length;
      const pct = trackLessons.length ? Math.round((done / trackLessons.length) * 100) : 0;
      return { track: t, total: trackLessons.length, done, pct };
    });
  }, [progress]);

  const totalMinutes = useMemo(
    () => Object.values(activity).reduce((sum, a) => sum + a.minutesStudied, 0),
    [activity]
  );

  const avgExamScore = useMemo(() => {
    if (!examAttempts.length) return 0;
    return Math.round(examAttempts.reduce((s, a) => s + a.score, 0) / examAttempts.length);
  }, [examAttempts]);

  const recentDays = useMemo(
    () => Object.values(activity).sort((a, b) => b.dateKey.localeCompare(a.dateKey)).slice(0, 14),
    [activity]
  );

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div>
        <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <BarChart3 size={20} style={{ color: "var(--accent-primary)" }} /> Study Progress &amp; Performance Analytics
        </h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Aggregated strictly from your real recorded lesson progress, practice drills, flashcards, and timed exams.
        </p>
      </div>

      <div className="kv-grid">
        <div className="wc-card">
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Recorded Study Time</span>
          <div style={{ fontSize: "1.6rem", fontWeight: 700 }}>{totalMinutes} min</div>
        </div>
        <div className="wc-card">
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Mock Exams Taken</span>
          <div style={{ fontSize: "1.6rem", fontWeight: 700 }}>{examAttempts.length}</div>
        </div>
        <div className="wc-card">
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Average Exam Score</span>
          <div style={{ fontSize: "1.6rem", fontWeight: 700 }}>{avgExamScore}%</div>
        </div>
        <div className="wc-card">
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Flashcard Deck Size</span>
          <div style={{ fontSize: "1.6rem", fontWeight: 700 }}>{flashcards.length}</div>
        </div>
      </div>

      <section className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
        <h2 style={{ fontSize: "var(--text-md)" }}>Completion by Track</h2>
        {statsByTrack.map(({ track, total, done, pct }) => (
          <div key={track.id} style={{ display: "grid", gap: "0.3rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)" }}>
              <strong>Track {track.code}: {track.title}</strong>
              <span>{done} / {total} ({pct}%)</span>
            </div>
            <div className="wc-progress-bar">
              <div className="wc-progress-bar__fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </section>

      <section className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
        <h2 style={{ fontSize: "var(--text-md)" }}>Daily Activity Log</h2>
        {recentDays.length === 0 ? (
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>Complete a lesson, drill, or exam to record daily telemetry.</p>
        ) : (
          <div className="wc-table-wrap">
            <table className="wc-table">
              <thead><tr><th>Date</th><th>Minutes</th><th>Lessons Done</th><th>Exercises Solved</th></tr></thead>
              <tbody>
                {recentDays.map((d) => (
                  <tr key={d.dateKey}>
                    <td>{d.dateKey}</td>
                    <td>{d.minutesStudied} min</td>
                    <td>{d.lessonsCompleted}</td>
                    <td>{d.exercisesSolved}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
