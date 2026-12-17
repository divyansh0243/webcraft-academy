import { useMemo, useState } from "react";

export function JsVariablesLab() {
  const [keyword, setKeyword] = useState<"var" | "let" | "const">("let");
  const behavior = useMemo(() => {
    if (keyword === "var") return { scope: "Function / Global (ignores if/for block braces!)", hoist: "Hoisted and initialized to undefined", reassign: "Allowed", tdz: "No TDZ — accidental pre-init reads return undefined silently" };
    if (keyword === "let") return { scope: "Block { ... } scoped", hoist: "Hoisted into Temporal Dead Zone (TDZ)", reassign: "Allowed", tdz: "ReferenceError if read before initializer line" };
    return { scope: "Block { ... } scoped", hoist: "Hoisted into Temporal Dead Zone (TDZ)", reassign: "Forbidden (TypeError on rebind; object properties still mutable unless frozen)", tdz: "ReferenceError if read before initializer line" };
  }, [keyword]);

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        {(["var", "let", "const"] as const).map((k) => (
          <button key={k} type="button" className={`btn-chip ${keyword === k ? "active" : ""}`} onClick={() => setKeyword(k)}><code>{k}</code></button>
        ))}
      </div>
      <div className="kv-grid">
        <div className="kv-item"><span>Scope Boundary</span><strong>{behavior.scope}</strong></div>
        <div className="kv-item"><span>Hoisting & TDZ</span><strong>{behavior.hoist} ({behavior.tdz})</strong></div>
        <div className="kv-item"><span>Reassignment</span><strong>{behavior.reassign}</strong></div>
      </div>
    </div>
  );
}

export function FunctionExecutionLab() {
  const [step, setStep] = useState(0);
  const frames = [
    { stack: ["main()"], env: "x = 4", log: "Calling square(x)" },
    { stack: ["main()", "square(n=4)"], env: "n = 4, result = 16", log: "Computing n * n" },
    { stack: ["main()"], env: "x = 4, ans = 16", log: "square popped; ans assigned 16" },
  ];
  const f = frames[step];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className="btn-primary" onClick={() => setStep((s) => (s + 1) % frames.length)}>Step Execution ({step + 1}/{frames.length})</button>
      </div>
      <div className="lab-grid">
        <div className="card">
          <strong>Call Stack (Top First)</strong>
          <div className="lab-stack" style={{ marginTop: 8 }}>
            {[...f.stack].reverse().map((frame) => (
              <div key={frame} className="wf-box wf-accent"><code>{frame}</code></div>
            ))}
          </div>
        </div>
        <div className="card">
          <strong>Lexical Environment</strong>
          <p className="mono" style={{ marginTop: 8 }}>{f.env}</p>
          <p className="muted-note">{f.log}</p>
        </div>
      </div>
    </div>
  );
}

export function JsArraysLab() {
  const [minScore, setMinScore] = useState(60);
  const raw = [45, 72, 88, 54, 95, 68];
  const filtered = raw.filter((n) => n >= minScore);
  const bonus = filtered.map((n) => Math.min(100, n + 5));
  const avg = bonus.length ? (bonus.reduce((a, b) => a + b, 0) / bonus.length).toFixed(1) : "0";

  return (
    <div className="lab-stack">
      <label className="card lab-field"><span>filter(s =&gt; s &gt;= {minScore})</span>
        <input type="range" min={30} max={90} value={minScore} onChange={(e) => setMinScore(Number(e.target.value))} />
      </label>
      <div className="kv-grid">
        <div className="kv-item"><span>Original Array</span><code>[{raw.join(", ")}]</code></div>
        <div className="kv-item"><span>1. .filter()</span><code>[{filtered.join(", ")}]</code></div>
        <div className="kv-item"><span>2. .map(+5 grace)</span><code>[{bonus.join(", ")}]</code></div>
        <div className="kv-item"><span>3. .reduce() Mean</span><strong>{avg}</strong></div>
      </div>
    </div>
  );
}

