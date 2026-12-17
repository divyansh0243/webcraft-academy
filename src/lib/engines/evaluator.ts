import type { GuidedStepAssertion } from "../../types/curriculum";

export interface SandboxResult {
  passed: boolean;
  details: string[];
  consoleLogs: { level: "log" | "warn" | "error"; text: string }[];
  runtimeError: string | null;
}

/**
 * Instruments while/for/do loops with a deterministic step budget so student infinite loops
 * cannot freeze the browser tab. Runs strictly inside a null-origin sandboxed iframe.
 */
export function instrumentStudentJs(code: string): string {
  const guardDecl = `let __wcTicks = 0; function __wcStep() { if (++__wcTicks > 60000) { throw new Error("Execution halted: potential infinite loop (>60,000 iterations)"); } }\n`;
  const guarded = code.replace(
    /\b(while\s*\([^)]*\)\s*\{|for\s*\([^)]*\)\s*\{|do\s*\{)/g,
    "$1 __wcStep();"
  );
  return guardDecl + guarded;
}

/**
 * Builds an isolated HTML document designed for `<iframe sandbox="allow-scripts">`
 * (NO `allow-same-origin`). Communicates via `window.parent.postMessage` ONLY with
 * structured serialized results.
 */
export function buildSandboxedSrcDoc(params: {
  runId: string;
  html: string;
  css: string;
  js: string;
  assertions?: GuidedStepAssertion[];
}): string {
  const { runId, html, css, js, assertions = [] } = params;
  const safeJs = instrumentStudentJs(js);
  const serializedAssertions = JSON.stringify(assertions).replace(/<\//g, "<\\/");
  const safeRunId = JSON.stringify(runId);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, sans-serif; margin: 16px; color: #141413; background: #ffffff; }
    ${css}
  </style>
</head>
<body>
  ${html}
  <script>
    (function () {
      const RUN_ID = ${safeRunId};
      const logs = [];
      let runtimeError = null;
      const emit = (type, payload) => {
        try {
          window.parent.postMessage({ source: "wc-sandbox", runId: RUN_ID, type, payload }, "*");
        } catch (_) {}
      };
      const formatArg = (a) => {
        if (typeof a === "string") return a;
        try { return JSON.stringify(a); } catch { return String(a); }
      };
      ["log", "warn", "error"].forEach((lvl) => {
        const orig = console[lvl].bind(console);
        console[lvl] = function (...args) {
          const text = args.map(formatArg).join(" ");
          logs.push({ level: lvl, text });
          emit("console", { level: lvl, text });
          orig(...args);
        };
      });
      window.addEventListener("error", function (ev) {
        runtimeError = ev.message || "Runtime error";
        emit("console", { level: "error", text: runtimeError });
      });

      try {
        ${safeJs}
      } catch (err) {
        runtimeError = err && err.message ? err.message : String(err);
        emit("console", { level: "error", text: runtimeError });
      }

      const assertions = ${serializedAssertions};
      const checkResults = assertions.map((rule) => {
        try {
          if (rule.kind === "dom-exists") {
            const el = rule.selector ? document.querySelector(rule.selector) : null;
            return { pass: Boolean(el), msg: rule.description };
          }
          if (rule.kind === "dom-text") {
            const el = rule.selector ? document.querySelector(rule.selector) : null;
            const txt = (el?.textContent ?? "").trim().toLowerCase();
            const exp = (rule.expected ?? "").trim().toLowerCase();
            return { pass: Boolean(el && txt.includes(exp)), msg: rule.description };
          }
          if (rule.kind === "dom-attr") {
            const el = rule.selector ? document.querySelector(rule.selector) : null;
            if (!el || !rule.attr) return { pass: false, msg: rule.description };
            const has = el.hasAttribute(rule.attr);
            if (!rule.expected) return { pass: has, msg: rule.description };
            return {
              pass: has && (el.getAttribute(rule.attr) ?? "").toLowerCase().includes(rule.expected.toLowerCase()),
              msg: rule.description
            };
          }
          if (rule.kind === "css-computed") {
            const el = rule.selector ? document.querySelector(rule.selector) : null;
            if (!el || !rule.cssProperty) return { pass: false, msg: rule.description };
            const computed = getComputedStyle(el).getPropertyValue(rule.cssProperty).trim().toLowerCase();
            const exp = (rule.expected ?? "").trim().toLowerCase();
            return { pass: computed.includes(exp), msg: rule.description + " (got: " + computed + ")" };
          }
          if (rule.kind === "js-eval" && rule.jsExpression) {
            const ok = Boolean(eval(rule.jsExpression));
            return { pass: ok, msg: rule.description };
          }
          return { pass: false, msg: rule.description };
        } catch (e) {
          return { pass: false, msg: rule.description + " (" + (e.message || e) + ")" };
        }
      });

      emit("result", {
        passed: !runtimeError && checkResults.every((r) => r.pass),
        details: checkResults,
        runtimeError
      });
    })();
  </script>
</body>
</html>`;
}

/**
 * Synchronous lightweight evaluator usable inside unit tests (via jsdom Document) as well as quick checks.
 */
export function evaluateAssertionsInDocument(
  doc: Document,
  assertions: GuidedStepAssertion[],
  jsCode?: string
): { passed: boolean; results: { pass: boolean; description: string }[] } {
  const results = assertions.map((rule) => {
    if (rule.kind === "dom-exists") {
      return {
        pass: Boolean(rule.selector && doc.querySelector(rule.selector)),
        description: rule.description,
      };
    }
    if (rule.kind === "dom-text") {
      const el = rule.selector ? doc.querySelector(rule.selector) : null;
      const txt = (el?.textContent ?? "").trim().toLowerCase();
      return {
        pass: Boolean(el && rule.expected && txt.includes(rule.expected.trim().toLowerCase())),
        description: rule.description,
      };
    }
    if (rule.kind === "dom-attr") {
      const el = rule.selector ? doc.querySelector(rule.selector) : null;
      if (!el || !rule.attr) return { pass: false, description: rule.description };
      const has = el.hasAttribute(rule.attr);
      if (!rule.expected) return { pass: has, description: rule.description };
      return {
        pass: has && (el.getAttribute(rule.attr) ?? "").toLowerCase().includes(rule.expected.toLowerCase()),
        description: rule.description,
      };
    }
    if (rule.kind === "css-computed") {
      const el = rule.selector ? doc.querySelector(rule.selector) : null;
      if (!el || !rule.cssProperty) return { pass: false, description: rule.description };
      const val = doc.defaultView?.getComputedStyle(el).getPropertyValue(rule.cssProperty).trim().toLowerCase() ?? "";
      return {
        pass: Boolean(rule.expected && val.includes(rule.expected.trim().toLowerCase())),
        description: rule.description,
      };
    }
    if (rule.kind === "js-eval" && jsCode && rule.jsExpression) {
      try {
        const fn = new Function(`${jsCode}; return Boolean(${rule.jsExpression});`);
        return { pass: Boolean(fn()), description: rule.description };
      } catch {
        return { pass: false, description: rule.description };
      }
    }
    return { pass: false, description: rule.description };
  });

  return {
    passed: results.every((r) => r.pass),
    results,
  };
}
