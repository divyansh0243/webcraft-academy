import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Download, Pin, Plus, StickyNote, Trash2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";

export function NotesBookmarksPage() {
  const { user } = useAuth();
  const { notes, bookmarks, upsertNote, removeNote, toggleBookmark } = useStudentStore();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [search, setSearch] = useState("");

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    const sorted = [...notes].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    if (!q) return sorted;
    return sorted.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [notes, search]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    await upsertNote({
      noteId: `note-${Date.now()}`,
      lessonId: "general",
      title: title.trim(),
      content: content.trim(),
      tags: tagsText.split(",").map((s) => s.trim()).filter(Boolean),
      pinned: false,
    });
    setTitle("");
    setContent("");
    setTagsText("");
  };

  const exportMarkdown = () => {
    const md = [
      "# WebCraft Study Notes & Bookmarks",
      "",
      "## Notes",
      ...notes.map((n) => `### ${n.title}\nTags: ${n.tags.join(", ")}\n\n${n.content}\n`),
      "## Bookmarks",
      ...bookmarks.map((b) => `- [${b.itemType}] **${b.title}** (${b.subtitle ?? ""})`),
    ].join("\n");
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "webcraft-notes-export.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-xl)" }}>Study Notes &amp; Saved Bookmarks</h1>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
            {user ? "Synced privately to your Firestore account." : "Sign in to persist notes & bookmarks across devices."}
          </p>
        </div>
        <button type="button" className="wc-btn wc-btn--sm" onClick={exportMarkdown}>
          <Download size={14} /> Export Markdown
        </button>
      </div>

      <div className="lab-grid">
        <form className="wc-card" onSubmit={(e) => void handleCreate(e)} style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
          <h2 style={{ fontSize: "var(--text-md)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <StickyNote size={16} /> Create Study Note
          </h2>
          <input className="wc-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title (e.g. Box Model vs Margin Collapse)" required />
          <textarea className="wc-textarea" rows={4} value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write concise synthesis, formulas, or exam traps..." required />
          <input className="wc-input" value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="Tags comma-separated (e.g. css, exam)" />
          <button type="submit" className="wc-btn wc-btn--primary"><Plus size={15} /> Save Note</button>
        </form>

        <div className="wc-card" style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
          <h2 style={{ fontSize: "var(--text-md)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <Bookmark size={16} /> Saved Bookmarks ({bookmarks.length})
          </h2>
          {bookmarks.length === 0 ? (
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>No bookmarks saved yet. Bookmark lessons or reference entries as you study.</p>
          ) : (
            <div style={{ display: "grid", gap: "0.4rem" }}>
              {bookmarks.map((b) => (
                <div key={`${b.itemType}-${b.itemId}`} className="kv-item" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <Link to={b.route ?? "/roadmap"} style={{ fontWeight: 600 }}>{b.title}</Link>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{b.itemType.toUpperCase()} {b.subtitle ? `• ${b.subtitle}` : ""}</div>
                  </div>
                  <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => void toggleBookmark(b)} aria-label="Remove bookmark">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <h2 style={{ fontSize: "var(--text-md)" }}>Your Notes ({filteredNotes.length})</h2>
          <input type="search" className="wc-input" style={{ maxWidth: 280 }} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter notes..." />
        </div>

        {filteredNotes.length === 0 ? (
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>No study notes recorded yet.</p>
        ) : (
          <div className="wc-grid-cards">
            {filteredNotes.map((n) => (
              <article key={n.noteId} className="kv-item" style={{ gap: "0.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: "var(--text-sm)" }}>{n.title}</strong>
                  <div style={{ display: "flex", gap: "0.25rem" }}>
                    <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => void upsertNote({ ...n, pinned: !n.pinned })} aria-label="Pin note">
                      <Pin size={13} style={{ color: n.pinned ? "var(--accent-primary)" : undefined }} />
                    </button>
                    <button type="button" className="wc-btn wc-btn--ghost wc-btn--sm" onClick={() => void removeNote(n.noteId)} aria-label="Delete note">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: "var(--text-xs)", whiteSpace: "pre-wrap" }}>{n.content}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                  {n.tags.map((t) => <span key={t} className="wc-badge">{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