export function ObjectReferencesLab() {
  const [copyMode, setCopyMode] = useState<"alias" | "shallow" | "deep">("alias");
  const baseName = "Aarav";
  const editedName = "Zoya";

  const originalShowsEdited = copyMode === "alias";
  const nestedOriginalChanged = copyMode === "alias" || copyMode === "shallow";

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className={`btn-chip ${copyMode === "alias" ? "active" : ""}`} onClick={() => setCopyMode("alias")}>const b = a (Reference Alias)</button>
        <button type="button" className={`btn-chip ${copyMode === "shallow" ? "active" : ""}`} onClick={() => setCopyMode("shallow")}>const b = &#123; ...a &#125; (Shallow Spread)</button>
        <button type="button" className={`btn-chip ${copyMode === "deep" ? "active" : ""}`} onClick={() => setCopyMode("deep")}>structuredClone(a) (Deep Clone)</button>
      </div>
      <div className="kv-grid">
        <div className="kv-item"><span>a.name after `b.name = '{editedName}'`</span><code>{originalShowsEdited ? `${editedName} (mutated!)` : `${baseName} (isolated)`}</code></div>
        <div className="kv-item"><span>a.meta.track after `b.meta.track = 'B'`</span><code>{nestedOriginalChanged ? "'B' (shared nested reference!)" : "'A' (fully cloned)"}</code></div>
      </div>
    </div>
  );
}

export function ClosuresLab() {
  const [counts, setCounts] = useState([1, 5]);
  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <strong>Counter Instance A (Private `let n`)</strong>
        <div className="kv-item"><span>Captured state</span><strong>{counts[0]}</strong></div>
        <button type="button" className="btn-primary" onClick={() => setCounts(([a, b]) => [a + 1, b])}>counterA()</button>
      </div>
      <div className="card lab-stack">
        <strong>Counter Instance B (Separate `[[Environment]]`)</strong>
        <div className="kv-item"><span>Captured state</span><strong>{counts[1]}</strong></div>
        <button type="button" className="btn-primary" onClick={() => setCounts(([a, b]) => [a, b + 1])}>counterB()</button>
      </div>
    </div>
  );
}

export function EventLoopLab() {
  const [step, setStep] = useState(0);
  const ticks = [
    { stack: ["console.log('1')"], micro: [], macro: ["timerFn ('2')"], output: ["1"] },
    { stack: ["Promise.resolve().then(...)"], micro: ["microFn ('3')"], macro: ["timerFn ('2')"], output: ["1"] },
    { stack: ["console.log('4')"], micro: ["microFn ('3')"], macro: ["timerFn ('2')"], output: ["1", "4"] },
    { stack: ["microFn() [Microtask Drain]"], micro: [], macro: ["timerFn ('2')"], output: ["1", "4", "3"] },
    { stack: ["timerFn() [Next Macrotask Turn]"], micro: [], macro: [], output: ["1", "4", "3", "2"] },
  ];
  const cur = ticks[step];

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <button type="button" className="btn-secondary" onClick={() => setStep(0)}>Reset</button>
        <button type="button" className="btn-primary" onClick={() => setStep((s) => (s + 1) % ticks.length)}>Advance Tick ({step + 1}/{ticks.length})</button>
      </div>
      <div className="kv-grid">
        <div className="kv-item"><span>Call Stack</span><code>{cur.stack.join(" -> ") || "(idle)"}</code></div>
        <div className="kv-item"><span>Microtask Queue (Priority)</span><code>{cur.micro.join(", ") || "(empty)"}</code></div>
        <div className="kv-item"><span>Macrotask Queue (Timers)</span><code>{cur.macro.join(", ") || "(empty)"}</code></div>
        <div className="kv-item"><span>Console Output</span><strong>[{cur.output.join(", ")}]</strong></div>
      </div>
    </div>
  );
}

export function PromisesLab() {
  const [mode, setMode] = useState<"all" | "allSettled" | "race">("all");
  const [failSecond, setFailSecond] = useState(true);

  const summary = mode === "all"
    ? (failSecond ? "Rejects immediately on Request #2 failure (short-circuits)." : "Resolves array [Data1, Data2] once both succeed.")
    : mode === "allSettled"
      ? (failSecond ? "Always resolves: [{status:'fulfilled', value:Data1}, {status:'rejected', reason:'Error'}]." : "Resolves both objects with status: 'fulfilled'.")
      : "Settles with whichever Promise settles FIRST (fulfilled OR rejected).";

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        {(["all", "allSettled", "race"] as const).map((m) => (
          <button key={m} type="button" className={`btn-chip ${mode === m ? "active" : ""}`} onClick={() => setMode(m)}><code>Promise.{m}()</code></button>
        ))}
        <label className="lab-check"><input type="checkbox" checked={failSecond} onChange={(e) => setFailSecond(e.target.checked)} /> Simulate Promise #2 Rejecting</label>
      </div>
      <div className={mode === "all" && failSecond ? "badge-warn" : "badge-ok"}>{summary}</div>
    </div>
  );
}
