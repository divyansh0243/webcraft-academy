import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Eye, FolderGit2, Save } from "lucide-react";
import { ALL_PROJECTS } from "../data/projects/projects";
import { CodeStudio } from "../components/studio/CodeStudio";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get("id") || ALL_PROJECTS[0].id;
  const [levelFilter, setLevelFilter] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");
  const [showSolution, setShowSolution] = useState(false);
  const [milestoneStatus, setMilestoneStatus] = useState<{ pass: boolean; details: { pass: boolean; msg: string }[] } | null>(null);
  const [currentFiles, setCurrentFiles] = useState<Record<string, string> | null>(null);

  const { user } = useAuth();
  const { savedProjects, saveProject } = useStudentStore();

  const filtered = useMemo(
    () => (levelFilter === "All" ? ALL_PROJECTS : ALL_PROJECTS.filter((p) => p.level === levelFilter)),
    [levelFilter]
  );
  const project = useMemo(
    () => ALL_PROJECTS.find((p) => p.id === activeId) ?? ALL_PROJECTS[0],
    [activeId]
  );

  const savedRecord = savedProjects[project.id];
  const initialFiles = showSolution
    ? project.referenceSolution
    : savedRecord?.files && Object.keys(savedRecord.files).length > 0
      ? savedRecord.files
      : project.starterFiles;

  const assertions = useMemo(
    () => project.milestones.flatMap((m) => (m.assertion ? [m.assertion] : [])),
    [project]
  );

  const selectProject = (id: string) => {
    setShowSolution(false);
    setMilestoneStatus(null);
    setCurrentFiles(null);
    setSearchParams({ id }, { replace: true });
  };

  const handleSave = async () => {
    if (!user) return;
    await saveProject({
      projectId: project.id,
      templateId: project.id,
      title: project.title,
      description: project.brief,
      files: currentFiles ?? initialFiles,
      completedMilestones: milestoneStatus?.pass ? project.milestones.map((m) => m.id) : [],
      activeFile: "index.html",
      updatedAt: Date.now(),
    });
  };

  return (
    <div style={{ display: "grid", gap: "1.25rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-xl)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FolderGit2 size={20} style={{ color: "var(--accent-primary)" }} /> Progressive Project Tracks (30 Builds)
          </h1>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
            10 Beginner, 10 Intermediate, and 10 Advanced builds with milestone evaluators, starter scaffolds, and accessible reference solutions.
          </p>
        </div>

        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
            <button key={lvl} type="button" className={`wc-btn wc-btn--sm ${levelFilter === lvl ? "wc-btn--primary" : ""}`} onClick={() => setLevelFilter(lvl)}>
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="labs-layout-grid">
        <aside className="wc-card" style={{ display: "grid", gap: "0.3rem", maxHeight: "680px", overflowY: "auto", alignContent: "start", padding: "0.75rem" }}>
          {filtered.map((p) => {
            const done = (savedProjects[p.id]?.completedMilestones?.length ?? 0) > 0;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectProject(p.id)}
                style={{
                  textAlign: "left",
                  padding: "0.5rem 0.65rem",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid transparent",
                  borderColor: project.id === p.id ? "var(--accent-primary)" : "transparent",
                  background: project.id === p.id ? "var(--accent-soft)" : "transparent",
                  color: project.id === p.id ? "var(--accent-primary)" : "var(--text-primary)",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>
                  {done ? "✓ " : ""}{p.number}. {p.title}
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{p.level} &bull; ~{p.estimatedHours}h</div>
              </button>
            );
          })}
        </aside>

        <section style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
          <div className="wc-card" style={{ display: "grid", gap: "0.75rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                <span className="wc-badge wc-badge--accent">{project.level}</span>
                <span className="wc-badge">{project.track.toUpperCase()}</span>
                <span className="wc-badge">~{project.estimatedHours}h Build</span>
              </div>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                <button type="button" className="wc-btn wc-btn--sm" onClick={() => setShowSolution((s) => !s)}>
                  <Eye size={14} /> {showSolution ? "Load My Starter" : "Compare Reference Solution"}
                </button>
                <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" disabled={!user} onClick={() => void handleSave()}>
                  <Save size={14} /> {user ? "Save Build" : "Sign in to Save"}
                </button>
              </div>
            </div>

            <h2 style={{ fontSize: "var(--text-lg)" }}>Project {project.number}: {project.title}</h2>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}><RichText text={project.brief} /></p>

            <div className="lab-grid">
              <div className="kv-item">
                <strong>Milestones Evaluated in Studio</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "1.1rem" }}>
                  {project.milestones.map((m) => (
                    <li key={m.id}><strong>{m.title}:</strong> <RichText text={m.checkDescription} /></li>
                  ))}
                </ul>
              </div>
              <div className="kv-item">
                <strong>Quality &amp; Accessibility Checklist</strong>
                <ul style={{ margin: "4px 0 0", paddingLeft: "1.1rem" }}>
                  {project.accessibilityChecklist.map((c) => <li key={c}><RichText text={c} /></li>)}
                </ul>
              </div>
            </div>

            {milestoneStatus && (
              <div className={milestoneStatus.pass ? "badge-ok" : "badge-warn"}>
                <CheckCircle2 size={14} style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                {milestoneStatus.details.map((d, i) => (
                  <div key={i}>{d.pass ? "PASS" : "CHECK"}: {d.msg}</div>
                ))}
              </div>
            )}
          </div>

          <CodeStudio
            key={`${project.id}-${showSolution ? "sol" : "work"}`}
            title={`${project.title}${showSolution ? " (Reference Solution)" : ""}`}
            initialFiles={initialFiles}
            onFilesChange={(files) => setCurrentFiles(files)}
            assertions={assertions}
            onAssertionResult={(pass, details) => setMilestoneStatus({ pass, details })}
          />
        </section>
      </div>
    </div>
  );
}
