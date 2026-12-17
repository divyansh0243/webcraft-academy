import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Award, CheckCircle2, Circle, Clock, FlaskConical, Search, Zap } from "lucide-react";
import { ALL_LESSON_METAS, ALL_MODULES, LEARNING_TRACKS } from "../data/curriculum";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";
import type { TrackId } from "../types/curriculum";

type StatusFilter = "all" | "remaining" | "labs" | "completed";

const TRACK_COLORS: Record<string, string> = {
  "track-a": "var(--track-html)",
  "track-b": "var(--track-css)",
  "track-c": "var(--track-fullstack)",
  "track-d": "var(--track-security)",
  "track-e": "var(--track-exam)",
};

export function RoadmapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTrack = (searchParams.get("track") as TrackId | "all") || "all";
  const [trackFilter, setTrackFilter] = useState<TrackId | "all">(initialTrack);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const { progress } = useStudentStore();

  const totalCompleted = useMemo(
    () => ALL_LESSON_METAS.filter((l) => progress[l.id]?.status === "completed").length,
    [progress]
  );
  const totalXp = totalCompleted * 150;
  const rank =
    totalCompleted >= 180
      ? "Principal Full-Stack Architect"
      : totalCompleted >= 90
        ? "Full-Stack Engineer"
        : totalCompleted >= 30
          ? "Backend & UI Builder"
          : totalCompleted >= 5
            ? "Web Apprentice"
            : "Academy Recruit";

  const modules = useMemo(() => {
    return ALL_MODULES.filter((m) => {
      if (trackFilter !== "all") {
        const trackDef = LEARNING_TRACKS.find((t) => t.id === trackFilter);
        if (trackDef && !trackDef.moduleIds.includes(m.id)) return false;
      }
      const q = query.trim().toLowerCase();
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.lessons.some((l) => l.title.toLowerCase().includes(q))
      );
    }).map((m) => {
      const q = query.trim().toLowerCase();
      const filteredLessons = m.lessons.filter((l) => {
        if (statusFilter === "completed" && progress[l.id]?.status !== "completed") return false;
        if (statusFilter === "remaining" && progress[l.id]?.status === "completed") return false;
        if (statusFilter === "labs" && !l.labId) return false;
        if (q && !m.title.toLowerCase().includes(q) && !l.title.toLowerCase().includes(q)) return false;
        return true;
      });
      return { mod: m, visibleLessons: filteredLessons };
    }).filter((x) => x.visibleLessons.length > 0);
  }, [trackFilter, statusFilter, query, progress]);

  const setTrack = (t: TrackId | "all") => {
    setTrackFilter(t);
    if (t === "all") searchParams.delete("track");
    else searchParams.set("track", t);
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {/* HTB / TryHackMe-Style Skill Path Header & XP Rank Telemetry */}
      <section className="wc-card" style={{ display: "grid", gap: "1rem", borderTop: "3px solid var(--accent-primary)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
          <div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.35rem" }}>
              <span className="wc-badge wc-badge--accent"><Award size={12} /> Rank: {rank}</span>
              <span className="wc-badge wc-badge--success"><Zap size={12} /> {totalXp.toLocaleString()} XP Earned</span>
              <span className="wc-badge">42 Interactive Engine Simulators</span>
            </div>
            <h1 style={{ fontSize: "var(--text-xl)" }}>Full-Stack &amp; Web Engineering Skill Paths ({ALL_MODULES.length} Modules &bull; {ALL_LESSON_METAS.length} Interactive Rooms)</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)", marginTop: "0.2rem" }}>
              Learn step-by-step like an interactive cyber &amp; engineering academy: explore guided tasks, manipulate animated Frontend &amp; Backend simulators, hunt real bugs, and earn mastery XP.
            </p>
          </div>
          <div style={{ textAlign: "right", minWidth: "150px" }}>
            <div style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--accent-primary)" }}>
              {totalCompleted} / {ALL_LESSON_METAS.length}
            </div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Interactive Rooms Solved</div>
          </div>
        </div>

        <div className="wc-progress-bar" style={{ height: 8 }}>
          <div className="wc-progress-bar__fill" style={{ width: `${Math.round((totalCompleted / ALL_LESSON_METAS.length) * 100)}%` }} />
        </div>
      </section>

      {/* Path Filters, Room Status Filters & Search */}
      <div className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          <button type="button" className={`wc-btn wc-btn--sm ${trackFilter === "all" ? "wc-btn--primary" : ""}`} onClick={() => setTrack("all")}>
            All Paths ({ALL_MODULES.length} Modules)
          </button>
          {LEARNING_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`wc-btn wc-btn--sm ${trackFilter === t.id ? "wc-btn--primary" : ""}`}
              onClick={() => setTrack(t.id)}
            >
              Track {t.code}: {t.title}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {(
              [
                ["all", "All Rooms"],
                ["labs", "With Interactive Labs"],
                ["remaining", "Remaining Only"],
                ["completed", "Completed"],
              ] as [StatusFilter, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                className={`btn-chip ${statusFilter === k ? "active" : ""}`}
                onClick={() => setStatusFilter(k)}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div style={{ position: "relative", flex: "1 1 260px", maxWidth: "420px" }}>
            <Search size={15} style={{ position: "absolute", left: 12, top: 12, color: "var(--text-muted)" }} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter paths or rooms (e.g. SQL, Flexbox, Middleware, Docker)..."
              className="wc-input"
              style={{ paddingLeft: "2.25rem" }}
            />
          </div>
        </div>
      </div>

      {/* Learning Modules & Room Tiles */}
      <div style={{ display: "grid", gap: "1.1rem" }}>
        {modules.map(({ mod, visibleLessons }) => {
          const doneCount = mod.lessons.filter((l) => progress[l.id]?.status === "completed").length;
          const pct = Math.round((doneCount / Math.max(1, mod.lessons.length)) * 100);
          const trackAccent = TRACK_COLORS[mod.track] ?? "var(--accent-primary)";
          return (
            <section key={mod.id} className="wc-card" style={{ display: "grid", gap: "0.9rem", borderLeft: `4px solid ${trackAccent}` }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
                <div style={{ maxWidth: "78ch" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.35rem" }}>
                    <span className="wc-badge wc-badge--accent">MODULE {String(mod.number).padStart(2, "0")}</span>
                    <span className={`wc-badge wc-subj-${mod.subject}`}>{mod.subject.toUpperCase()}</span>
                    <span className="wc-badge">{mod.track.toUpperCase()}</span>
                    <span className="wc-badge"><Clock size={11} /> ~{mod.estimatedHours}h</span>
                    <span className="wc-badge wc-badge--success"><Zap size={11} /> {mod.lessons.length * 150} XP</span>
                  </div>
                  <h2 style={{ fontSize: "var(--text-lg)" }}>{mod.title}</h2>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", marginTop: "0.25rem" }}><RichText text={mod.summary} /></p>
                </div>
                <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--accent-primary)" }}>
                  {doneCount} / {mod.lessons.length} Rooms ({pct}%)
                </div>
              </div>

              <div className="wc-progress-bar">
                <div className="wc-progress-bar__fill" style={{ width: `${pct}%` }} />
              </div>

              <div className="kv-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 265px), 1fr))" }}>
                {visibleLessons.map((les) => {
                  const isDone = progress[les.id]?.status === "completed";
                  return (
                    <Link
                      key={les.id}
                      to={`/learn/${les.id}`}
                      className="wc-room-tile"
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem" }}>
                        <span className="mono" style={{ fontSize: "0.7rem", fontWeight: 700, color: isDone ? "var(--status-success)" : "var(--accent-primary)" }}>
                          ROOM {String(les.order).padStart(2, "0")}
                        </span>
                        <div style={{ display: "flex", gap: "0.3rem", alignItems: "center" }}>
                          {les.labId && (
                            <span className="wc-badge wc-badge--accent" style={{ fontSize: "0.66rem", padding: "0.08rem 0.45rem" }}>
                              <FlaskConical size={10} /> Lab
                            </span>
                          )}
                          {isDone ? <CheckCircle2 size={15} style={{ color: "var(--status-success)" }} /> : <Circle size={15} style={{ color: "var(--text-muted)" }} />}
                        </div>
                      </div>
                      <strong style={{ fontSize: "var(--text-sm)", lineHeight: 1.35 }}><RichText text={les.title} /></strong>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "auto" }}>
                        <span>{les.priority} &bull; {les.estimatedMinutes}m</span>
                        <span style={{ color: "var(--status-success)", fontWeight: 600 }}>+150 XP</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
