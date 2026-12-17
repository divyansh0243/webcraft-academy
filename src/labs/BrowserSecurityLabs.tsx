import { useMemo, useState } from "react";

export function EventBubblingLab() {
  const [useCapture, setUseCapture] = useState(true);
  const [stopBubble, setStopBubble] = useState(false);
  const [trace, setTrace] = useState<string[]>([
    "Click the inner button to trace Capturing -> Target -> Bubbling.",
  ]);

  function simulateClick() {
    const out: string[] = [];
    if (useCapture) out.push("1. CAPTURING: <section> capture listener fired");
    out.push("2. TARGET: <button> target handler fired");
    if (stopBubble) {
      out.push("STOPPED: event.stopPropagation() halted parent bubble handler.");
    } else {
      out.push("3. BUBBLING: <div> and <section> bubble listeners fired");
    }
    setTrace(out);
  }

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-check"><input type="checkbox" checked={useCapture} onChange={(e) => setUseCapture(e.target.checked)} /> Attach capturing listener (<code>capture: true</code>) on outer section</label>
        <label className="lab-check"><input type="checkbox" checked={stopBubble} onChange={(e) => setStopBubble(e.target.checked)} /> Call <code>e.stopPropagation()</code> inside target button</label>
        <button type="button" className="btn-primary" onClick={simulateClick}>Click Inner &lt;button&gt;</button>
      </div>
      <div className="card lab-stack">
        <strong>Propagation Event Log</strong>
        {trace.map((line) => (
          <div key={line} className="wf-box"><code>{line}</code></div>
        ))}
      </div>
    </div>
  );
}

export function FetchLifecycleLab() {
  const [status, setStatus] = useState(404);
  const [aborted, setAborted] = useState(false);

  const branch = aborted
    ? "Caught AbortError inside catch (err.name === 'AbortError') — previous stale request cancelled!"
    : status >= 200 && status < 300
      ? `fetch() resolved AND response.ok === true (${status}). Proceed to await res.json().`
      : `CRITICAL GOTCHA: fetch() Promise RESOLVED even with HTTP ${status}! Must check if (!res.ok) throw new Error(...).`;

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        {[200, 201, 404, 500].map((code) => (
          <button key={code} type="button" className={`btn-chip ${status === code && !aborted ? "active" : ""}`} onClick={() => { setAborted(false); setStatus(code); }}>HTTP {code}</button>
        ))}
        <label className="lab-check"><input type="checkbox" checked={aborted} onChange={(e) => setAborted(e.target.checked)} /> Simulate <code>AbortController.abort()</code></label>
      </div>
      <div className={!aborted && status < 300 ? "badge-ok" : "badge-warn"}>{branch}</div>
    </div>
  );
}

export function BrowserStorageLab() {
  const [storeType, setStoreType] = useState<"local" | "session" | "cookie">("local");
  const details = storeType === "local"
    ? { life: "Persists across browser restarts (~5MB)", access: "Readable by any JS on same origin", use: "UI preferences, offline study draft backup (NEVER tokens/passwords!)" }
    : storeType === "session"
      ? { life: "Cleared when browser tab closes (~5MB)", access: "Isolated per tab & origin", use: "Multi-step wizard form draft within single tab" }
      : { life: "Expires or session (~4KB max)", access: "Sent automatically with HTTP requests; HttpOnly blocks JS reads", use: "Server-issued authenticated sessions (HttpOnly; Secure; SameSite=Lax)" };

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className={`btn-chip ${storeType === "local" ? "active" : ""}`} onClick={() => setStoreType("local")}>localStorage</button>
        <button type="button" className={`btn-chip ${storeType === "session" ? "active" : ""}`} onClick={() => setStoreType("session")}>sessionStorage</button>
        <button type="button" className={`btn-chip ${storeType === "cookie" ? "active" : ""}`} onClick={() => setStoreType("cookie")}>HttpOnly Cookie</button>
      </div>
      <div className="kv-grid">
        <div className="kv-item"><span>Lifetime & Quota</span><strong>{details.life}</strong></div>
        <div className="kv-item"><span>Script Accessibility</span><strong>{details.access}</strong></div>
        <div className="kv-item"><span>Recommended Use</span><strong>{details.use}</strong></div>
      </div>
    </div>
  );
}

