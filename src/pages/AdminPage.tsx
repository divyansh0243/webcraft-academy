import { ShieldCheck } from "lucide-react";
import { ALL_LESSON_METAS, ALL_MODULES } from "../data/curriculum";
import { ALL_PROJECTS } from "../data/projects/projects";
import { REFERENCE_ENTRIES } from "../data/reference/reference";
import { ALL_LABS } from "../labs/LabRegistry";
import { useAuth } from "../hooks/useAuth";

export function AdminPage() {
  const { isAdmin, user } = useAuth();

  if (!user || !isAdmin) {
    return (
      <div className="wc-card" style={{ display: "grid", gap: "0.5rem", maxWidth: "560px" }}>
        <h1 style={{ fontSize: "var(--text-lg)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <ShieldCheck size={20} style={{ color: "var(--status-danger)" }} /> Admin Authorization Required
        </h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          This view is enforced by Firestore custom claims (`request.auth.token.admin == true`). Student accounts cannot read administrative reports or answer keys.
        </p>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <ShieldCheck size={20} style={{ color: "var(--accent-primary)" }} /> Admin Curriculum Console
      </h1>

      <div className="kv-grid">
        <div className="wc-card"><span>Modules</span><strong>{ALL_MODULES.length}</strong></div>
        <div className="wc-card"><span>Lessons</span><strong>{ALL_LESSON_METAS.length}</strong></div>
        <div className="wc-card"><span>Visual Labs</span><strong>{ALL_LABS.length}</strong></div>
        <div className="wc-card"><span>Projects / Refs</span><strong>{ALL_PROJECTS.length} / {REFERENCE_ENTRIES.length}</strong></div>
      </div>

      <div className="wc-card">
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Signed in as administrator `{user.email}`. Manage `contentCorrections` and `examAnswerKeys` securely through authenticated Firebase Admin tooling.
        </p>
      </div>
    </div>
  );
}
