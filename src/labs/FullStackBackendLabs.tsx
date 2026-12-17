import { useState } from "react";
import { RichText } from "../components/ui/RichText";

export function FsdRequestTraceLab() {
  const [step, setStep] = useState(0);
  const [failAuth, setFailAuth] = useState(false);

  const stages = [
    {
      node: "1. React Frontend UI",
      layer: "Browser",
      color: "var(--track-html)",
      detail: "User submits form. Frontend validates schema locally, enters loading state, and dispatches `POST /api/enrollments` with JSON body + credentials.",
      packet: "{ \"courseId\": \"FSD-201\", \"semester\": 4 }",
    },
    {
      node: "2. Reverse Proxy / Edge CDN",
      layer: "Network",
      color: "var(--track-fullstack)",
      detail: "TLS 1.3 terminates cleanly at the edge proxy. Injects `X-Request-Id`, enforces CORS origin header check, and forwards request over private VPC.",
      packet: "TLS OK | Origin: https://webcraft.app -> Internal :4000",
    },
    {
      node: "3. API Middleware Pipeline",
      layer: "Backend Auth",
      color: "var(--track-js)",
      detail: failAuth
        ? "Token missing or signature expired -> rejects IMMEDIATELY with HTTP 401 Unauthorized without touching the database."
        : "Rate-limit passes, cryptographic token verifies `uid`, Zod schema validates JSON fields strictly.",
      packet: failAuth ? "401 Unauthorized { error: 'Missing valid session' }" : "Auth verified: uid='stu_94a' | Schema VALID",
    },
    {
      node: "4. Database ACID Transaction",
      layer: "PostgreSQL / Store",
      color: "var(--track-css)",
      detail: failAuth
        ? "Skipped — blocked upstream by authentication guard."
        : "Executes parameterized INSERT with UNIQUE(uid, courseId) constraint + updates enrollment count atomically inside COMMIT.",
      packet: failAuth ? "No query executed" : "INSERT INTO enrollments (uid, course_id) VALUES ($1, $2) -> 1 row committed",
    },
    {
      node: "5. Response & UI Reconciliation",
      layer: "Full-Stack Loop",
      color: "var(--track-browser)",
      detail: failAuth
        ? "Frontend catches HTTP 401 cleanly, clears spinner, and displays actionable sign-in prompt."
        : "API returns HTTP 201 Created with new record ID; frontend updates state cache immutably and renders enrolled confirmation badge.",
      packet: failAuth ? "UI renders: Please sign in to continue" : "HTTP 201 Created -> Dashboard badge updated!",
    },
  ];

  const cur = stages[step];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className="btn-secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
          Prev Hop
        </button>
        <button type="button" className="btn-primary" onClick={() => setStep((s) => (s + 1) % stages.length)}>
          {step === stages.length - 1 ? "Restart Trace" : "Step Next Hop"}
        </button>
        <label className="lab-check">
          <input type="checkbox" checked={failAuth} onChange={(e) => { setFailAuth(e.target.checked); setStep(0); }} />
          Simulate Invalid Auth Token (401 Short-Circuit)
        </label>
      </div>

      <div className="pipeline-row">
        {stages.map((st, idx) => (
          <button
            key={st.node}
            type="button"
            onClick={() => setStep(idx)}
            className={`pipe-node ${idx === step ? "active" : idx < step ? "done" : ""}`}
            style={{ borderTop: `3px solid ${st.color}` }}
          >
            <div style={{ fontSize: "0.68rem", opacity: 0.75 }}>{st.layer}</div>
            <strong>{st.node}</strong>
          </button>
        ))}
      </div>

      <div className="card" style={{ borderLeft: `4px solid ${failAuth && step >= 2 ? "var(--status-danger)" : cur.color}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.4rem" }}>
          <strong>{cur.node}</strong>
          <span className="wc-badge">{cur.layer}</span>
        </div>
        <p style={{ marginTop: 6, fontSize: "var(--text-sm)" }}><RichText text={cur.detail} /></p>
        <div className="wf-box mono" style={{ marginTop: 8 }}>{cur.packet}</div>
      </div>
    </div>
  );
}

export function NodeStreamsLab() {
  const [bufferPct, setBufferPct] = useState(40);
  const [slowConsumer, setSlowConsumer] = useState(true);
  const highWaterMark = 75;
  const paused = bufferPct >= highWaterMark;

  function pushChunk() {
    setBufferPct((b) => Math.min(100, b + 20));
  }
  function drainChunk() {
    setBufferPct((b) => Math.max(0, b - (slowConsumer ? 10 : 30)));
  }

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className="btn-primary" onClick={pushChunk} disabled={paused}>
          Readable.push(64KB Chunk)
        </button>
        <button type="button" className="btn-secondary" onClick={drainChunk}>
          Writable Flush Tick
        </button>
        <button type="button" className="btn-chip" onClick={() => setBufferPct(20)}>Reset Stream</button>
        <label className="lab-check">
          <input type="checkbox" checked={slowConsumer} onChange={(e) => setSlowConsumer(e.target.checked)} />
          Slow Disk / Network Consumer
        </label>
      </div>

      <div className="card lab-stack">
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)" }}>
          <span>Writable Internal Buffer Fill: <strong>{bufferPct}%</strong></span>
          <span>highWaterMark Threshold: <strong>{highWaterMark}%</strong></span>
        </div>
        <div className="wc-progress-bar" style={{ height: 14 }}>
          <div
            className="wc-progress-bar__fill"
            style={{
              width: `${bufferPct}%`,
              background: paused ? "var(--status-danger)" : "var(--status-success)",
            }}
          />
        </div>
        <div className={paused ? "badge-warn" : "badge-ok"}>
          {paused
            ? "BACKPRESSURE ACTIVE: write() returned false -> Readable stream paused automatically until 'drain' fires, preventing OOM memory spike!"
            : "FLOWING SMOOTHLY: write() returned true -> Readable keeps piping chunks safely within memory bounds."}
        </div>
      </div>
    </div>
  );
}

export function ExpressMiddlewareLab() {
  const [hasJwt, setHasJwt] = useState(true);
  const [validBody, setValidBody] = useState(true);
  const [rateOk, setRateOk] = useState(true);

  const steps = [
    { name: "1. cors() & helmet()", ok: true, msg: "Sets Security Headers & Access-Control-Allow-Origin" },
    { name: "2. rateLimiter()", ok: rateOk, msg: rateOk ? "18 / 100 req/min allowed -> next()" : "429 Too Many Requests (Blocked!)" },
    { name: "3. express.json()", ok: true, msg: "Parses bounded JSON body (limit: '100kb')" },
    { name: "4. requireAuth()", ok: hasJwt, msg: hasJwt ? "Verified bearer token -> attaches req.user" : "401 Unauthorized (Short-circuited!)" },
    { name: "5. validatePayload()", ok: validBody, msg: validBody ? "Required typed fields valid -> next()" : "422 Unprocessable Entity (Blocked!)" },
    { name: "6. routeController()", ok: rateOk && hasJwt && validBody, msg: "Saves record & returns 201 Created" },
  ];

  let blocked = false;
  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <h4>Request Simulation Controls</h4>
        <label className="lab-check"><input type="checkbox" checked={rateOk} onChange={(e) => setRateOk(e.target.checked)} /> Under Rate Limit Quota</label>
        <label className="lab-check"><input type="checkbox" checked={hasJwt} onChange={(e) => setHasJwt(e.target.checked)} /> Valid Authorization Token</label>
        <label className="lab-check"><input type="checkbox" checked={validBody} onChange={(e) => setValidBody(e.target.checked)} /> Valid Request JSON Schema</label>
      </div>
      <div className="card lab-stack">
        <h4>Middleware Execution Chain</h4>
        {steps.map((s) => {
          const stoppedEarlier = blocked;
          if (!s.ok) blocked = true;
          const statusClass = stoppedEarlier ? "" : s.ok ? "badge-ok" : "badge-warn";
          return (
            <div key={s.name} className={stoppedEarlier ? "wf-box" : statusClass} style={{ opacity: stoppedEarlier ? 0.5 : 1 }}>
              <strong>{s.name}:</strong> {stoppedEarlier ? "Skipped (previous middleware sent response)" : s.msg}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function RestContractLab() {
  const [method, setMethod] = useState<"GET" | "POST" | "PUT" | "DELETE">("POST");
  const [auth, setAuth] = useState(true);
  const [payloadValid, setPayloadValid] = useState(true);
  const [exists, setExists] = useState(true);

  const response = !auth
    ? { code: 401, status: "Unauthorized", body: '{ "error": "Authentication required" }' }
    : method === "POST"
      ? payloadValid
        ? { code: 201, status: "Created", body: '{ "id": "task_108", "status": "saved" }' }
        : { code: 422, status: "Unprocessable Entity", body: '{ "error": "title must be non-empty string" }' }
      : method === "GET"
        ? exists
          ? { code: 200, status: "OK", body: '{ "id": "task_108", "title": "Build API" }' }
          : { code: 404, status: "Not Found", body: '{ "error": "Resource not found" }' }
        : method === "PUT"
          ? exists
            ? { code: 200, status: "OK (Idempotent Replace)", body: '{ "id": "task_108", "replaced": true }' }
            : { code: 404, status: "Not Found", body: '{ "error": "Target missing" }' }
          : exists
            ? { code: 204, status: "No Content (Deleted)", body: "(empty body)" }
            : { code: 404, status: "Not Found", body: '{ "error": "Already deleted or missing" }' };

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <div className="lab-toolbar">
          {(["GET", "POST", "PUT", "DELETE"] as const).map((m) => (
            <button key={m} type="button" className={`btn-chip ${method === m ? "active" : ""}`} onClick={() => setMethod(m)}>{m}</button>
          ))}
        </div>
        <label className="lab-check"><input type="checkbox" checked={auth} onChange={(e) => setAuth(e.target.checked)} /> Authenticated Request</label>
        <label className="lab-check"><input type="checkbox" checked={payloadValid} onChange={(e) => setPayloadValid(e.target.checked)} /> Valid JSON Body (POST/PUT)</label>
        <label className="lab-check"><input type="checkbox" checked={exists} onChange={(e) => setExists(e.target.checked)} /> Target Resource Exists in DB</label>
      </div>
      <div className="card lab-stack">
        <div className={response.code < 300 ? "badge-ok" : "badge-warn"}>
          HTTP/1.1 {response.code} {response.status}
        </div>
        <pre className="lab-code"><code>{response.body}</code></pre>
      </div>
    </div>
  );
}

export function SqlTransactionsLab() {
  const [useTransaction, setUseTransaction] = useState(true);
  const [step, setStep] = useState(0);

  const states = useTransaction
    ? [
        { title: "Initial Seat Count: 1 seat left", a: "Waiting", b: "Waiting", note: "Safe Mode: BEGIN TRANSACTION + SELECT ... FOR UPDATE row lock." },
        { title: "Worker A Acquires Row Lock", a: "LOCKED row (sees 1 seat) -> decrements to 0", b: "BLOCKED waiting on row lock", note: "PostgreSQL serializes conflicting writes cleanly." },
        { title: "Worker A COMMITs, Worker B Reads Fresh 0", a: "201 Booked (Seat #1)", b: "409 Conflict: 0 seats remaining -> ROLLBACK", note: "ACID Isolation prevents double-booking!" },
      ]
    : [
        { title: "Initial Seat Count: 1 seat left", a: "Waiting", b: "Waiting", note: "Unsafe Mode: Read-modify-write without transaction lock." },
        { title: "Concurrent Stale Read Race", a: "Reads count = 1", b: "Reads count = 1 at same microsecond!", note: "Both workers believe 1 seat is available!" },
        { title: "RACE CONDITION BUG: Double Sold!", a: "Writes count = 0 (201)", b: "Writes count = 0 (201)", note: "Lost update! Two students booked the exact same single seat!" },
      ];

  const cur = states[step];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <label className="lab-check">
          <input type="checkbox" checked={useTransaction} onChange={(e) => { setUseTransaction(e.target.checked); setStep(0); }} />
          Enforce ACID Transaction (<code className="wc-inline-code">BEGIN ... FOR UPDATE ... COMMIT</code>)
        </label>
        <button type="button" className="btn-primary" onClick={() => setStep((s) => (s + 1) % states.length)}>
          Step Concurrency ({step + 1}/{states.length})
        </button>
      </div>
      <div className={step === 2 && !useTransaction ? "badge-warn" : "badge-ok"}><RichText text={`${cur.title} — ${cur.note}`} /></div>
      <div className="lab-grid">
        <div className="kv-item"><span>Concurrent Request A</span><strong>{cur.a}</strong></div>
        <div className="kv-item"><span>Concurrent Request B</span><strong>{cur.b}</strong></div>
      </div>
    </div>
  );
}

export function NoSqlModelingLab() {
  const [workload, setWorkload] = useState<"catalog" | "ledger" | "notes">("catalog");
  const rec = workload === "catalog"
    ? { model: "Document DB (Embed small lessons array inside Module OR static JSON bundles)", pros: "Single-read retrieval, zero joins, ideal for 10:1 read-heavy course delivery.", caution: "Keep document size comfortably under 1MB limit." }
    : workload === "ledger"
      ? { model: "Relational SQL (Foreign Keys + ACID Multi-Row Transactions)", pros: "Strict referential integrity, complex SUM/JOIN aggregations, unique constraints.", caution: "Schema migrations needed when adding columns." }
      : { model: "Subcollection Sharding (`users/{uid}/notes/{noteId}`)", pros: "Per-user security rules isolation, unbounded document growth without inflating parent doc.", caution: "Requires composite indexes for multi-field filter + sort queries." };

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className={`btn-chip ${workload === "catalog" ? "active" : ""}`} onClick={() => setWorkload("catalog")}>Course Catalog</button>
        <button type="button" className={`btn-chip ${workload === "ledger" ? "active" : ""}`} onClick={() => setWorkload("ledger")}>Financial Ledger</button>
        <button type="button" className={`btn-chip ${workload === "notes" ? "active" : ""}`} onClick={() => setWorkload("notes")}>Student Cloud Notes</button>
      </div>
      <div className="kv-grid">
        <div className="kv-item"><span>Recommended Schema</span><strong><RichText text={rec.model} /></strong></div>
        <div className="kv-item"><span>Why It Excels</span><strong><RichText text={rec.pros} /></strong></div>
        <div className="kv-item"><span>Engineering Constraint</span><strong><RichText text={rec.caution} /></strong></div>
      </div>
    </div>
  );
}

export function AuthJwtSessionLab() {
  const [strategy, setStrategy] = useState<"cookie" | "jwt">("cookie");
  const [step, setStep] = useState(0);
  const steps = strategy === "cookie"
    ? [
        "1. Client sends credentials over HTTPS -> Server verifies slow salted Argon2id hash.",
        "2. Server stores random 256-bit session ID in DB/Redis & returns `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax`.",
        "3. XSS cannot read `HttpOnly` cookie! CSRF stopped by `SameSite=Lax` + anti-CSRF token.",
        "4. Instant logout: Server deletes `sid` -> session immediately revoked everywhere.",
      ]
    : [
        "1. Client sends credentials -> Auth service verifies password and issues signed short-lived ID/Access JWT (5-15m).",
        "2. Header.Payload.Signature signed with RS256/EdDSA; payload claims (`sub`, `exp`, `admin: true`) are readable Base64URL, NOT encrypted.",
        "3. Resource server validates signature, `alg`, `exp`, `iss`, and `aud` -> NEVER trusts client-edited body roles.",
        "4. Refresh token rotation invalidates stolen tokens deterministically.",
      ];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className={`btn-chip ${strategy === "cookie" ? "active" : ""}`} onClick={() => { setStrategy("cookie"); setStep(0); }}>Opaque HttpOnly Session</button>
        <button type="button" className={`btn-chip ${strategy === "jwt" ? "active" : ""}`} onClick={() => { setStrategy("jwt"); setStep(0); }}>Signed Short-Lived JWT</button>
        <button type="button" className="btn-primary" onClick={() => setStep((s) => (s + 1) % steps.length)}>Next Step ({step + 1}/4)</button>
      </div>
      <div className="card">
        <strong><RichText text={steps[step]} /></strong>
      </div>
    </div>
  );
}

export function DockerCicdLab() {
  const [failTests, setFailTests] = useState(false);
  const [stage, setStage] = useState(0);
  const stages = [
    { name: "1. Git Push to main", status: "OK", detail: "Triggers automated workflow on clean Ubuntu runner." },
    { name: "2. Lint, Typecheck & Unit Tests", status: failTests ? "FAILED" : "OK", detail: failTests ? "Pipeline halted! Broken commit NEVER reaches production container registry." : "tsc --noEmit, ESLint, and Vitest all pass cleanly." },
    { name: "3. Multi-Stage Docker Build", status: failTests ? "SKIPPED" : "OK", detail: "Stage 1 builds bundle; Stage 2 copies artifacts to non-root `node:22-alpine` runtime (`USER node`)." },
    { name: "4. Blue-Green Rollout & /healthz", status: failTests ? "SKIPPED" : "OK", detail: "Waits for HTTP 200 readiness check on new container before draining zero-downtime traffic." },
  ];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <label className="lab-check"><input type="checkbox" checked={failTests} onChange={(e) => { setFailTests(e.target.checked); setStage(1); }} /> Simulate Failing Test Suite</label>
        <button type="button" className="btn-primary" onClick={() => setStage((s) => (s + 1) % stages.length)}>Advance Stage</button>
      </div>
      <div className="pipeline-row">
        {stages.map((st, idx) => (
          <button key={st.name} type="button" className={`pipe-node ${idx === stage ? "active" : ""}`} onClick={() => setStage(idx)}>
            <div>{st.status}</div>
            <strong>{st.name}</strong>
          </button>
        ))}
      </div>
      <div className={stages[stage].status === "FAILED" ? "badge-warn" : "badge-ok"}>
        <RichText text={stages[stage].detail} />
      </div>
    </div>
  );
}
