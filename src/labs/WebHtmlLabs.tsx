import { useMemo, useState } from "react";
import { RichText } from "../components/ui/RichText";
import { CodeBlock } from "../components/ui/CodeBlock";

export function HtmlStructureLab() {
  const [hasHeader, setHasHeader] = useState(true);
  const [hasNav, setHasNav] = useState(true);
  const [hasAside, setHasAside] = useState(true);
  const [hasFooter, setHasFooter] = useState(true);

  const generated = [
    "<!doctype html>",
    '<html lang="en">',
    '  <head><meta charset="utf-8"><title>Semantic Page</title></head>',
    "  <body>",
    hasHeader ? "    <header><h1>Site Title</h1></header>" : null,
    hasNav ? '    <nav aria-label="Primary"><a href="#main">Home</a></nav>' : null,
    "    <main id=\"main\">\n      <article><h2>Primary Article</h2><p>Core document flow.</p></article>\n    </main>",
    hasAside ? "    <aside><h3>Related Notes</h3></aside>" : null,
    hasFooter ? "    <footer><small>Academic Footer</small></footer>" : null,
    "  </body>",
    "</html>",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="lab-grid">
      <div className="lab-controls card">
        <h4>Toggle Semantic Landmarks</h4>
        <label className="lab-check"><input type="checkbox" checked={hasHeader} onChange={(e) => setHasHeader(e.target.checked)} /> Include <code>&lt;header&gt;</code> banner</label>
        <label className="lab-check"><input type="checkbox" checked={hasNav} onChange={(e) => setHasNav(e.target.checked)} /> Include <code>&lt;nav&gt;</code> links</label>
        <label className="lab-check"><input type="checkbox" checked={hasAside} onChange={(e) => setHasAside(e.target.checked)} /> Include <code>&lt;aside&gt;</code> sidebar</label>
        <label className="lab-check"><input type="checkbox" checked={hasFooter} onChange={(e) => setHasFooter(e.target.checked)} /> Include <code>&lt;footer&gt;</code></label>
        <p className="muted-note">
          <RichText text="Screen readers expose landmarks (`banner`, `navigation`, `main`, `complementary`, `contentinfo`) so keyboard users jump straight to content." />
        </p>
      </div>
      <div className="lab-stage card">
        <div className="wireframe-shell">
          {hasHeader && <div className="wf-box wf-accent">&lt;header&gt; banner</div>}
          {hasNav && <div className="wf-box">&lt;nav&gt; navigation landmark</div>}
          <div className="wf-mid">
            <div className="wf-box wf-main">&lt;main&gt; &gt; &lt;article&gt;</div>
            {hasAside && <div className="wf-box wf-aside">&lt;aside&gt;</div>}
          </div>
          {hasFooter && <div className="wf-box">&lt;footer&gt; contentinfo</div>}
        </div>
        <CodeBlock code={generated} language="html" title="Generated Landmarks HTML" />
      </div>
    </div>
  );
}

