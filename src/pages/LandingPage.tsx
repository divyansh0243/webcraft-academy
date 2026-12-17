import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Code2, FlaskConical, GraduationCap, Library, Play, ShieldCheck, Sparkles } from "lucide-react";
import { ALL_LESSON_METAS, ALL_MODULES, LEARNING_TRACKS } from "../data/curriculum";
import { useAuth } from "../hooks/useAuth";
import { CodeBlock } from "../components/ui/CodeBlock";
import { buildSandboxedSrcDoc } from "../lib/engines/evaluator";
import { FsdRequestTraceLab } from "../labs/FullStackBackendLabs";

interface LiveWebsiteDemo {
  id: string;
  label: string;
  tagline: string;
  html: string;
  css: string;
  js: string;
}

const LIVE_WEBSITES: LiveWebsiteDemo[] = [
  {
    id: "saas",
    label: "SaaS Landing Site",
    tagline: "Responsive nav + feature bento + interactive waitlist form",
    html: `<header class="site-nav">
  <div class="logo">NovaCloud</div>
  <nav><a href="#features">Features</a><a href="#pricing">Pricing</a></nav>
</header>
<section class="hero">
  <span class="pill">v2.4 Released</span>
  <h1>Ship resilient web apps 10x faster</h1>
  <p>Zero-config edge routing, automated rollbacks, and live telemetry.</p>
  <form id="waitlist" class="cta-row">
    <input id="email" type="email" placeholder="you@studio.dev" required>
    <button type="submit">Join Beta</button>
  </form>
  <p id="status" class="status"></p>
</section>
<section id="features" class="bento">
  <article><h3>99.99% Edge SLA</h3><p>Sub-30ms global distribution.</p></article>
  <article><h3>Strict Isolation</h3><p>Zero cross-tenant leakage.</p></article>
</section>`,
    css: `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; color: #0f172a; background: #f8fafc; }
.site-nav { display: flex; justify-content: space-between; align-items: center; padding: 12px 18px; background: #ffffff; border-bottom: 1px solid #e2e8f0; }
.logo { font-weight: 800; color: #2563eb; }
nav { display: flex; gap: 14px; font-size: 13px; }
nav a { color: #334155; text-decoration: none; font-weight: 600; }
.hero { padding: 22px 18px; background: #ffffff; border-bottom: 1px solid #e2e8f0; }
.pill { display: inline-block; font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: #dbeafe; color: #1d4ed8; }
h1 { margin: 10px 0 6px; font-size: 21px; line-height: 1.2; }
.hero p { margin: 0 0 12px; font-size: 13px; color: #475569; }
.cta-row { display: flex; gap: 8px; flex-wrap: wrap; }
input { flex: 1; min-width: 140px; padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; }
button { background: #2563eb; color: #fff; border: 0; padding: 8px 14px; border-radius: 6px; font-weight: 600; cursor: pointer; font-size: 13px; }
.status { margin-top: 8px !important; color: #15803d !important; font-weight: 600; }
.bento { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; padding: 14px 18px; }
article { background: #fff; border: 1px solid #e2e8f0; border-left: 3px solid #0d9488; border-radius: 8px; padding: 10px; }
article h3 { margin: 0 0 4px; font-size: 13px; }
article p { margin: 0; font-size: 12px; color: #475569; }`,
    js: `document.getElementById('waitlist')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = document.getElementById('email').value;
  document.getElementById('status').textContent = 'Invited cleanly: ' + val;
});`,
  },
  {
    id: "pricing",
    label: "Pricing & Cart UI",
    tagline: "Interactive billing switch + live subtotal DOM calculation",
    html: `<main class="wrap">
  <div class="top">
    <h2>Team Engineering Plans</h2>
    <button id="billing" type="button">Billing: Monthly</button>
  </div>
  <div class="plans">
    <article class="plan">
      <h3>Starter Studio</h3>
      <div class="price" data-mo="12">$12<span>/mo</span></div>
      <button class="pick" data-plan="Starter">Select Plan</button>
    </article>
    <article class="plan featured">
      <h3>Pro Academy</h3>
      <div class="price" data-mo="29">$29<span>/mo</span></div>
      <button class="pick" data-plan="Pro">Select Plan</button>
    </article>
  </div>
  <footer id="summary" class="summary">Click any plan or toggle billing cycle.</footer>
</main>`,
    css: `body { margin: 0; font-family: system-ui, sans-serif; background: #faf9f6; padding: 16px; color: #18181b; }
.top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
h2 { margin: 0; font-size: 16px; }
#billing { padding: 5px 10px; border: 1px solid #d4d4d8; border-radius: 999px; background: #fff; font-size: 12px; font-weight: 600; cursor: pointer; }
.plans { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
.plan { background: #fff; border: 1px solid #e4e4e7; border-radius: 10px; padding: 12px; display: grid; gap: 8px; }
.plan.featured { border-color: #ea580c; border-width: 2px; }
.plan h3 { margin: 0; font-size: 14px; }
.price { font-size: 22px; font-weight: 800; color: #2563eb; }
.price span { font-size: 12px; color: #71717a; font-weight: 500; }
.pick { padding: 7px; border: 0; border-radius: 6px; background: #0f172a; color: #fff; font-weight: 600; cursor: pointer; }
.featured .pick { background: #ea580c; }
.summary { margin-top: 12px; padding: 8px 12px; background: #ecfdf5; color: #065f46; border-radius: 6px; font-size: 12px; font-weight: 600; }`,
    js: `let annual = false;
document.getElementById('billing').addEventListener('click', (e) => {
  annual = !annual;
  e.target.textContent = annual ? 'Billing: Annual (-20%)' : 'Billing: Monthly';
  document.querySelectorAll('.price').forEach((el) => {
    const base = Number(el.dataset.mo);
    const val = annual ? Math.round(base * 0.8) : base;
    el.firstChild.textContent = '$' + val;
  });
});
document.querySelectorAll('.pick').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById('summary').textContent = 'Selected ' + btn.dataset.plan + (annual ? ' (Annual 20% off)' : ' (Monthly)');
  });
});`,
  },
  {
    id: "dashboard",
    label: "Live Telemetry App",
    tagline: "Filterable API cards with XSS-safe DOM creation",
    html: `<section class="dash">
  <header>
    <strong>Service Status</strong>
    <input id="q" placeholder="Filter services...">
  </header>
  <div id="grid" class="grid"></div>
</section>`,
    css: `body { margin: 0; font-family: system-ui, sans-serif; background: #0f172a; color: #f8fafc; padding: 16px; }
header { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
input { padding: 6px 10px; border-radius: 6px; border: 1px solid #334155; background: #1e293b; color: #fff; font-size: 12px; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
.svc { background: #1e293b; border: 1px solid #334155; border-radius: 8px; padding: 10px; font-size: 12px; }
.ok { color: #34d399; font-weight: 700; }`,
    js: `const data = [
  { name: 'Auth Gateway', latency: '18ms' },
  { name: 'Edge CDN', latency: '11ms' },
  { name: 'Firestore Cluster', latency: '24ms' },
  { name: 'Sandbox Worker', latency: '9ms' },
];
function render(filter = '') {
  const g = document.getElementById('grid');
  g.textContent = '';
  data.filter(d => d.name.toLowerCase().includes(filter.toLowerCase())).forEach(item => {
    const card = document.createElement('div');
    card.className = 'svc';
    const title = document.createElement('strong');
    title.textContent = item.name;
    const stat = document.createElement('div');
    stat.className = 'ok';
    stat.textContent = 'Healthy • ' + item.latency;
    card.append(title, stat);
    g.appendChild(card);
  });
}
document.getElementById('q').addEventListener('input', (e) => render(e.target.value));
render();`,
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
  const [siteIdx, setSiteIdx] = useState(0);
  const [codeTab, setCodeTab] = useState<"html" | "css" | "javascript">("html");
  const activeSite = LIVE_WEBSITES[siteIdx];

  const activeCode =
    codeTab === "html" ? activeSite.html : codeTab === "css" ? activeSite.css : activeSite.js;

  return (
    <div style={{ display: "grid", gap: "2rem", paddingBlock: "0.75rem 3rem" }}>
      {/* Interactive Editorial Hero + Live Mini Website Studio */}
      <section className="wc-card wc-hero-grid" style={{ padding: "clamp(1.25rem, 2.8vw, 2.25rem)", borderTop: "3px solid var(--accent-primary)" }}>
        <div style={{ display: "grid", gap: "1.1rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
            <span className="wc-badge wc-subj-html">HTML5 &amp; UI</span>
            <span className="wc-badge wc-subj-css">CSS3 Layout</span>
            <span className="wc-badge wc-subj-javascript">JavaScript</span>
            <span className="wc-badge wc-subj-fullstack">Node &amp; Databases</span>
            <span className="wc-badge wc-subj-security">Security &amp; DevOps</span>
          </div>

          <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.12 }}>
            Complete Full-Stack Web Engineering &amp; Design Studio
          </h1>

          <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-md)" }}>
            Go from first HTML tags to production Full-Stack architecture: write real multi-file Frontend code, animate Backend request/database pipelines across 42 interactive simulators, build 30 guided projects, and master 1,212 drills.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <Link to={user ? "/dashboard" : "/auth"} className="wc-btn wc-btn--primary" style={{ minHeight: "38px" }}>
              <Sparkles size={15} />
              {user ? "Open Dashboard" : "Create Free Account"}
              <ArrowRight size={15} />
            </Link>
            <Link to="/learn/m01-l01" className="wc-btn" style={{ minHeight: "38px" }}>
              <Play size={14} /> Lesson 1
            </Link>
            <Link to="/playground" className="wc-btn" style={{ minHeight: "38px", borderColor: "var(--border-strong)" }}>
              <Code2 size={14} /> Coding Studio
            </Link>
          </div>
        </div>

        {/* Interactive Rendered Live Website Card */}
        <div className="wc-card" style={{ display: "grid", gap: "0.65rem", background: "var(--bg-subtle)", padding: "0.85rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.4rem" }}>
            <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-muted)" }}>LIVE RENDERED MINI-WEBSITES</span>
            <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
              {LIVE_WEBSITES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`wc-btn wc-btn--sm ${i === siteIdx ? "wc-btn--primary" : ""}`}
                  onClick={() => setSiteIdx(i)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <iframe
            title={`Interactive demo: ${activeSite.label}`}
            sandbox="allow-scripts"
            srcDoc={buildSandboxedSrcDoc({
              runId: activeSite.id,
              html: activeSite.html,
              css: activeSite.css,
              js: activeSite.js,
            })}
            style={{
              width: "100%",
              height: "310px",
              border: "1px solid var(--border-strong)",
              borderRadius: "var(--radius-sm)",
              background: "#ffffff",
            }}
          />
          <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
            <span>Try typing or clicking inside the live preview above — {activeSite.tagline}</span>
            <Link to="/playground" style={{ fontWeight: 600 }}>Open in Studio &rarr;</Link>
          </div>
        </div>
      </section>

      {/* Live Website Source Inspector (Full Code Tabs + Syntax Highlighting) */}
      <section className="wc-card" style={{ display: "grid", gap: "0.85rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <div>
            <h2 style={{ fontSize: "var(--text-lg)" }}>Inspect Complete Live Website Source ({activeSite.label})</h2>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
              Switch tabs to read semantic HTML, responsive CSS, and XSS-safe JavaScript powering the live website above.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.35rem" }}>
            {(["html", "css", "javascript"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={`wc-btn wc-btn--sm ${codeTab === tab ? "wc-btn--primary" : ""}`}
                onClick={() => setCodeTab(tab)}
              >
                {tab === "html" ? "index.html" : tab === "css" ? "styles.css" : "app.js"}
              </button>
            ))}
          </div>
        </div>
        <CodeBlock
          code={activeCode}
          language={codeTab}
          title={`${activeSite.label} — ${codeTab === "html" ? "index.html" : codeTab === "css" ? "styles.css" : "app.js"}`}
        />
      </section>

      {/* Interactive End-to-End Backend & Full-Stack Request Pipeline */}
      <section className="wc-card" style={{ display: "grid", gap: "0.85rem", borderTop: "3px solid var(--track-fullstack)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <div>
            <span className="wc-badge wc-subj-fullstack">Interactive Backend &amp; Full-Stack Lab</span>
            <h2 style={{ fontSize: "var(--text-xl)", marginTop: "0.3rem" }}>Step Through a Complete Full-Stack API &amp; Database Trace</h2>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
              Click next hop below to animate Browser Form &rarr; Edge TLS Proxy &rarr; Express Middleware &rarr; PostgreSQL ACID Commit &rarr; UI Update, or simulate a 401 failure.
            </p>
          </div>
          <Link to="/labs?lab=lab-sql-transactions" className="wc-btn wc-btn--sm">Explore All 8 Backend Simulators &rarr;</Link>
        </div>
        <FsdRequestTraceLab />
      </section>

      {/* 4-Column Symmetric Capabilities Grid */}
      <section style={{ display: "grid", gap: "1rem" }}>
        <h2 style={{ fontSize: "var(--text-xl)" }}>Complete Web Design + Full-Stack Platform</h2>
        <div className="wc-caps-grid">
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderTop: "3px solid var(--track-html)" }}>
            <Code2 size={20} style={{ color: "var(--track-html)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Guided Multi-File Studio</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              CodeMirror 6 HTML, CSS, and JS workspaces inside an isolated null-origin iframe sandbox with loop protection and DOM/CSS evaluators.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderTop: "3px solid var(--track-css)" }}>
            <FlaskConical size={20} style={{ color: "var(--track-css)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>42 Animated Simulators</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Visualize Box Model, Flexbox/Grid, Event Loop, Express Middleware, Node Streams/Backpressure, SQL ACID Locks, JWTs, and Docker CI/CD.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderTop: "3px solid var(--track-exam)" }}>
            <GraduationCap size={20} style={{ color: "var(--track-exam)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>1,212 Drills &amp; Timed Exams</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Practice 20 exam formats, timed 30/50/70-mark mock assessments, viva prompts, and spaced-repetition flashcards.
            </p>
          </div>
          <div className="wc-card" style={{ display: "grid", gap: "0.5rem", borderTop: "3px solid var(--track-security)" }}>
            <ShieldCheck size={20} style={{ color: "var(--track-security)" }} />
            <h3 style={{ fontSize: "var(--text-md)" }}>Databases, Auth &amp; Security</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
              Deep PostgreSQL indexing, Redis caching, SSE/WebSockets, XSS/CSRF/CSP labs, plus isolated optional security exercises.
            </p>
          </div>
        </div>
      </section>

      {/* Balanced 5-Track Grid (1 featured + 2x2 grid = zero gaps!) */}
      <section style={{ display: "grid", gap: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
          <h2 style={{ fontSize: "var(--text-xl)" }}>Five Structured Pathways ({ALL_MODULES.length} Modules &bull; {ALL_LESSON_METAS.length} Lessons)</h2>
          <Link to="/roadmap" style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>Explore full curriculum &rarr;</Link>
        </div>
        <div className="wc-tracks-grid">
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
                borderLeft: `4px solid ${TRACK_COLORS[track.id] ?? "var(--accent-primary)"}`,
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
            <strong>175 Searchable Reference Cards &amp; 30 Guided Projects</strong>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Run inline reference previews or evaluate milestone-driven builds inside the coding studio.</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <Link to="/reference" className="wc-btn wc-btn--sm">Master Reference</Link>
          <Link to="/projects" className="wc-btn wc-btn--sm wc-btn--primary"><BookOpen size={14} /> 30 Projects</Link>
        </div>
      </section>
    </div>
  );
}
