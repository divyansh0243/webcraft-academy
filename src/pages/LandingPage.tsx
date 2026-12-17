import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Code2, FlaskConical, GraduationCap, Library, Play, ShieldCheck, Sparkles } from "lucide-react";
import { ALL_LESSON_METAS, ALL_MODULES, LEARNING_TRACKS } from "../data/curriculum";
import { useAuth } from "../hooks/useAuth";
import { CodeBlock } from "../components/ui/CodeBlock";

const HERO_DEMOS = [
  {
    id: "grid",
    label: "CSS Grid Card",
    lang: "css" as const,
    code: `.course-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 0.75rem;\n}\n.tile {\n  border-left: 3px solid #2451E6;\n  padding: 0.75rem;\n}`,
    previewType: "grid" as const,
  },
  {
    id: "dom",
    label: "XSS-Safe DOM",
    lang: "javascript" as const,
    code: `function addComment(list, rawInput) {\n  const li = document.createElement('li');\n  // textContent neutralizes injected tags safely\n  li.textContent = rawInput;\n  list.appendChild(li);\n}`,
    previewType: "dom" as const,
  },
  {
    id: "html",
    label: "Semantic Form",
    lang: "html" as const,
    code: `<form aria-label="Course Enroll">\n  <label for="code">Course</label>\n  <input id="code" value="CSE-WEB" required>\n  <button type="submit">Enroll</button>\n</form>`,
    previewType: "html" as const,
  },
];

const TRACK_COLORS: Record<string, string> = {
  "track-a": "var(--track-html)",
  "track-b": "var(--track-css)",
  "track-c": "var(--track-fullstack)",
  "track-d": "var(--track-security)",
  "track-e": "var(--track-exam)",
};

