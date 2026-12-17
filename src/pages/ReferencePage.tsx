import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, Bookmark, Play, Search } from "lucide-react";
import { REFERENCE_ENTRIES } from "../data/reference/reference";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";
import { CodeBlock } from "../components/ui/CodeBlock";
import { buildSandboxedSrcDoc } from "../lib/engines/evaluator";
import type { ReferenceEntry } from "../types/curriculum";

export function ReferencePage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState<"all" | ReferenceEntry["category"]>("all");
  const [limit, setLimit] = useState(48);
  const [previewId, setPreviewId] = useState<string | null>(null);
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

  const visibleEntries = filtered.slice(0, limit);

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div>
        <h1 style={{ fontSize: "var(--text-xl)" }}>Searchable Master Reference ({REFERENCE_ENTRIES.length} Entries)</h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Instant HTML5 elements, CSS3 properties, ECMAScript APIs, HTTP/Security headers, syntax highlights, and live runnable previews.
        </p>
      </div>

      <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {(["all", "html", "css", "javascript", "security"] as const).map((cat) => (
            <button key={cat} type="button" className={`wc-btn wc-btn--sm ${category === cat ? "wc-btn--primary" : ""}`} onClick={() => { setCategory(cat); setLimit(48); }}>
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
        {visibleEntries.map((entry) => {
          const saved = bookmarks.some((b) => b.itemId === entry.id);
          const isOpen = previewId === entry.id;
          return (
            <article key={entry.id} className="wc-card" style={{ display: "grid", gap: "0.65rem", alignContent: "start" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                <span className={`wc-badge wc-subj-${entry.category}`}>{entry.category.toUpperCase()}</span>
                <div style={{ display: "flex", gap: "0.25rem" }}>
                  <button
                    type="button"
                    className={`wc-btn wc-btn--sm ${isOpen ? "wc-btn--primary" : "wc-btn--ghost"}`}
                    onClick={() => setPreviewId(isOpen ? null : entry.id)}
                  >
                    <Play size={12} /> {isOpen ? "Hide" : "Run"}
                  </button>
                  <button
                    type="button"
                    className="wc-btn wc-btn--ghost wc-btn--sm"
                    onClick={() => void toggleBookmark({ itemId: entry.id, itemType: "reference", title: entry.name, subtitle: entry.category.toUpperCase(), route: `/reference?q=${encodeURIComponent(entry.name)}` })}
                    aria-label="Bookmark reference entry"
                  >
                    <Bookmark size={14} style={{ color: saved ? "var(--accent-primary)" : undefined }} />
                  </button>
                </div>
              </div>

              <h2 style={{ fontSize: "var(--text-md)" }}><code className="wc-inline-code">{entry.name}</code></h2>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}><RichText text={entry.definition} /></p>

              {entry.obsoleteWarning && (
                <div className="wc-callout wc-callout--danger" style={{ fontSize: "var(--text-xs)" }}>
                  <AlertTriangle size={13} style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
                  <RichText text={entry.obsoleteWarning} />
                </div>
              )}

              <CodeBlock
                code={entry.syntax}
                language={entry.category === "html" ? "html" : entry.category === "css" ? "css" : "javascript"}
                title={entry.name}
              />

              {isOpen && (
                <iframe
                  title={`Live preview for ${entry.name}`}
                  sandbox="allow-scripts"
                  srcDoc={buildSandboxedSrcDoc({
                    runId: entry.id,
                    html: entry.exampleCode.html,
                    css: entry.exampleCode.css,
                    js: entry.exampleCode.js,
                  })}
                  style={{ width: "100%", height: "130px", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", background: "#ffffff" }}
                />
              )}

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
                <span>{entry.category.toUpperCase()} Spec</span>
                {entry.relatedLessonIds[0] && (
                  <Link to={`/learn/${entry.relatedLessonIds[0]}`} style={{ fontWeight: 600 }}>Open Lesson &rarr;</Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length > visibleEntries.length && (
        <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem" }}>
          <button type="button" className="wc-btn" onClick={() => setLimit((l) => l + 48)}>
            Load More ({filtered.length - visibleEntries.length} remaining)
          </button>
          <button type="button" className="wc-btn wc-btn--primary" onClick={() => setLimit(filtered.length)}>
            Show All {filtered.length} Entries
          </button>
        </div>
      )}
    </div>
  );
}