export function DomMutationLab() {
  const [items, setItems] = useState(["HTML5 Structure", "CSS Box Model"]);
  const [draft, setDraft] = useState("DOM Event Delegation");

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>New Node Text</span><input value={draft} onChange={(e) => setDraft(e.target.value)} className="lab-input" /></label>
        <div className="lab-toolbar">
          <button type="button" className="btn-primary" onClick={() => { if (draft.trim()) setItems((prev) => [...prev, draft.trim()]); }}>appendChild() via textContent</button>
          <button type="button" className="btn-secondary" onClick={() => setItems((prev) => prev.slice(0, -1))}>remove() Last</button>
        </div>
      </div>
      <div className="card">
        <strong>Rendered Safe List ({items.length} `&lt;li&gt;` nodes)</strong>
        <ul style={{ marginTop: 8 }}>
          {items.map((it, idx) => (
            <li key={`${it}-${idx}`}>{it}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function XssContextsLab() {
  const [payload, setPayload] = useState('<img src="x" onerror="alert(1)">');
  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        {['<img src="x" onerror="alert(1)">', '<b>Bold Attempt</b>', 'javascript:alert(1)'].map((sample) => (
          <button key={sample} type="button" className="btn-chip" onClick={() => setPayload(sample)}><code>{sample}</code></button>
        ))}
      </div>
      <input value={payload} onChange={(e) => setPayload(e.target.value)} className="lab-input mono" />
      <div className="lab-grid">
        <div className="card">
          <strong>Safe Sink: `el.textContent = input`</strong>
          <p className="muted-note">Treats string strictly as inert text characters:</p>
          <div className="wf-box mono">{payload}</div>
        </div>
        <div className="card">
          <strong>Unsafe Sink Explanation: `el.innerHTML`</strong>
          <p className="muted-note">Invokes HTML parser: <code>&lt;img onerror=...&gt;</code> or <code>&lt;script&gt;</code> tags would be parsed into live executable DOM nodes inside the origin. Always use <code>textContent</code> or URL allowlists (<code>https:</code>/<code>http:</code>) instead.</p>
        </div>
      </div>
    </div>
  );
}

export function CspHeadersLab() {
  const [policy, setPolicy] = useState("default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none';");
  const findings = useMemo(() => {
    const warns: string[] = [];
    if (policy.includes("'unsafe-inline'")) warns.push("RISK: 'unsafe-inline' weakens script injection defense.");
    if (policy.includes("'unsafe-eval'")) warns.push("RISK: 'unsafe-eval' permits dynamic eval() code execution.");
    if (policy.includes(" *") || policy.includes(": *")) warns.push("RISK: Wildcard * allows arbitrary third-party script origins.");
    if (!policy.includes("object-src")) warns.push("ADVICE: Add object-src 'none' to block legacy plugins.");
    if (!policy.includes("frame-ancestors")) warns.push("ADVICE: Add frame-ancestors 'none' to prevent clickjacking.");
    return warns;
  }, [policy]);

  return (
    <div className="lab-stack">
      <label className="lab-field"><span>Inspect / Harden Content-Security-Policy Header</span>
        <textarea value={policy} onChange={(e) => setPolicy(e.target.value)} rows={2} className="lab-input mono" />
      </label>
      <div className="lab-toolbar">
        <button type="button" className="btn-chip" onClick={() => setPolicy("default-src *; script-src 'unsafe-inline' 'unsafe-eval';")}>Load Weak Policy</button>
        <button type="button" className="btn-chip" onClick={() => setPolicy("default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none';")}>Load Strict Policy</button>
      </div>
      {findings.length === 0 ? (
        <div className="badge-ok">Strong Policy: No unsafe-inline, unsafe-eval, or wildcard script gaps detected.</div>
      ) : (
        findings.map((f) => <div key={f} className="badge-warn">{f}</div>)
      )}
    </div>
  );
}