export function LandingPage() {
  const { user } = useAuth();
  const [demoIdx, setDemoIdx] = useState(0);
  const [domInput, setDomInput] = useState("<img src=x onerror=alert(1)>");
  const [domList, setDomList] = useState<string[]>(["Validated literal text item"]);
  const activeDemo = HERO_DEMOS[demoIdx];

  return (
    <div style={{ display: "grid", gap: "2.5rem", paddingBlock: "1rem 3rem" }}>
      {/* Interactive Editorial Hero */}
      <section className="wc-card wc-hero-grid" style={{ padding: "clamp(1.35rem, 3vw, 2.5rem)", borderTop: "3px solid var(--accent-primary)" }}>
        <div style={{ display: "grid", gap: "1.15rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            <span className="wc-badge wc-subj-html">HTML5</span>
            <span className="wc-badge wc-subj-css">CSS3 Layout</span>
            <span className="wc-badge wc-subj-javascript">JavaScript</span>
            <span className="wc-badge wc-subj-browser">DOM &amp; Browser</span>
            <span className="wc-badge wc-subj-security">Web Security</span>
          </div>

          <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.12 }}>
            Master Web Design &amp; Security by Writing, Breaking &amp; Verifying Real Code
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-md)" }}>
            An interactive engineering studio built for deep practical fluency: run code safely in a null-origin sandbox, explore 34 live engine simulators, complete 30 progressive builds, and prepare with 1,132 exam-ready drills.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
            <Link to={user ? "/dashboard" : "/auth"} className="wc-btn wc-btn--primary" style={{ minHeight: "42px" }}>
              <Sparkles size={16} />
              {user ? "Open Student Dashboard" : "Create Free Student Account"}
              <ArrowRight size={16} />
            </Link>
            <Link to="/learn/m01-l01" className="wc-btn" style={{ minHeight: "42px" }}>
              <Play size={15} /> Start Lesson 1
            </Link>
            <Link to="/playground" className="wc-btn wc-btn--ghost" style={{ minHeight: "42px" }}>
              Open Coding Studio
            </Link>
          </div>
        </div>

        {/* Live Interactive Mini Playground */}
        <div className="wc-card" style={{ display: "grid", gap: "0.75rem", background: "var(--bg-subtle)", padding: "0.9rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.4rem" }}>
            <strong style={{ fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-muted)" }}>
              Interactive Preview
            </strong>
            <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
              {HERO_DEMOS.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  className={`wc-btn wc-btn--sm ${i === demoIdx ? "wc-btn--primary" : ""}`}
                  onClick={() => setDemoIdx(i)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <CodeBlock code={activeDemo.code} language={activeDemo.lang} title={activeDemo.label} />

          <div className="card" style={{ padding: "0.75rem", display: "grid", gap: "0.5rem" }}>
            {activeDemo.previewType === "grid" && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(115px, 1fr))", gap: "0.5rem" }}>
                <div className="wf-box" style={{ borderLeft: "3px solid var(--track-html)" }}>HTML5 Semantic</div>
                <div className="wf-box" style={{ borderLeft: "3px solid var(--track-css)" }}>CSS Grid Auto</div>
                <div className="wf-box" style={{ borderLeft: "3px solid var(--track-js)" }}>JS Event Loop</div>
              </div>
            )}
            {activeDemo.previewType === "dom" && (
              <div style={{ display: "grid", gap: "0.45rem" }}>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <input className="wc-input" style={{ minHeight: "32px", fontSize: "0.78rem" }} value={domInput} onChange={(e) => setDomInput(e.target.value)} aria-label="Test XSS safe string" />
                  <button
                    type="button"
                    className="wc-btn wc-btn--sm wc-btn--primary"
                    onClick={() => { if (domInput.trim()) setDomList((p) => [domInput.trim(), ...p].slice(0, 3)); }}
                  >
                    Append
                  </button>
                </div>
                <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "var(--text-xs)" }}>
                  {domList.map((txt, idx) => <li key={idx}><code>{txt}</code></li>)}
                </ul>
              </div>
            )}
            {activeDemo.previewType === "html" && (
              <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", gap: "0.4rem", alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ fontSize: "var(--text-xs)", fontWeight: 600 }}>Course</span>
                <input className="wc-input" style={{ width: "130px", minHeight: "32px", fontSize: "0.78rem" }} defaultValue="CSE-WEB" />
                <button type="submit" className="wc-btn wc-btn--sm wc-btn--primary">Validated</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section style={{ display: "grid", gap: "1rem" }}>
        <h2 style={{ fontSize: "var(--text-xl)" }}>Built Like a Live Engineering Workshop</h2>
        <div className="wc-grid-cards">
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderLeft: "3px solid var(--track-html)" }}>
            <Code2 size={20} style={{ color: "var(--track-html)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Guided Multi-File Studio</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              CodeMirror 6 HTML, CSS, and JS workspaces inside an isolated null-origin iframe sandbox with loop protection, DOM/CSS/JS evaluators, and progressive hints.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderLeft: "3px solid var(--track-css)" }}>
            <FlaskConical size={20} style={{ color: "var(--track-css)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>34 Visual Engine Simulators</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Manipulate Specificity tuples, Box Model layers, Flexbox/Grid tracks, Event Loop queues, Closure environments, WCAG Contrast ratios, and CSP policies directly.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderLeft: "3px solid var(--track-exam)" }}>
            <GraduationCap size={20} style={{ color: "var(--track-exam)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Timed Mock Exams &amp; Viva</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              1,132 representative questions spanning 20 exam formats, timed 30/50/70-mark mock assessments, oral viva drills, and 1/3/7/14/30d spaced-repetition flashcards.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderLeft: "3px solid var(--track-security)" }}>
            <ShieldCheck size={20} style={{ color: "var(--track-security)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Modular Pathways &amp; Safe Labs</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Complete Core University Web Design seamlessly without mandatory backend or security prerequisites; optional Track D security labs run strictly in synthetic isolation.
            </p>
          </div>
        </div>
      </section>

      {/* Track Overview */}
      <section style={{ display: "grid", gap: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
          <h2 style={{ fontSize: "var(--text-xl)" }}>Five Learning Pathways ({ALL_MODULES.length} Modules &bull; {ALL_LESSON_METAS.length} Lessons)</h2>
          <Link to="/roadmap" style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Explore full curriculum &rarr;</Link>
        </div>
        <div className="wc-grid-cards">
          {LEARNING_TRACKS.map((track) => (
            <Link
              key={track.id}
              to={`/roadmap?track=${track.id}`}
              className="wc-card"
              style={{
                textDecoration: "none",
                display: "grid",
                gap: "0.5rem",
                alignContent: "start",
                borderTop: `3px solid ${TRACK_COLORS[track.id] ?? "var(--accent-primary)"}`,
              }}
            >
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
            <strong>Instant HTML, CSS, JS &amp; Security Lookup + 30 Projects</strong>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Search 175 crisp syntax cards or evaluate milestone-driven builds inside the sandbox.</div>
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
