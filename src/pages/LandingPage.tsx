import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Code2, FlaskConical, GraduationCap, Library, ShieldCheck } from "lucide-react";
import { ALL_LESSON_METAS, ALL_MODULES, LEARNING_TRACKS } from "../data/curriculum";
import { useAuth } from "../hooks/useAuth";

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div style={{ display: "grid", gap: "2.5rem", paddingBlock: "1rem 3rem" }}>
      {/* Editorial Hero */}
      <section className="wc-card" style={{ padding: "clamp(1.5rem, 3vw, 2.75rem)", display: "grid", gap: "1.25rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          <span className="wc-badge wc-badge--accent">276 Interactive Lessons</span>
          <span className="wc-badge">All 65 Textbook Chapters Mapped</span>
          <span className="wc-badge">34 Visual Labs</span>
          <span className="wc-badge">1,132 Practice Drills</span>
        </div>

        <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.15, maxWidth: "24ch" }}>
          Learn Web Design &amp; Security by Writing, Breaking, and Verifying Real Code
        </h1>

        <p style={{ color: "var(--text-secondary)", maxWidth: "68ch", fontSize: "var(--text-md)" }}>
          WebCraft Academy turns the complete 393-page <em>Web Development &amp; Security — Extended Edition</em> reference into a structured multi-track interactive curriculum: live code execution inside a null-origin sandbox, step-checked exercises, visual engine simulators, and representative university exam preparation.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.25rem" }}>
          <Link to={user ? "/dashboard" : "/auth"} className="wc-btn wc-btn--primary">
            {user ? "Open Student Dashboard" : "Create Free Student Account"}
            <ArrowRight size={16} />
          </Link>
          <Link to="/learn/m01-l01" className="wc-btn">
            Start First Lesson
          </Link>
          <Link to="/roadmap" className="wc-btn">
            Browse 5 Learning Tracks
          </Link>
          <Link to="/playground" className="wc-btn wc-btn--ghost">
            Open Live Coding Studio
          </Link>
        </div>

        <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", borderTop: "1px solid var(--border-subtle)", paddingTop: "0.75rem" }}>
          Academic Transparency Note: Examination papers and question banks inside Track E are representative university-style practice assessments grounded in the textbook&apos;s model paper (Chapter 64) and viva chapters (22 &amp; 34) — not official institutional past papers.
        </p>
      </section>

      {/* Capabilities Grid */}
      <section style={{ display: "grid", gap: "1rem" }}>
        <h2 style={{ fontSize: "var(--text-xl)" }}>Built Like an Interactive Engineering Studio</h2>
        <div className="wc-grid-cards">
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
            <Code2 size={20} style={{ color: "var(--accent-primary)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Guided Multi-File Studio</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              CodeMirror 6 HTML, CSS, and JS tabs executing inside an isolated null-origin iframe sandbox with infinite-loop protection, DOM/CSS/JS evaluator assertions, and 4 progressive hints.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
            <FlaskConical size={20} style={{ color: "var(--track-css)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>34 Visual Simulators</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Manipulate Specificity tuples, Box Model geometry, Flexbox/Grid tracks, Event Loop microtasks, Closure scopes, WCAG Contrast ratios, and CSP headers directly.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
            <GraduationCap size={20} style={{ color: "var(--track-exam)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Timed Mock Exams &amp; Viva</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              1,132 questions across all 20 exam formats (objective + rubric-checked code &amp; theory) plus timed 30/50/70-mark mock papers and 1/3/7/14/30d spaced-repetition flashcards.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem" }}>
            <ShieldCheck size={20} style={{ color: "var(--track-security)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Optional Security Boundary</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Track A University Core completes cleanly without forcing backend or security modules; defensive XSS/CSRF/CSP labs in Track D are strictly isolated and educational.
            </p>
          </div>
        </div>
      </section>

      {/* Track Overview */}
      <section style={{ display: "grid", gap: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
          <h2 style={{ fontSize: "var(--text-xl)" }}>Five Structured Pathways ({ALL_MODULES.length} Modules, {ALL_LESSON_METAS.length} Lessons)</h2>
          <Link to="/roadmap" style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Explore full roadmap &rarr;</Link>
        </div>
        <div className="wc-grid-cards">
          {LEARNING_TRACKS.map((track) => (
            <Link key={track.id} to={`/roadmap?track=${track.id}`} className="wc-card" style={{ textDecoration: "none", display: "grid", gap: "0.5rem", alignContent: "start" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="wc-badge wc-badge--accent">Track {track.code}</span>
                <span className="wc-badge">{track.priority}</span>
              </div>
              <h3 style={{ fontSize: "var(--text-md)", color: "var(--text-primary)" }}>{track.title}</h3>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>{track.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wc-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Library size={22} style={{ color: "var(--accent-primary)" }} />
          <div>
            <strong>Need quick HTML, CSS, JS, or HTTP lookup?</strong>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Search 175 syntax cards with live runnable snippets or jump directly into 30 progressive projects.</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Link to="/reference" className="wc-btn wc-btn--sm">Master Reference</Link>
          <Link to="/projects" className="wc-btn wc-btn--sm wc-btn--primary"><BookOpen size={14} /> 30 Projects</Link>
        </div>
      </section>
    </div>
  );
}
