import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Circle, Clock, Search } from "lucide-react";
import { ALL_MODULES, LEARNING_TRACKS } from "../data/curriculum";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";
import type { TrackId } from "../types/curriculum";

export function RoadmapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTrack = (searchParams.get("track") as TrackId | "all") || "all";
  const [trackFilter, setTrackFilter] = useState<TrackId | "all">(initialTrack);
  const [query, setQuery] = useState("");
  const { progress } = useStudentStore();

  const modules = useMemo(() => {
    return ALL_MODULES.filter((m) => {
      if (trackFilter !== "all") {
        const trackDef = LEARNING_TRACKS.find((t) => t.id === trackFilter);
        if (trackDef && !trackDef.moduleIds.includes(m.id)) return false;
      }
      if (!query.trim()) return true;
      const q = query.trim().toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.lessons.some((l) => l.title.toLowerCase().includes(q))
      );
    });
  }, [trackFilter, query]);

  const setTrack = (t: TrackId | "all") => {
    setTrackFilter(t);
    if (t === "all") searchParams.delete("track");
    else searchParams.set("track", t);
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={{ display: "grid", gap: "0.5rem" }}>
        <h1 style={{ fontSize: "var(--text-xl)" }}>Complete Full-Stack &amp; Web Design Curriculum (26 Modules &bull; 296 Lessons)</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
          Master Frontend Web Design (HTML5, CSS3, JavaScript, DOM), complete Backend &amp; Databases (Node.js, Express 5, REST APIs, PostgreSQL, Redis, WebSockets, Docker CI), Optional Defensive Security, and Exam Preparation.
        </p>
      </div>

      <div className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          <button type="button" className={`wc-btn wc-btn--sm ${trackFilter === "all" ? "wc-btn--primary" : ""}`} onClick={() => setTrack("all")}>
            All Tracks (26 Modules)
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

        <div style={{ position: "relative" }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: 12, color: "var(--text-muted)" }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter modules or lessons by topic (e.g. Flexbox, Event Loop, CSP, Forms)..."
            className="wc-input"
            style={{ paddingLeft: "2.25rem" }}
          />
        </div>
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {modules.map((mod) => {
          const doneCount = mod.lessons.filter((l) => progress[l.id]?.status === "completed").length;
          return (
            <section key={mod.id} className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.3rem" }}>
                    <span className="wc-badge wc-badge--accent">Module {String(mod.number).padStart(2, "0")}</span>
                    <span className={`wc-badge wc-subj-${mod.subject}`}>{mod.subject.toUpperCase()}</span>
                    <span className="wc-badge">{mod.track.toUpperCase()}</span>
                    <span className="wc-badge"><Clock size={11} /> ~{mod.estimatedHours}h</span>
                  </div>
                  <h2 style={{ fontSize: "var(--text-lg)" }}>{mod.title}</h2>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", marginTop: "0.2rem" }}><RichText text={mod.summary} /></p>
                </div>
                <div style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--accent-primary)" }}>
                  {doneCount} / {mod.lessons.length} done
                </div>
              </div>

              <div className="wc-progress-bar">
                <div className="wc-progress-bar__fill" style={{ width: `${Math.round((doneCount / Math.max(1, mod.lessons.length)) * 100)}%` }} />
              </div>

              <div className="kv-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))" }}>
                {mod.lessons.map((les) => {
                  const isDone = progress[les.id]?.status === "completed";
                  return (
                    <Link
                      key={les.id}
                      to={`/learn/${les.id}`}
                      className="kv-item"
                      style={{
                        textDecoration: "none",
                        color: "inherit",
                        flexDirection: "row",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: "0.5rem",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem", color: "var(--text-primary)", fontWeight: 500, minWidth: 0 }}>
                        {isDone ? <CheckCircle2 size={15} style={{ color: "var(--status-success)", flexShrink: 0, marginTop: 2 }} /> : <Circle size={15} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 2 }} />}
                        <span>{les.order}. <RichText text={les.title} /></span>
                      </span>
                      <span style={{ color: "var(--text-muted)", fontSize: "0.7rem", whiteSpace: "nowrap" }}>{les.estimatedMinutes}m</span>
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
