import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, Bookmark, Search } from "lucide-react";
import { REFERENCE_ENTRIES } from "../data/reference/reference";
import { useStudentStore } from "../hooks/useStudentStore";
import type { ReferenceEntry } from "../types/curriculum";

export function ReferencePage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState<"all" | ReferenceEntry["category"]>("all");
  const { bookmarks, toggleBookmark } = useStudentStore();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCE_ENTRIES.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.definition.toLowerCase().includes(q) ||
        entry.syntax.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div>
        <h1 style={{ fontSize: "var(--text-xl)" }}>Searchable Master Reference ({REFERENCE_ENTRIES.length} Entries)</h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Instant HTML elements, CSS properties, JavaScript APIs, HTTP/Security controls, and obsolete pattern warnings.
        </p>
      </div>

      <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {(["all", "html", "css", "javascript", "security"] as const).map((cat) => (
            <button key={cat} type="button" className={`wc-btn wc-btn--sm ${category === cat ? "wc-btn--primary" : ""}`} onClick={() => setCategory(cat)}>
              {cat === "all" ? "All Categories" : cat.toUpperCase()}
            </button>
          ))}
        </div>

        <div style={{ position: "relative" }}>
          <Search size={15} style={{ position: "absolute", left: 12, top: 12, color: "var(--text-muted)" }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lookup syntax, property, element, or rule (e.g. box-sizing, fetch, CSP, dialog)..."
            className="wc-input"
            style={{ paddingLeft: "2.25rem" }}
          />
        </div>
      </div>

      <div className="wc-grid-cards">
        {filtered.slice(0, 60).map((entry) => {
          const saved = bookmarks.some((b) => b.itemId === entry.id);
          return (
            <article key={entry.id} className="wc-card" style={{ display: "grid", gap: "0.6rem", alignContent: "start" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <span className="wc-badge wc-badge--accent">{entry.category.toUpperCase()}</span>
                <button
                  type="button"
                  className="wc-btn wc-btn--ghost wc-btn--sm"
                  onClick={() => void toggleBookmark({ itemId: entry.id, itemType: "reference", title: entry.name, subtitle: entry.bookRef, route: `/reference?q=${encodeURIComponent(entry.name)}` })}
                  aria-label="Bookmark reference entry"
                >
                  <Bookmark size={14} style={{ color: saved ? "var(--accent-primary)" : undefined }} />
                </button>
              </div>

              <h2 style={{ fontSize: "var(--text-md)" }}><code>{entry.name}</code></h2>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>{entry.definition}</p>

              {entry.obsoleteWarning && (
                <div className="wc-callout wc-callout--danger" style={{ fontSize: "var(--text-xs)" }}>
                  <AlertTriangle size={13} style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
                  {entry.obsoleteWarning}
                </div>
              )}

              <pre className="lab-code"><code>{entry.syntax}</code></pre>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                <span>{entry.bookRef ?? "Reference"}</span>
                {entry.relatedLessonIds[0] && (
                  <Link to={`/learn/${entry.relatedLessonIds[0]}`} style={{ fontWeight: 600 }}>Open Lesson &rarr;</Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