export function RequestFlowLab() {
  const [step, setStep] = useState(0);
  const steps = [
    { name: "1. Browser Cache & URL Parse", detail: "Parses scheme (`https`), host, port (`443`), path, and query. Strips `#fragment` locally." },
    { name: "2. DNS Resolution", detail: "Resolves domain name via Resolver -> Root -> TLD -> Authoritative NS to IPv4/IPv6 address." },
    { name: "3. TCP 3-Way + TLS 1.3 Handshake", detail: "SYN -> SYN-ACK -> ACK followed by TLS certificate verification and ephemeral session key derivation." },
    { name: "4. HTTP Request Sent", detail: "`GET /lessons/m01 HTTP/2` with `Host`, `Accept`, and origin cookies sent over encrypted tunnel." },
    { name: "5. Server Processing & HTTP Response", detail: "Server routes request, enforces auth, and returns status `200 OK` with `Content-Type` + HTML bytes." },
    { name: "6. Browser Critical Rendering Path", detail: "Parses HTML into DOM, CSS into CSSOM, builds Render Tree -> Layout -> Paint -> Composite." },
  ];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className="btn-secondary" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Previous Step</button>
        <button type="button" className="btn-primary" onClick={() => setStep((s) => (s + 1) % steps.length)}>
          {step === steps.length - 1 ? "Restart Request" : "Next Pipeline Stage"}
        </button>
      </div>
      <div className="pipeline-row">
        {steps.map((s, idx) => (
          <button key={s.name} type="button" className={`pipe-node ${idx === step ? "active" : idx < step ? "done" : ""}`} onClick={() => setStep(idx)}>
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className="card">
        <strong>{steps[step].name}</strong>
        <p style={{ marginTop: 6 }}><RichText text={steps[step].detail} /></p>
      </div>
    </div>
  );
}

export function UrlAnatomyLab() {
  const [rawUrl, setRawUrl] = useState("https://academy.webcraft.edu:8443/tracks/track-a/lesson?id=m01-l03&mode=exam#mastery");

  const parsed = useMemo(() => {
    try {
      const u = new URL(rawUrl);
      return {
        valid: true,
        protocol: u.protocol,
        hostname: u.hostname,
        port: u.port || "(default for scheme)",
        pathname: u.pathname,
        search: u.search || "(none)",
        hash: u.hash || "(none — client-side only)",
        params: Array.from(u.searchParams.entries()),
      };
    } catch {
      return { valid: false } as const;
    }
  }, [rawUrl]);

  return (
    <div className="lab-stack">
      <label className="lab-field">
        <span>Edit Live URL to Dissect Components</span>
        <input type="text" value={rawUrl} onChange={(e) => setRawUrl(e.target.value)} className="lab-input mono" />
      </label>
      {parsed.valid ? (
        <div className="kv-grid">
          <div className="kv-item"><span>Scheme / Protocol</span><code>{parsed.protocol}</code></div>
          <div className="kv-item"><span>Hostname</span><code>{parsed.hostname}</code></div>
          <div className="kv-item"><span>Port</span><code>{parsed.port}</code></div>
          <div className="kv-item"><span>Pathname</span><code>{parsed.pathname}</code></div>
          <div className="kv-item"><span>Query String</span><code>{parsed.search}</code></div>
          <div className="kv-item"><span>Hash Fragment</span><code>{parsed.hash}</code></div>
        </div>
      ) : (
        <div className="badge-warn">Invalid URL syntax — ensure scheme (`https://` or `http://`) and host are present.</div>
      )}
      {parsed.valid && parsed.params.length > 0 && (
        <div className="card">
          <strong>Parsed `URLSearchParams` Entries</strong>
          <ul style={{ marginTop: 8 }}>
            {parsed.params.map(([k, v]) => (
              <li key={k}><code>{k}</code> = <code>{v}</code></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function FormBuilderLab() {
  const [inputType, setInputType] = useState<"email" | "number" | "date" | "password" | "text">("email");
  const [required, setRequired] = useState(true);
  const [minLen, setMinLen] = useState(4);
  const [sampleVal, setSampleVal] = useState("student@uni.edu");

  const validityHint = useMemo(() => {
    if (required && !sampleVal.trim()) return "Failed: valueMissing (required field empty)";
    if (inputType === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sampleVal)) return "Failed: typeMismatch (not valid email syntax)";
    if (sampleVal.length < minLen) return `Failed: tooShort (minimum ${minLen} characters)`;
    return "Passed HTML5 Constraint Validation (input.checkValidity() === true)";
  }, [inputType, required, minLen, sampleVal]);

  const code = `<label for="field">Academic Input</label>\n<input id="field" type="${inputType}"${required ? " required" : ""} minlength="${minLen}">`;

  return (
    <div className="lab-grid">
      <div className="lab-controls card">
        <label className="lab-field"><span>Input Type</span>
          <select value={inputType} onChange={(e) => setInputType(e.target.value as typeof inputType)} className="lab-input">
            <option value="email">email</option>
            <option value="text">text</option>
            <option value="password">password</option>
            <option value="number">number</option>
            <option value="date">date</option>
          </select>
        </label>
        <label className="lab-field"><span>minlength ({minLen})</span>
          <input type="range" min={0} max={12} value={minLen} onChange={(e) => setMinLen(Number(e.target.value))} />
        </label>
        <label className="lab-check"><input type="checkbox" checked={required} onChange={(e) => setRequired(e.target.checked)} /> required attribute</label>
      </div>
      <div className="lab-stage card">
        <label className="lab-field"><span>Test Live Input Value</span>
          <input type="text" value={sampleVal} onChange={(e) => setSampleVal(e.target.value)} className="lab-input" />
        </label>
        <div className={validityHint.startsWith("Passed") ? "badge-ok" : "badge-warn"}>{validityHint}</div>
        <pre className="lab-code"><code>{code}</code></pre>
      </div>
    </div>
  );
}

export function TableMergerLab() {
  const [colspan, setColspan] = useState(2);
  const [rowspan, setRowspan] = useState(2);
  return (
    <div className="lab-grid">
      <div className="lab-controls card">
        <label className="lab-field"><span>Header colspan ({colspan})</span>
          <input type="range" min={1} max={3} value={colspan} onChange={(e) => setColspan(Number(e.target.value))} />
        </label>
        <label className="lab-field"><span>Side cell rowspan ({rowspan})</span>
          <input type="range" min={1} max={2} value={rowspan} onChange={(e) => setRowspan(Number(e.target.value))} />
        </label>
        <p className="muted-note">Notice how <code>rowspan</code> occupies cells across rows beneath it so subsequent <code>&lt;tr&gt;</code> elements need fewer <code>&lt;td&gt;</code> nodes.</p>
      </div>
      <div className="lab-stage card">
        <table className="demo-table">
          <caption>Lab Schedule Matrix</caption>
          <thead>
            <tr><th scope="col">Slot</th><th scope="colgroup" colSpan={colspan}>Combined Track Header (colspan={colspan})</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row" rowSpan={rowspan}>Morning (rowspan={rowspan})</th><td>HTML5 Core</td>{colspan >= 2 && <td>CSS Grid</td>}{colspan >= 3 && <td>JS DOM</td>}</tr>
            {rowspan === 1 && <tr><th scope="row">Afternoon</th><td>CSS Box Model</td>{colspan >= 2 && <td>Flexbox</td>}{colspan >= 3 && <td>Async</td>}</tr>}
            {rowspan === 2 && <tr><td>CSS Box Model</td>{colspan >= 2 && <td>Flexbox</td>}{colspan >= 3 && <td>Async</td>}</tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function DomTreeLab() {
  const [selectedNode, setSelectedNode] = useState("article");
  const nodes: Record<string, { type: string; parent: string; children: string[]; role: string }> = {
    document: { type: "Document Root", parent: "null", children: ["html"], role: "DOM entry node" },
    html: { type: "Element <html>", parent: "document", children: ["head", "body"], role: "Root element" },
    body: { type: "Element <body>", parent: "html", children: ["header", "main"], role: "Visible document flow" },
    main: { type: "Element <main>", parent: "body", children: ["article"], role: "ARIA main landmark" },
    article: { type: "Element <article>", parent: "main", children: ["h1", "p"], role: "Self-contained card/post" },
    p: { type: "Element <p>", parent: "article", children: ["#text ('Hello DOM')"], role: "Paragraph containing Text node" },
  };
  const info = nodes[selectedNode] ?? nodes.article;

  return (
    <div className="lab-grid">
      <div className="lab-controls card">
        <h4>Click Node to Inspect Links</h4>
        <div className="tree-list">
          {Object.keys(nodes).map((k) => (
            <button key={k} type="button" className={`tree-btn ${selectedNode === k ? "active" : ""}`} onClick={() => setSelectedNode(k)}>
              <code>&lt;{k}&gt;</code>
            </button>
          ))}
        </div>
      </div>
      <div className="lab-stage card">
        <div className="kv-grid">
          <div className="kv-item"><span>Node</span><code>{info.type}</code></div>
          <div className="kv-item"><span>parentNode</span><code>{info.parent}</code></div>
          <div className="kv-item"><span>children</span><code>{info.children.join(", ")}</code></div>
          <div className="kv-item"><span>Semantic Role</span><code>{info.role}</code></div>
        </div>
      </div>
    </div>
  );
}
