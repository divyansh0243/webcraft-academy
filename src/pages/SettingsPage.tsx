import { useState, type FormEvent } from "react";
import { Download, Save, Settings as SettingsIcon, Trash2 } from "lucide-react";
import { THEME_OPTIONS, useTheme } from "../hooks/useTheme";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { deleteAllStudentFirestoreRecords, updateStudentProfileFields } from "../lib/firebase/repositories";
import { deleteCurrentStudentAuthAccount } from "../lib/firebase/auth";
import type { LearningMode } from "../types/curriculum";

export function SettingsPage() {
  const { theme, setTheme, fontScale, setFontScale, reducedMotion, setReducedMotion } = useTheme();
  const { user, profile, setProfileLocal } = useAuth();
  const { progress, notes, bookmarks, flashcards, examAttempts, savedProjects, workspaces } = useStudentStore();

  const [displayName, setDisplayName] = useState(profile?.displayName ?? "");
  const [institution, setInstitution] = useState(profile?.institution ?? "");
  const [dailyGoal, setDailyGoal] = useState(profile?.dailyGoalMinutes ?? 30);
  const [learningMode, setLearningMode] = useState<LearningMode>(profile?.learningMode ?? "complete");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    if (!user || !profile) return;
    await updateStudentProfileFields(user.uid, {
      displayName: displayName.trim() || profile.displayName,
      institution: institution.trim(),
      dailyGoalMinutes: dailyGoal,
      learningMode,
      preferredTheme: theme,
    });
    setProfileLocal({
      ...profile,
      displayName: displayName.trim() || profile.displayName,
      institution: institution.trim(),
      dailyGoalMinutes: dailyGoal,
      learningMode,
      preferredTheme: theme,
    });
    setStatusMsg("Profile and preferences saved to Firestore.");
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile,
      progress,
      notes,
      bookmarks,
      flashcards,
      examAttempts,
      savedProjects,
      workspaces,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `webcraft-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    try {
      await deleteAllStudentFirestoreRecords(user.uid);
      await deleteCurrentStudentAuthAccount(user);
      setStatusMsg("Account and Firestore records deleted.");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Re-authenticate recently to delete your Auth account.");
    }
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem", maxWidth: "760px" }}>
      <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <SettingsIcon size={20} style={{ color: "var(--accent-primary)" }} /> Workspace &amp; Account Settings
      </h1>

      <section className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
        <h2 style={{ fontSize: "var(--text-md)" }}>Color Theme Mode (5 Presets) &amp; Accessibility</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "0.55rem" }}>
          {THEME_OPTIONS.map((t) => (
            <button
              key={t.id}
              type="button"
              className="wc-card"
              onClick={() => setTheme(t.id)}
              style={{
                padding: "0.65rem 0.75rem",
                cursor: "pointer",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                borderColor: theme === t.id ? "var(--accent-primary)" : "var(--border-subtle)",
                borderWidth: theme === t.id ? "2px" : "1px",
              }}
            >
              <span style={{ width: 22, height: 22, borderRadius: "6px", background: t.bg, border: `3px solid ${t.swatch}`, flexShrink: 0 }} />
              <span style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>{t.label}</span>
            </button>
          ))}
        </div>
        <label className="lab-field">
          <span>Reader Font Scale ({Math.round(fontScale * 100)}%)</span>
          <input type="range" min={0.85} max={1.3} step={0.05} value={fontScale} onChange={(e) => setFontScale(Number(e.target.value))} />
        </label>
        <label className="lab-check">
          <input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} /> Reduce UI motion animations
        </label>
      </section>

      <form className="wc-card" onSubmit={(e) => void handleSaveProfile(e)} style={{ display: "grid", gap: "0.85rem" }}>
        <h2 style={{ fontSize: "var(--text-md)" }}>Student Study Profile</h2>
        <label className="lab-field"><span>Display Name</span><input className="wc-input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} /></label>
        <label className="lab-field"><span>Institution / Program</span><input className="wc-input" value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="e.g. B.Tech CSE" /></label>
        <label className="lab-field"><span>Daily Study Target (minutes)</span><input type="number" min={5} max={480} className="wc-input" value={dailyGoal} onChange={(e) => setDailyGoal(Number(e.target.value))} /></label>
        <label className="lab-field"><span>Default Learning Mode</span>
          <select className="wc-select" value={learningMode} onChange={(e) => setLearningMode(e.target.value as LearningMode)}>
            <option value="crash">Crash Course</option>
            <option value="complete">Complete Course</option>
            <option value="advanced">Advanced Patterns</option>
            <option value="exam">Examination Focus</option>
          </select>
        </label>
        <button type="submit" className="wc-btn wc-btn--primary" disabled={!user} style={{ width: "fit-content" }}>
          <Save size={15} /> {user ? "Save Profile" : "Sign in to Save Cloud Profile"}
        </button>
        {statusMsg && <div className="badge-ok">{statusMsg}</div>}
      </form>

      <section className="wc-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
        <div>
          <strong>Data Portability &amp; Deletion</strong>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Download your progress, notes, flashcards, and workspaces anytime as JSON.</div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button type="button" className="wc-btn wc-btn--sm" onClick={handleExportJson}><Download size={14} /> Export JSON</button>
          {user && !confirmDelete && (
            <button type="button" className="wc-btn wc-btn--sm wc-btn--danger" onClick={() => setConfirmDelete(true)}>
              <Trash2 size={14} /> Delete Account
            </button>
          )}
          {user && confirmDelete && (
            <button type="button" className="wc-btn wc-btn--sm wc-btn--danger" onClick={() => void handleDeleteAccount()}>
              Confirm Permanent Deletion
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
