import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, BookOpen, FlaskConical, Library, FolderGit2 } from "lucide-react";
import { ALL_LESSON_METAS } from "../../data/curriculum";
import { ALL_PROJECTS } from "../../data/projects/projects";
import { REFERENCE_ENTRIES } from "../../data/reference/reference";
import { ALL_LABS } from "../../labs/LabRegistry";

export function GlobalSearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        lessons: ALL_LESSON_METAS.slice(0, 5),
        labs: ALL_LABS.slice(0, 4),
        refs: REFERENCE_ENTRIES.slice(0, 4),
        projects: ALL_PROJECTS.slice(0, 3),
      };
    }
    return {
      lessons: ALL_LESSON_METAS.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.tags.some((t) => t.toLowerCase().includes(q)) ||
          l.subject.toLowerCase().includes(q)
      ).slice(0, 8),
      labs: ALL_LABS.filter(
        (lab) => lab.title.toLowerCase().includes(q) || lab.summary.toLowerCase().includes(q)
      ).slice(0, 5),
      refs: REFERENCE_ENTRIES.filter(
        (r) => r.name.toLowerCase().includes(q) || r.definition.toLowerCase().includes(q)
      ).slice(0, 6),
      projects: ALL_PROJECTS.filter(
        (p) => p.title.toLowerCase().includes(q) || p.brief.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  if (!open) return null;

  const go = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global curriculum search"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgb(0 0 0 / 0.5)",
        display: "grid",
        placeItems: "start center",
        padding: "10vh 1rem 1rem",
      }}
    >
      <div
        className="wc-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "min(680px, 100%)",
          maxHeight: "76vh",
          display: "grid",
          gridTemplateRows: "auto 1fr",
          gap: "0.75rem",
          boxShadow: "var(--shadow-popover)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "0.6rem" }}>
          <Search size={18} style={{ color: "var(--text-muted)" }} />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 296 FSD lessons, 42 labs, 175 reference entries, or 30 projects..."
            style={{
              flex: 1,
              border: 0,
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "var(--text-base)",
              outline: "none",
            }}
          />
          <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div style={{ overflowY: "auto", display: "grid", gap: "1rem", paddingRight: "0.25rem" }}>
          {results.lessons.length > 0 && (
            <div>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>LESSONS</div>
              <div style={{ display: "grid", gap: "0.25rem" }}>
                {results.lessons.map((l) => (
                  <button key={l.id} type="button" className="wc-btn wc-btn--ghost" style={{ justifyContent: "space-between", textAlign: "left" }} onClick={() => go(`/learn/${l.id}`)}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <BookOpen size={14} /> {l.title}
                    </span>
                    <span className="wc-badge">{l.moduleId.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.labs.length > 0 && (
            <div>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>INTERACTIVE LABS</div>
              <div style={{ display: "grid", gap: "0.25rem" }}>
                {results.labs.map((lab) => (
                  <button key={lab.id} type="button" className="wc-btn wc-btn--ghost" style={{ justifyContent: "space-between", textAlign: "left" }} onClick={() => go(`/labs?lab=${lab.id}`)}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FlaskConical size={14} /> {lab.title}
                    </span>
                    <span className="wc-badge">{lab.category}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.refs.length > 0 && (
            <div>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>REFERENCE LOOKUP</div>
              <div style={{ display: "grid", gap: "0.25rem" }}>
                {results.refs.map((r) => (
                  <button key={r.id} type="button" className="wc-btn wc-btn--ghost" style={{ justifyContent: "space-between", textAlign: "left" }} onClick={() => go(`/reference?q=${encodeURIComponent(r.name)}`)}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Library size={14} /> {r.name}
                    </span>
                    <span className="wc-badge">{r.category.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.projects.length > 0 && (
            <div>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)", marginBottom: "0.35rem" }}>PROJECTS</div>
              <div style={{ display: "grid", gap: "0.25rem" }}>
                {results.projects.map((p) => (
                  <button key={p.id} type="button" className="wc-btn wc-btn--ghost" style={{ justifyContent: "space-between", textAlign: "left" }} onClick={() => go(`/projects?id=${p.id}`)}>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <FolderGit2 size={14} /> {p.title}
                    </span>
                    <span className="wc-badge">{p.level}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
