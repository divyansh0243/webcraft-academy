import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ALL_LABS, LabRenderer, type LabMeta } from "../labs/LabRegistry";
import { RichText } from "../components/ui/RichText";

const CATEGORIES: ("All" | LabMeta["category"])[] = [
  "All",
  "Web & HTML",
  "CSS Core",
  "CSS Layout & Motion",
  "JS Engine",
  "Browser & Security",
  "Backend & Full-Stack",
];

export function LabsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get("lab") || ALL_LABS[0].id;
  const [cat, setCat] = useState<"All" | LabMeta["category"]>("All");

  const filtered = useMemo(
    () => (cat === "All" ? ALL_LABS : ALL_LABS.filter((l) => l.category === cat)),
    [cat]
  );

  const activeLab = useMemo(
    () => ALL_LABS.find((l) => l.id === selectedId) ?? ALL_LABS[0],
    [selectedId]
  );

  const selectLab = (id: string) => {
    setSearchParams({ lab: id }, { replace: true });
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div>
        <h1 style={{ fontSize: "var(--text-xl)" }}>Interactive Visual Laboratories (42 Simulators)</h1>
        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
          Step interactively through CSS Specificity, Box Model, Flexbox, Grid, JS Event Loop, Express Middleware, SQL ACID Transactions, Auth/JWT, and Docker CI/CD.
        </p>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
        {CATEGORIES.map((c) => (
          <button key={c} type="button" className={`wc-btn wc-btn--sm ${cat === c ? "wc-btn--primary" : ""}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="labs-layout-grid">
        <aside className="wc-card" style={{ display: "grid", gap: "0.35rem", alignContent: "start", padding: "0.75rem" }}>
          {filtered.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => selectLab(lab.id)}
              style={{
                textAlign: "left",
                padding: "0.55rem 0.65rem",
                borderRadius: "var(--radius-sm)",
                border: "1px solid transparent",
                borderColor: activeLab.id === lab.id ? "var(--accent-primary)" : "transparent",
                background: activeLab.id === lab.id ? "var(--accent-soft)" : "transparent",
                color: activeLab.id === lab.id ? "var(--accent-primary)" : "var(--text-primary)",
                cursor: "pointer",
                display: "grid",
                gap: "0.15rem",
              }}
            >
              <strong style={{ fontSize: "var(--text-xs)" }}>{lab.title}</strong>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{lab.category}</span>
            </button>
          ))}
        </aside>

        <section className="wc-card" style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
          <div>
            <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.35rem" }}>
              <span className="wc-badge wc-badge--accent">{activeLab.category}</span>
              <span className="wc-badge">Interactive Engine Lab</span>
            </div>
            <h2 style={{ fontSize: "var(--text-lg)" }}>{activeLab.title}</h2>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}><RichText text={activeLab.summary} /></p>
          </div>
          <LabRenderer labId={activeLab.id} />
        </section>
      </div>
    </div>
  );
}
