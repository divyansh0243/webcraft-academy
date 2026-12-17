import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m22-l01",
    "moduleId": "m22",
    "order": 1,
    "title": "Fetch API Lifecycle & Checking `response.ok`",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "fetch"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Unlike older libraries, `fetch()` does NOT reject on HTTP 404 or 500 server responses—you MUST verify `response.ok` explicitly!",
    "definition": "`fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`.",
    "whyItExists": "Calling `res.json()` directly on a 500 HTML error page crashes with an unhelpful JSON SyntaxError.",
    "syntax": {
      "code": "async function safeFetchMock() {\n  const blob = new Blob([JSON.stringify({ ok: true, courses: 24 })], { type: 'application/json' });\n  const res = new Response(blob, { status: 200 });\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\nsafeFetchMock().then(d => console.log(d));",
      "language": "javascript",
      "highlights": [
        "Fetch API Lifecycle & Checking `response.ok`"
      ]
    },
    "lineByLine": [
      {
        "line": "async function safeFetchMock() {",
        "explanation": "Executes or declares `async function safeFetchMock() {` as part of `Fetch API Lifecycle & Checking `response.ok``."
      },
      {
        "line": "const blob = new Blob([JSON.stringify({ ok: true, courses: 24 })], { type: 'application/json' });",
        "explanation": "Executes or declares `const blob = new Blob([JSON.stringify({ ok: true, co` as part of `Fetch API Lifecycle & Checking `response.ok``."
      },
      {
        "line": "const res = new Response(blob, { status: 200 });",
        "explanation": "Executes or declares `const res = new Response(blob, { status: 200 });` as part of `Fetch API Lifecycle & Checking `response.ok``."
      },
      {
        "line": "if (!res.ok) throw new Error(`HTTP ${res.status}`);",
        "explanation": "Executes or declares `if (!res.ok) throw new Error(`HTTP ${res.status}`);` as part of `Fetch API Lifecycle & Checking `response.ok``."
      },
      {
        "line": "return res.json();",
        "explanation": "Executes or declares `return res.json();` as part of `Fetch API Lifecycle & Checking `response.ok``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Fetch API Lifecycle & Checking `response.ok``."
      }
    ],
    "whenAndWhere": [
      "Use Fetch API Lifecycle & Checking `response.ok` when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Fetch API Lifecycle & Checking `response.ok` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Fetch API Lifecycle & Checking `response.ok`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "new Response(JSON.stringify({ok:true}),{status:200}).json().then(d=>{document.getElementById('out').textContent='Parsed JSON ok='+d.ok;});",
      "description": "Modify the code tabs to observe how `Fetch API Lifecycle & Checking `response.ok`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Fetch API Lifecycle & Checking `response.ok`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Fetch API Lifecycle & Checking `response.ok`",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "const data = await fetch('/api/user').then(r => r.json());",
        "whyItFails": "Treats HTTP 401/404/500 responses as success.",
        "correctedCode": "Check `if (!r.ok) throw new Error('HTTP ' + r.status)` first."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Fetch API Lifecycle & Checking `response.ok` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Fetch API Lifecycle & Checking `response.ok` inside the starter workspace.",
          "hints": [
            "Recall the core role of Fetch API Lifecycle & Checking `response.ok`: `fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`.",
            "Check the syntax key tokens: Fetch API Lifecycle & Checking `response.ok`.",
            "Begin with: async function safeFetchMock() {",
            "Full working snippet:\nasync function safeFetchMock() {\n  const blob = new Blob([JSON.stringify({ ok: true, courses: 24 })], { type: 'application/json' });\n  const res = new Response(blob, { status: 200 });\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\nsafeFetchMock().then(d => console.log(d));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Fetch API Lifecycle & Checking `response.ok`."
          },
          "solutionSnippet": "async function safeFetchMock() {\n  const blob = new Blob([JSON.stringify({ ok: true, courses: 24 })], { type: 'application/json' });\n  const res = new Response(blob, { status: 200 });\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}\nsafeFetchMock().then(d => console.log(d));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Fetch API Lifecycle & Checking `response.ok` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Fetch API Lifecycle & Checking `response.ok`."
          },
          "solutionSnippet": "new Response(JSON.stringify({ok:true}),{status:200}).json().then(d=>{document.getElementById('out').textContent='Parsed JSON ok='+d.ok;});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Fetch API Lifecycle & Checking `response.ok`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Fetch API Lifecycle & Checking `response.ok`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Fetch API Lifecycle & Checking `response.ok`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Fetch API Lifecycle & Checking `response.ok`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "new Response(JSON.stringify({ok:true}),{status:200}).json().then(d=>{document.getElementById('out').textContent='Parsed JSON ok='+d.ok;});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Fetch API Lifecycle & Checking `response.ok` and state its primary syntax or role.",
          "modelAnswer": "`fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`."
        },
        {
          "marks": 5,
          "question": "Explain why Fetch API Lifecycle & Checking `response.ok` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Calling `res.json()` directly on a 500 HTML error page crashes with an unhelpful JSON SyntaxError. Example: `async function safeFetchMock() {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Fetch API Lifecycle & Checking `response.ok`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Fetch API Lifecycle & Checking `response.ok` in one sentence?",
          "answer": "`fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`."
        },
        {
          "question": "What common bug happens with Fetch API Lifecycle & Checking `response.ok` and how do you fix it?",
          "answer": "Treats HTTP 401/404/500 responses as success."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`.",
        "Why: Calling `res.json()` directly on a 500 HTML error page crashes with an unhelpful JSON SyntaxError.",
        "Watch out: Treats HTTP 401/404/500 responses as success."
      ],
      "keySyntax": [
        "async function safeFetchMock() {",
        "const blob = new Blob([JSON.stringify({ ok: true, courses: 24 })], { type: 'application/json' });",
        "const res = new Response(blob, { status: 200 });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Fetch API Lifecycle & Checking `response.ok`.",
          "answer": "`fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`."
        },
        {
          "prompt": "Fix this mistake: `const data = await fetch('/api/user').then(r => r.json());`",
          "answer": "Check `if (!r.ok) throw new Error('HTTP ' + r.status)` first."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Fetch API Lifecycle & Checking `response.ok``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/ab",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `fetch(url, options)` returns a Promise resolving to a `Response` stream; it rejects only on network errors/CORS/aborts, requiring `if (!res.ok)` checks and schema validation before reading `await res.json()`. (Calling `res.json()` directly on a 500 HTML error page crashes with an unhelpful JSON SyntaxError.)"
    },
    "labId": "lab-fetch-lifecycle"
  },
  {
    "id": "m22-l02",
    "moduleId": "m22",
    "order": 2,
    "title": "`AbortController`, Timeouts & Race-Condition Cleanup",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l01"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "`abortcontroller`,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "When a user types fast or switches pages mid-request, stale responses can arrive late—cancel in-flight fetches cleanly with `AbortController`.",
    "definition": "Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs.",
    "whyItExists": "Crucial inside React `useEffect` cleanup functions.",
    "syntax": {
      "code": "const ctrl = new AbortController();\nsetTimeout(() => ctrl.abort(), 3000);\nconsole.log('Signal aborted state:', ctrl.signal.aborted);",
      "language": "javascript",
      "highlights": [
        "`AbortController`, Timeouts & Race-Condition Cleanup"
      ]
    },
    "lineByLine": [
      {
        "line": "const ctrl = new AbortController();",
        "explanation": "Executes or declares `const ctrl = new AbortController();` as part of ``AbortController`, Timeouts & Race-Condition Cleanup`."
      },
      {
        "line": "setTimeout(() => ctrl.abort(), 3000);",
        "explanation": "Executes or declares `setTimeout(() => ctrl.abort(), 3000);` as part of ``AbortController`, Timeouts & Race-Condition Cleanup`."
      },
      {
        "line": "console.log('Signal aborted state:', ctrl.signal.aborted);",
        "explanation": "Executes or declares `console.log('Signal aborted state:', ctrl.signal.abo` as part of ``AbortController`, Timeouts & Race-Condition Cleanup`."
      }
    ],
    "whenAndWhere": [
      "Use `AbortController`, Timeouts & Race-Condition Cleanup when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `AbortController`, Timeouts & Race-Condition Cleanup for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``AbortController`, Timeouts & Race-Condition Cleanup` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const c = new AbortController(); c.abort(); document.getElementById('out').textContent = 'Aborted: ' + c.signal.aborted;",
      "description": "Modify the code tabs to observe how ``AbortController`, Timeouts & Race-Condition Cleanup` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`AbortController`, Timeouts & Race-Condition Cleanup",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `AbortController`, Timeouts & Race-Condition Cleanup",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "/* Retrying non-idempotent POST payment requests blindly on timeout */",
        "whyItFails": "Can charge or duplicate records multiple times.",
        "correctedCode": "Bound retries with backoff + idempotency keys on safe reads/operations."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `AbortController`, Timeouts & Race-Condition Cleanup -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `AbortController`, Timeouts & Race-Condition Cleanup inside the starter workspace.",
          "hints": [
            "Recall the core role of `AbortController`, Timeouts & Race-Condition Cleanup: Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs.",
            "Check the syntax key tokens: `AbortController`, Timeouts & Race-Condition Cleanup.",
            "Begin with: const ctrl = new AbortController();",
            "Full working snippet:\nconst ctrl = new AbortController();\nsetTimeout(() => ctrl.abort(), 3000);\nconsole.log('Signal aborted state:', ctrl.signal.aborted);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `AbortController`, Timeouts & Race-Condition Cleanup."
          },
          "solutionSnippet": "const ctrl = new AbortController();\nsetTimeout(() => ctrl.abort(), 3000);\nconsole.log('Signal aborted state:', ctrl.signal.aborted);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `AbortController`, Timeouts & Race-Condition Cleanup and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `AbortController`, Timeouts & Race-Condition Cleanup."
          },
          "solutionSnippet": "const c = new AbortController(); c.abort(); document.getElementById('out').textContent = 'Aborted: ' + c.signal.aborted;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``AbortController`, Timeouts & Race-Condition Cleanup` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``AbortController`, Timeouts & Race-Condition Cleanup` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `AbortController`, Timeouts & Race-Condition Cleanup."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `AbortController`, Timeouts & Race-Condition Cleanup."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const c = new AbortController(); c.abort(); document.getElementById('out').textContent = 'Aborted: ' + c.signal.aborted;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `AbortController`, Timeouts & Race-Condition Cleanup and state its primary syntax or role.",
          "modelAnswer": "Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs."
        },
        {
          "marks": 5,
          "question": "Explain why `AbortController`, Timeouts & Race-Condition Cleanup exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Crucial inside React `useEffect` cleanup functions. Example: `const ctrl = new AbortController();`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``AbortController`, Timeouts & Race-Condition Cleanup` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `AbortController`, Timeouts & Race-Condition Cleanup in one sentence?",
          "answer": "Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs."
        },
        {
          "question": "What common bug happens with `AbortController`, Timeouts & Race-Condition Cleanup and how do you fix it?",
          "answer": "Can charge or duplicate records multiple times."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs.",
        "Why: Crucial inside React `useEffect` cleanup functions.",
        "Watch out: Can charge or duplicate records multiple times."
      ],
      "keySyntax": [
        "const ctrl = new AbortController();",
        "setTimeout(() => ctrl.abort(), 3000);",
        "console.log('Signal aborted state:', ctrl.signal.aborted);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `AbortController`, Timeouts & Race-Condition Cleanup.",
          "answer": "Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs."
        },
        {
          "prompt": "Fix this mistake: `/* Retrying non-idempotent POST payment requests blindly on timeout */`",
          "answer": "Bound retries with backoff + idempotency keys on safe reads/operations."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``AbortController`, Timeouts & Race-Condition Cleanup`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoidi",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Passing `controller.signal` into `fetch(url, { signal })` cancels ongoing requests via `controller.abort()`, avoiding stale state overwrites and timeout hangs. (Crucial inside React `useEffect` cleanup functions.)"
    }
  },
  {
    "id": "m22-l03",
    "moduleId": "m22",
    "order": 3,
    "title": "`localStorage`, `sessionStorage` & Cookies Trust Boundaries",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l02"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "`localstorage`,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Never treat browser script storage (`localStorage`/`sessionStorage`) as a secure vault—any XSS script on the page reads it completely!",
    "definition": "`localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS.",
    "whyItExists": "Store UI themes (`wc_theme`) in `localStorage`, offline drafts/structured objects in `IndexedDB`, and server sessions in `HttpOnly` cookies.",
    "syntax": {
      "code": "try {\n  localStorage.setItem('demo_pref', 'light');\n  console.log('Saved preference:', localStorage.getItem('demo_pref'));\n} catch (e) { console.log('Storage blocked'); }",
      "language": "javascript",
      "highlights": [
        "`localStorage`, `sessionStorage` & Cookies Trust Boundaries"
      ]
    },
    "lineByLine": [
      {
        "line": "try {",
        "explanation": "Executes or declares `try {` as part of ``localStorage`, `sessionStorage` & Cookies Trust Boundaries`."
      },
      {
        "line": "localStorage.setItem('demo_pref', 'light');",
        "explanation": "Executes or declares `localStorage.setItem('demo_pref', 'light');` as part of ``localStorage`, `sessionStorage` & Cookies Trust Boundaries`."
      },
      {
        "line": "console.log('Saved preference:', localStorage.getItem('demo_pref'));",
        "explanation": "Executes or declares `console.log('Saved preference:', localStorage.getIte` as part of ``localStorage`, `sessionStorage` & Cookies Trust Boundaries`."
      },
      {
        "line": "} catch (e) { console.log('Storage blocked'); }",
        "explanation": "Executes or declares `} catch (e) { console.log('Storage blocked'); }` as part of ``localStorage`, `sessionStorage` & Cookies Trust Boundaries`."
      }
    ],
    "whenAndWhere": [
      "Use `localStorage`, `sessionStorage` & Cookies Trust Boundaries when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `localStorage`, `sessionStorage` & Cookies Trust Boundaries for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``localStorage`, `sessionStorage` & Cookies Trust Boundaries` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('out').textContent = 'localStorage stores non-sensitive UI preferences only; wrap setItem in try/catch.';",
      "description": "Modify the code tabs to observe how ``localStorage`, `sessionStorage` & Cookies Trust Boundaries` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`localStorage`, `sessionStorage` & Cookies Trust Boundaries",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `localStorage`, `sessionStorage` & Cookies Trust Boundaries",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "localStorage.setItem('isAdmin', 'true'); // trusting client flag!",
        "whyItFails": "Anyone can type `localStorage.setItem('isAdmin','true')` in DevTools Console.",
        "correctedCode": "Derive roles strictly on the backend / custom claims."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `localStorage`, `sessionStorage` & Cookies Trust Boundaries -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `localStorage`, `sessionStorage` & Cookies Trust Boundaries inside the starter workspace.",
          "hints": [
            "Recall the core role of `localStorage`, `sessionStorage` & Cookies Trust Boundaries: `localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS.",
            "Check the syntax key tokens: `localStorage`, `sessionStorage` & Cookies Trust Boundaries.",
            "Begin with: try {",
            "Full working snippet:\ntry {\n  localStorage.setItem('demo_pref', 'light');\n  console.log('Saved preference:', localStorage.getItem('demo_pref'));\n} catch (e) { console.log('Storage blocked'); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `localStorage`, `sessionStorage` & Cookies Trust Boundaries."
          },
          "solutionSnippet": "try {\n  localStorage.setItem('demo_pref', 'light');\n  console.log('Saved preference:', localStorage.getItem('demo_pref'));\n} catch (e) { console.log('Storage blocked'); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `localStorage`, `sessionStorage` & Cookies Trust Boundaries and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `localStorage`, `sessionStorage` & Cookies Trust Boundaries."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'localStorage stores non-sensitive UI preferences only; wrap setItem in try/catch.';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``localStorage`, `sessionStorage` & Cookies Trust Boundaries` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``localStorage`, `sessionStorage` & Cookies Trust Boundaries` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `localStorage`, `sessionStorage` & Cookies Trust Boundaries."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `localStorage`, `sessionStorage` & Cookies Trust Boundaries."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'localStorage stores non-sensitive UI preferences only; wrap setItem in try/catch.';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `localStorage`, `sessionStorage` & Cookies Trust Boundaries and state its primary syntax or role.",
          "modelAnswer": "`localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS."
        },
        {
          "marks": 5,
          "question": "Explain why `localStorage`, `sessionStorage` & Cookies Trust Boundaries exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Store UI themes (`wc_theme`) in `localStorage`, offline drafts/structured objects in `IndexedDB`, and server sessions in `HttpOnly` cookies. Example: `try {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``localStorage`, `sessionStorage` & Cookies Trust Boundaries` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `localStorage`, `sessionStorage` & Cookies Trust Boundaries in one sentence?",
          "answer": "`localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS."
        },
        {
          "question": "What common bug happens with `localStorage`, `sessionStorage` & Cookies Trust Boundaries and how do you fix it?",
          "answer": "Anyone can type `localStorage.setItem('isAdmin','true')` in DevTools Console."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS.",
        "Why: Store UI themes (`wc_theme`) in `localStorage`, offline drafts/structured objects in `IndexedDB`, and server sessions in `HttpOnly` cookies.",
        "Watch out: Anyone can type `localStorage.setItem('isAdmin','true')` in DevTools Console."
      ],
      "keySyntax": [
        "try {",
        "localStorage.setItem('demo_pref', 'light');",
        "console.log('Saved preference:', localStorage.getItem('demo_pref'));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `localStorage`, `sessionStorage` & Cookies Trust Boundaries.",
          "answer": "`localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS."
        },
        {
          "prompt": "Fix this mistake: `localStorage.setItem('isAdmin', 'true'); // trusting client flag!`",
          "answer": "Derive roles strictly on the backend / custom claims."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``localStorage`, `sessionStorage` & Cookies Trust Boundaries`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session sta"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `localStorage` persists string key-value preferences across restarts; `sessionStorage` isolates per-tab session state; `HttpOnly; Secure; SameSite=Lax` Cookies carry server session tokens invisibly to JS. (Store UI themes (`wc_theme`) in `localStorage`, offline drafts/structured objects in `IndexedDB`, and server sessions in `HttpOnly` cookies.)"
    },
    "labId": "lab-browser-storage"
  },
  {
    "id": "m22-l04",
    "moduleId": "m22",
    "order": 4,
    "title": "IndexedDB & Cache API Fundamentals",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l03"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "indexeddb"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`localStorage` caps around ~5 MB and blocks the main thread synchronously—use `IndexedDB` for structured offline objects!",
    "definition": "`IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets.",
    "whyItExists": "Firebase Auth and Firestore local persistence rely on `IndexedDB` internally.",
    "syntax": {
      "code": "console.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');",
      "language": "javascript",
      "highlights": [
        "IndexedDB & Cache API Fundamentals"
      ]
    },
    "lineByLine": [
      {
        "line": "console.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');",
        "explanation": "Executes or declares `console.log('IndexedDB available in context:', typeo` as part of `IndexedDB & Cache API Fundamentals`."
      }
    ],
    "whenAndWhere": [
      "Use IndexedDB & Cache API Fundamentals when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing IndexedDB & Cache API Fundamentals for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `IndexedDB & Cache API Fundamentals` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('out').textContent = 'IndexedDB API check: ' + (typeof indexedDB);",
      "description": "Modify the code tabs to observe how `IndexedDB & Cache API Fundamentals` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "IndexedDB & Cache API Fundamentals",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built IndexedDB & Cache API Fundamentals",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "/* Caching private logged-in API responses globally in public Service Worker Cache */",
        "whyItFails": "Private account data can linger after logout on shared lab computers.",
        "correctedCode": "Clear caches on logout and keep private pages uncached."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: IndexedDB & Cache API Fundamentals -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for IndexedDB & Cache API Fundamentals inside the starter workspace.",
          "hints": [
            "Recall the core role of IndexedDB & Cache API Fundamentals: `IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets.",
            "Check the syntax key tokens: IndexedDB & Cache API Fundamentals.",
            "Begin with: console.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');",
            "Full working snippet:\nconsole.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for IndexedDB & Cache API Fundamentals."
          },
          "solutionSnippet": "console.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for IndexedDB & Cache API Fundamentals and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for IndexedDB & Cache API Fundamentals."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'IndexedDB API check: ' + (typeof indexedDB);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `IndexedDB & Cache API Fundamentals` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `IndexedDB & Cache API Fundamentals` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for IndexedDB & Cache API Fundamentals."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for IndexedDB & Cache API Fundamentals."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'IndexedDB API check: ' + (typeof indexedDB);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define IndexedDB & Cache API Fundamentals and state its primary syntax or role.",
          "modelAnswer": "`IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets."
        },
        {
          "marks": 5,
          "question": "Explain why IndexedDB & Cache API Fundamentals exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Firebase Auth and Firestore local persistence rely on `IndexedDB` internally. Example: `console.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `IndexedDB & Cache API Fundamentals` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is IndexedDB & Cache API Fundamentals in one sentence?",
          "answer": "`IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets."
        },
        {
          "question": "What common bug happens with IndexedDB & Cache API Fundamentals and how do you fix it?",
          "answer": "Private account data can linger after logout on shared lab computers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets.",
        "Why: Firebase Auth and Firestore local persistence rely on `IndexedDB` internally.",
        "Watch out: Private account data can linger after logout on shared lab computers."
      ],
      "keySyntax": [
        "console.log('IndexedDB available in context:', typeof indexedDB !== 'undefined');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of IndexedDB & Cache API Fundamentals.",
          "answer": "`IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets."
        },
        {
          "prompt": "Fix this mistake: `/* Caching private logged-in API responses globally in public Service Worker Cache */`",
          "answer": "Clear caches on logout and keep private pages uncached."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `IndexedDB & Cache API Fundamentals`?",
      "options": [
        "`IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `IndexedDB` provides asynchronous transactional object stores per origin cleanly holding structured JS data offline, while `Cache` API pairs `Request`/`Response` objects for offline assets. (Firebase Auth and Firestore local persistence rely on `IndexedDB` internally.)"
    }
  },
  {
    "id": "m22-l05",
    "moduleId": "m22",
    "order": 5,
    "title": "`URL`, `URLSearchParams` & `History` API",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l04"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "`url`,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Construct safe query parameters and SPA navigation history without fragile string splitting.",
    "definition": "`new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`).",
    "whyItExists": "Manual `'?' + k + '=' + v` breaks on `&`, `#`, spaces, and Unicode.",
    "syntax": {
      "code": "const p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });\nconsole.log('Encoded query:', p.toString());",
      "language": "javascript",
      "highlights": [
        "`URL`, `URLSearchParams` & `History` API"
      ]
    },
    "lineByLine": [
      {
        "line": "const p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });",
        "explanation": "Executes or declares `const p = new URLSearchParams({ module: 'm22', tab: ` as part of ``URL`, `URLSearchParams` & `History` API`."
      },
      {
        "line": "console.log('Encoded query:', p.toString());",
        "explanation": "Executes or declares `console.log('Encoded query:', p.toString());` as part of ``URL`, `URLSearchParams` & `History` API`."
      }
    ],
    "whenAndWhere": [
      "Use `URL`, `URLSearchParams` & `History` API when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `URL`, `URLSearchParams` & `History` API for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``URL`, `URLSearchParams` & `History` API` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const p = new URLSearchParams({ q: 'a & b' }); document.getElementById('out').textContent = '?' + p.toString();",
      "description": "Modify the code tabs to observe how ``URL`, `URLSearchParams` & `History` API` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`URL`, `URLSearchParams` & `History` API",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `URL`, `URLSearchParams` & `History` API",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "const next = params.get('next'); location.href = next;",
        "whyItFails": "Unvalidated `next` permits `https://evil.example` Open Redirect or `javascript:` XSS!",
        "correctedCode": "Verify `next.startsWith('/') && !next.startsWith('//')` or validate origin allowlist."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `URL`, `URLSearchParams` & `History` API -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `URL`, `URLSearchParams` & `History` API inside the starter workspace.",
          "hints": [
            "Recall the core role of `URL`, `URLSearchParams` & `History` API: `new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`).",
            "Check the syntax key tokens: `URL`, `URLSearchParams` & `History` API.",
            "Begin with: const p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });",
            "Full working snippet:\nconst p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });\nconsole.log('Encoded query:', p.toString());"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `URL`, `URLSearchParams` & `History` API."
          },
          "solutionSnippet": "const p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });\nconsole.log('Encoded query:', p.toString());"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `URL`, `URLSearchParams` & `History` API and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `URL`, `URLSearchParams` & `History` API."
          },
          "solutionSnippet": "const p = new URLSearchParams({ q: 'a & b' }); document.getElementById('out').textContent = '?' + p.toString();"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``URL`, `URLSearchParams` & `History` API` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``URL`, `URLSearchParams` & `History` API` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `URL`, `URLSearchParams` & `History` API."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `URL`, `URLSearchParams` & `History` API."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const p = new URLSearchParams({ q: 'a & b' }); document.getElementById('out').textContent = '?' + p.toString();"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `URL`, `URLSearchParams` & `History` API and state its primary syntax or role.",
          "modelAnswer": "`new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`)."
        },
        {
          "marks": 5,
          "question": "Explain why `URL`, `URLSearchParams` & `History` API exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Manual `'?' + k + '=' + v` breaks on `&`, `#`, spaces, and Unicode. Example: `const p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``URL`, `URLSearchParams` & `History` API` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `URL`, `URLSearchParams` & `History` API in one sentence?",
          "answer": "`new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`)."
        },
        {
          "question": "What common bug happens with `URL`, `URLSearchParams` & `History` API and how do you fix it?",
          "answer": "Unvalidated `next` permits `https://evil.example` Open Redirect or `javascript:` XSS!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`).",
        "Why: Manual `'?' + k + '=' + v` breaks on `&`, `#`, spaces, and Unicode.",
        "Watch out: Unvalidated `next` permits `https://evil.example` Open Redirect or `javascript:` XSS!"
      ],
      "keySyntax": [
        "const p = new URLSearchParams({ module: 'm22', tab: 'fetch & storage' });",
        "console.log('Encoded query:', p.toString());"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `URL`, `URLSearchParams` & `History` API.",
          "answer": "`new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`)."
        },
        {
          "prompt": "Fix this mistake: `const next = params.get('next'); location.href = next;`",
          "answer": "Verify `next.startsWith('/') && !next.startsWith('//')` or validate origin allowlist."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``URL`, `URLSearchParams` & `History` API`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` upda",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `new URL(raw, base)` parses components cleanly; `URLSearchParams` escapes queries cleanly; `history.pushState` updates URLs without full page reloads (handled via `popstate`). (Manual `'?' + k + '=' + v` breaks on `&`, `#`, spaces, and Unicode.)"
    }
  },
  {
    "id": "m22-l06",
    "moduleId": "m22",
    "order": 6,
    "title": "Clipboard, Geolocation & Permission Boundaries",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l05"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "clipboard,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Powerful device APIs require HTTPS secure contexts, explicit user clicks, and graceful handling when denied.",
    "definition": "Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks.",
    "whyItExists": "Requesting location on immediate page load without explanation causes users to click Block permanently.",
    "syntax": {
      "code": "console.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));",
      "language": "javascript",
      "highlights": [
        "Clipboard, Geolocation & Permission Boundaries"
      ]
    },
    "lineByLine": [
      {
        "line": "console.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));",
        "explanation": "Executes or declares `console.log('Clipboard API:', Boolean(navigator.clip` as part of `Clipboard, Geolocation & Permission Boundaries`."
      }
    ],
    "whenAndWhere": [
      "Use Clipboard, Geolocation & Permission Boundaries when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Clipboard, Geolocation & Permission Boundaries for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Clipboard, Geolocation & Permission Boundaries` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('out').textContent = 'Sensitive APIs prompt on user action + require secure context.';",
      "description": "Modify the code tabs to observe how `Clipboard, Geolocation & Permission Boundaries` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Clipboard, Geolocation & Permission Boundaries",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Clipboard, Geolocation & Permission Boundaries",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "navigator.geolocation.getCurrentPosition(pos => ...); // with no error callback!",
        "whyItFails": "Crashes or leaves spinning loaders indefinitely when user declines permission.",
        "correctedCode": "Provide both success and explicit refusal/error handlers."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Clipboard, Geolocation & Permission Boundaries -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Clipboard, Geolocation & Permission Boundaries inside the starter workspace.",
          "hints": [
            "Recall the core role of Clipboard, Geolocation & Permission Boundaries: Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks.",
            "Check the syntax key tokens: Clipboard, Geolocation & Permission Boundaries.",
            "Begin with: console.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));",
            "Full working snippet:\nconsole.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Clipboard, Geolocation & Permission Boundaries."
          },
          "solutionSnippet": "console.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Clipboard, Geolocation & Permission Boundaries and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Clipboard, Geolocation & Permission Boundaries."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'Sensitive APIs prompt on user action + require secure context.';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Clipboard, Geolocation & Permission Boundaries` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Clipboard, Geolocation & Permission Boundaries` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Clipboard, Geolocation & Permission Boundaries."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Clipboard, Geolocation & Permission Boundaries."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'Sensitive APIs prompt on user action + require secure context.';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Clipboard, Geolocation & Permission Boundaries and state its primary syntax or role.",
          "modelAnswer": "Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks."
        },
        {
          "marks": 5,
          "question": "Explain why Clipboard, Geolocation & Permission Boundaries exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Requesting location on immediate page load without explanation causes users to click Block permanently. Example: `console.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Clipboard, Geolocation & Permission Boundaries` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Clipboard, Geolocation & Permission Boundaries in one sentence?",
          "answer": "Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks."
        },
        {
          "question": "What common bug happens with Clipboard, Geolocation & Permission Boundaries and how do you fix it?",
          "answer": "Crashes or leaves spinning loaders indefinitely when user declines permission."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks.",
        "Why: Requesting location on immediate page load without explanation causes users to click Block permanently.",
        "Watch out: Crashes or leaves spinning loaders indefinitely when user declines permission."
      ],
      "keySyntax": [
        "console.log('Clipboard API:', Boolean(navigator.clipboard), 'Geo:', Boolean(navigator.geolocation));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Clipboard, Geolocation & Permission Boundaries.",
          "answer": "Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks."
        },
        {
          "prompt": "Fix this mistake: `navigator.geolocation.getCurrentPosition(pos => ...); // with no error callback!`",
          "answer": "Provide both success and explicit refusal/error handlers."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Clipboard, Geolocation & Permission Boundaries`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera p",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Clipboard (`navigator.clipboard.writeText`), Geolocation (`navigator.geolocation.getCurrentPosition`), and camera permissions enforce explicit user gestures and permission prompts—always implement rejection fallbacks. (Requesting location on immediate page load without explanation causes users to click Block permanently.)"
    }
  },
  {
    "id": "m22-l07",
    "moduleId": "m22",
    "order": 7,
    "title": "`IntersectionObserver`, `ResizeObserver` & `MutationObserver`",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l06"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "`intersectionobserver`,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Observers let the browser notify you asynchronously ONLY when visibility, box dimensions, or DOM mutations happen—zero `scroll` polling!",
    "definition": "`IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits.",
    "whyItExists": "Always `.disconnect()` observers when unmounting components to prevent memory leaks.",
    "syntax": {
      "code": "const obs = new ResizeObserver(entries => {\n  for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';\n});\nobs.observe(document.body);",
      "language": "javascript",
      "highlights": [
        "`IntersectionObserver`, `ResizeObserver` & `MutationObserver`"
      ]
    },
    "lineByLine": [
      {
        "line": "const obs = new ResizeObserver(entries => {",
        "explanation": "Executes or declares `const obs = new ResizeObserver(entries => {` as part of ``IntersectionObserver`, `ResizeObserver` & `MutationObserver``."
      },
      {
        "line": "for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';",
        "explanation": "Executes or declares `for (const e of entries) document.getElementById('ou` as part of ``IntersectionObserver`, `ResizeObserver` & `MutationObserver``."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of ``IntersectionObserver`, `ResizeObserver` & `MutationObserver``."
      },
      {
        "line": "obs.observe(document.body);",
        "explanation": "Executes or declares `obs.observe(document.body);` as part of ``IntersectionObserver`, `ResizeObserver` & `MutationObserver``."
      }
    ],
    "whenAndWhere": [
      "Use `IntersectionObserver`, `ResizeObserver` & `MutationObserver` when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `IntersectionObserver`, `ResizeObserver` & `MutationObserver` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``IntersectionObserver`, `ResizeObserver` & `MutationObserver`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\">Measuring...</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const obs = new ResizeObserver(entries => {\n  for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';\n});\nobs.observe(document.body);",
      "description": "Modify the code tabs to observe how ``IntersectionObserver`, `ResizeObserver` & `MutationObserver`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`IntersectionObserver`, `ResizeObserver` & `MutationObserver`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `IntersectionObserver`, `ResizeObserver` & `MutationObserver`",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "window.addEventListener('scroll', () => { rect = el.getBoundingClientRect(); });",
        "whyItFails": "Forces main-thread layout reads on every scroll frame.",
        "correctedCode": "Use `IntersectionObserver` asynchronously."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `IntersectionObserver`, `ResizeObserver` & `MutationObserver` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `IntersectionObserver`, `ResizeObserver` & `MutationObserver` inside the starter workspace.",
          "hints": [
            "Recall the core role of `IntersectionObserver`, `ResizeObserver` & `MutationObserver`: `IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits.",
            "Check the syntax key tokens: `IntersectionObserver`, `ResizeObserver` & `MutationObserver`.",
            "Begin with: const obs = new ResizeObserver(entries => {",
            "Full working snippet:\nconst obs = new ResizeObserver(entries => {\n  for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';\n});\nobs.observe(document.body);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `IntersectionObserver`, `ResizeObserver` & `MutationObserver`."
          },
          "solutionSnippet": "const obs = new ResizeObserver(entries => {\n  for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';\n});\nobs.observe(document.body);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `IntersectionObserver`, `ResizeObserver` & `MutationObserver` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\">Measuring...</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `IntersectionObserver`, `ResizeObserver` & `MutationObserver`."
          },
          "solutionSnippet": "const obs = new ResizeObserver(entries => {\n  for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';\n});\nobs.observe(document.body);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``IntersectionObserver`, `ResizeObserver` & `MutationObserver`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``IntersectionObserver`, `ResizeObserver` & `MutationObserver`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `IntersectionObserver`, `ResizeObserver` & `MutationObserver`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `IntersectionObserver`, `ResizeObserver` & `MutationObserver`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\">Measuring...</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const obs = new ResizeObserver(entries => {\n  for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';\n});\nobs.observe(document.body);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `IntersectionObserver`, `ResizeObserver` & `MutationObserver` and state its primary syntax or role.",
          "modelAnswer": "`IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits."
        },
        {
          "marks": 5,
          "question": "Explain why `IntersectionObserver`, `ResizeObserver` & `MutationObserver` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Always `.disconnect()` observers when unmounting components to prevent memory leaks. Example: `const obs = new ResizeObserver(entries => {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``IntersectionObserver`, `ResizeObserver` & `MutationObserver`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `IntersectionObserver`, `ResizeObserver` & `MutationObserver` in one sentence?",
          "answer": "`IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits."
        },
        {
          "question": "What common bug happens with `IntersectionObserver`, `ResizeObserver` & `MutationObserver` and how do you fix it?",
          "answer": "Forces main-thread layout reads on every scroll frame."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits.",
        "Why: Always `.disconnect()` observers when unmounting components to prevent memory leaks.",
        "Watch out: Forces main-thread layout reads on every scroll frame."
      ],
      "keySyntax": [
        "const obs = new ResizeObserver(entries => {",
        "for (const e of entries) document.getElementById('out').textContent = 'Width: ' + Math.round(e.contentRect.width) + 'px';",
        "});"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `IntersectionObserver`, `ResizeObserver` & `MutationObserver`.",
          "answer": "`IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits."
        },
        {
          "prompt": "Fix this mistake: `window.addEventListener('scroll', () => { rect = el.getBoundingClientRect(); });`",
          "answer": "Use `IntersectionObserver` asynchronously."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``IntersectionObserver`, `ResizeObserver` & `MutationObserver``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tra"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `IntersectionObserver` detects element visibility in viewports (lazy loading/infinite scroll); `ResizeObserver` tracks container dimension changes; `MutationObserver` watches DOM edits. (Always `.disconnect()` observers when unmounting components to prevent memory leaks.)"
    }
  },
  {
    "id": "m22-l08",
    "moduleId": "m22",
    "order": 8,
    "title": "Canvas 2D Graphics vs Vector SVG",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l07"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "canvas"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Use SVG for interactive accessible UI diagrams; reach for HTML5 `<canvas>` for thousands of fast-moving pixels or particle games.",
    "definition": "`<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`.",
    "whyItExists": "Canvas shapes aren't DOM elements, so screen readers rely on your `<canvas role=\"img\" aria-label=\"...\">` attribute!",
    "syntax": {
      "code": "const c = document.getElementById('c');\nconst ctx = c.getContext('2d');\n[45, 85, 70].forEach((v, i) => {\n  ctx.fillStyle = '#2451e6';\n  ctx.fillRect(i * 75 + 10, 90 - v, 45, v);\n});",
      "language": "javascript",
      "highlights": [
        "Canvas 2D Graphics vs Vector SVG"
      ]
    },
    "lineByLine": [
      {
        "line": "const c = document.getElementById('c');",
        "explanation": "Executes or declares `const c = document.getElementById('c');` as part of `Canvas 2D Graphics vs Vector SVG`."
      },
      {
        "line": "const ctx = c.getContext('2d');",
        "explanation": "Executes or declares `const ctx = c.getContext('2d');` as part of `Canvas 2D Graphics vs Vector SVG`."
      },
      {
        "line": "[45, 85, 70].forEach((v, i) => {",
        "explanation": "Executes or declares `[45, 85, 70].forEach((v, i) => {` as part of `Canvas 2D Graphics vs Vector SVG`."
      },
      {
        "line": "ctx.fillStyle = '#2451e6';",
        "explanation": "Executes or declares `ctx.fillStyle = '#2451e6';` as part of `Canvas 2D Graphics vs Vector SVG`."
      },
      {
        "line": "ctx.fillRect(i * 75 + 10, 90 - v, 45, v);",
        "explanation": "Executes or declares `ctx.fillRect(i * 75 + 10, 90 - v, 45, v);` as part of `Canvas 2D Graphics vs Vector SVG`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `Canvas 2D Graphics vs Vector SVG`."
      }
    ],
    "whenAndWhere": [
      "Use Canvas 2D Graphics vs Vector SVG when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Canvas 2D Graphics vs Vector SVG for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Canvas 2D Graphics vs Vector SVG` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<canvas id=\"c\" width=\"240\" height=\"100\" role=\"img\" aria-label=\"Bar chart 45, 85, 70\"></canvas>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const c = document.getElementById('c');\nconst ctx = c.getContext('2d');\n[45, 85, 70].forEach((v, i) => {\n  ctx.fillStyle = '#2451e6';\n  ctx.fillRect(i * 75 + 10, 90 - v, 45, v);\n});",
      "description": "Modify the code tabs to observe how `Canvas 2D Graphics vs Vector SVG` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Canvas 2D Graphics vs Vector SVG",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Canvas 2D Graphics vs Vector SVG",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "<canvas width=\"300\" height=\"200\"></canvas> <!-- missing role/aria-label for chart -->",
        "whyItFails": "Completely opaque to blind users.",
        "correctedCode": "Add `role=\"img\" aria-label=\"...\"` or parallel accessible table fallback."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Canvas 2D Graphics vs Vector SVG -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Canvas 2D Graphics vs Vector SVG inside the starter workspace.",
          "hints": [
            "Recall the core role of Canvas 2D Graphics vs Vector SVG: `<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`.",
            "Check the syntax key tokens: Canvas 2D Graphics vs Vector SVG.",
            "Begin with: const c = document.getElementById('c');",
            "Full working snippet:\nconst c = document.getElementById('c');\nconst ctx = c.getContext('2d');\n[45, 85, 70].forEach((v, i) => {\n  ctx.fillStyle = '#2451e6';\n  ctx.fillRect(i * 75 + 10, 90 - v, 45, v);\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "canvas#c",
            "description": "Rendered output includes a valid target element for Canvas 2D Graphics vs Vector SVG."
          },
          "solutionSnippet": "const c = document.getElementById('c');\nconst ctx = c.getContext('2d');\n[45, 85, 70].forEach((v, i) => {\n  ctx.fillStyle = '#2451e6';\n  ctx.fillRect(i * 75 + 10, 90 - v, 45, v);\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Canvas 2D Graphics vs Vector SVG and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<canvas id=\"c\" width=\"240\" height=\"100\" role=\"img\" aria-label=\"Bar chart 45, 85, 70\"></canvas>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "canvas#c",
            "description": "Structure or style constraint verified for Canvas 2D Graphics vs Vector SVG."
          },
          "solutionSnippet": "const c = document.getElementById('c');\nconst ctx = c.getContext('2d');\n[45, 85, 70].forEach((v, i) => {\n  ctx.fillStyle = '#2451e6';\n  ctx.fillRect(i * 75 + 10, 90 - v, 45, v);\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Canvas 2D Graphics vs Vector SVG` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Canvas 2D Graphics vs Vector SVG` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "canvas#c",
          "description": "Rendered output includes a valid target element for Canvas 2D Graphics vs Vector SVG."
        },
        {
          "kind": "dom-exists",
          "selector": "canvas#c",
          "description": "Structure or style constraint verified for Canvas 2D Graphics vs Vector SVG."
        }
      ],
      "sampleSolution": {
        "html": "<canvas id=\"c\" width=\"240\" height=\"100\" role=\"img\" aria-label=\"Bar chart 45, 85, 70\"></canvas>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const c = document.getElementById('c');\nconst ctx = c.getContext('2d');\n[45, 85, 70].forEach((v, i) => {\n  ctx.fillStyle = '#2451e6';\n  ctx.fillRect(i * 75 + 10, 90 - v, 45, v);\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Canvas 2D Graphics vs Vector SVG and state its primary syntax or role.",
          "modelAnswer": "`<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`."
        },
        {
          "marks": 5,
          "question": "Explain why Canvas 2D Graphics vs Vector SVG exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Canvas shapes aren't DOM elements, so screen readers rely on your `<canvas role=\"img\" aria-label=\"...\">` attribute! Example: `const c = document.getElementById('c');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Canvas 2D Graphics vs Vector SVG` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Canvas 2D Graphics vs Vector SVG in one sentence?",
          "answer": "`<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`."
        },
        {
          "question": "What common bug happens with Canvas 2D Graphics vs Vector SVG and how do you fix it?",
          "answer": "Completely opaque to blind users."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`.",
        "Why: Canvas shapes aren't DOM elements, so screen readers rely on your `<canvas role=\"img\" aria-label=\"...\">` attribute!",
        "Watch out: Completely opaque to blind users."
      ],
      "keySyntax": [
        "const c = document.getElementById('c');",
        "const ctx = c.getContext('2d');",
        "[45, 85, 70].forEach((v, i) => {"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Canvas 2D Graphics vs Vector SVG.",
          "answer": "`<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`."
        },
        {
          "prompt": "Fix this mistake: `<canvas width=\"300\" height=\"200\"></canvas> <!-- missing role/aria-label for chart -->`",
          "answer": "Add `role=\"img\" aria-label=\"...\"` or parallel accessible table fallback."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Canvas 2D Graphics vs Vector SVG`?",
      "options": [
        "`<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `<canvas>` draws immediate pixels via `getContext('2d')` (scale buffer by `devicePixelRatio` for sharp HiDPI lines and supply `aria-label` text fallback); wrap temporary transforms in `ctx.save()`/`restore()`. (Canvas shapes aren't DOM elements, so screen readers rely on your `<canvas role=\"img\" aria-label=\"...\">` attribute!)"
    }
  },
  {
    "id": "m22-l09",
    "moduleId": "m22",
    "order": 9,
    "title": "Web Workers, Service Workers & PWA Fundamentals",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l08"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "web"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Keep UI silky smooth at 60fps by pushing heavy CPU math to dedicated Web Workers and offline asset caching to Service Workers.",
    "definition": "Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches.",
    "whyItExists": "Service workers terminate between idle events—persist state in IndexedDB/Cache API, never in global variables!",
    "syntax": {
      "code": "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';\nconst url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));\nconst w = new Worker(url);\nw.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };\nw.postMessage([10, 20, 30]);",
      "language": "javascript",
      "highlights": [
        "Web Workers, Service Workers & PWA Fundamentals"
      ]
    },
    "lineByLine": [
      {
        "line": "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';",
        "explanation": "Executes or declares `const workerSrc = 'self.onmessage = e => self.postMe` as part of `Web Workers, Service Workers & PWA Fundamentals`."
      },
      {
        "line": "const url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));",
        "explanation": "Executes or declares `const url = URL.createObjectURL(new Blob([workerSrc]` as part of `Web Workers, Service Workers & PWA Fundamentals`."
      },
      {
        "line": "const w = new Worker(url);",
        "explanation": "Executes or declares `const w = new Worker(url);` as part of `Web Workers, Service Workers & PWA Fundamentals`."
      },
      {
        "line": "w.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };",
        "explanation": "Executes or declares `w.onmessage = e => { document.getElementById('out').` as part of `Web Workers, Service Workers & PWA Fundamentals`."
      },
      {
        "line": "w.postMessage([10, 20, 30]);",
        "explanation": "Executes or declares `w.postMessage([10, 20, 30]);` as part of `Web Workers, Service Workers & PWA Fundamentals`."
      }
    ],
    "whenAndWhere": [
      "Use Web Workers, Service Workers & PWA Fundamentals when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Web Workers, Service Workers & PWA Fundamentals for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Web Workers, Service Workers & PWA Fundamentals` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\">Running background Web Worker...</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';\nconst url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));\nconst w = new Worker(url);\nw.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };\nw.postMessage([10, 20, 30]);",
      "description": "Modify the code tabs to observe how `Web Workers, Service Workers & PWA Fundamentals` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Web Workers, Service Workers & PWA Fundamentals",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Web Workers, Service Workers & PWA Fundamentals",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "// Trying to call document.querySelector inside a Web Worker",
        "whyItFails": "Workers run outside the window and lack direct DOM access.",
        "correctedCode": "Compute values in Worker, send back via `postMessage`, then update DOM on UI thread."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Web Workers, Service Workers & PWA Fundamentals -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Web Workers, Service Workers & PWA Fundamentals inside the starter workspace.",
          "hints": [
            "Recall the core role of Web Workers, Service Workers & PWA Fundamentals: Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches.",
            "Check the syntax key tokens: Web Workers, Service Workers & PWA Fundamentals.",
            "Begin with: const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';",
            "Full working snippet:\nconst workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';\nconst url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));\nconst w = new Worker(url);\nw.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };\nw.postMessage([10, 20, 30]);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Web Workers, Service Workers & PWA Fundamentals."
          },
          "solutionSnippet": "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';\nconst url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));\nconst w = new Worker(url);\nw.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };\nw.postMessage([10, 20, 30]);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Web Workers, Service Workers & PWA Fundamentals and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\">Running background Web Worker...</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Web Workers, Service Workers & PWA Fundamentals."
          },
          "solutionSnippet": "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';\nconst url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));\nconst w = new Worker(url);\nw.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };\nw.postMessage([10, 20, 30]);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Web Workers, Service Workers & PWA Fundamentals` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Web Workers, Service Workers & PWA Fundamentals` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Web Workers, Service Workers & PWA Fundamentals."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Web Workers, Service Workers & PWA Fundamentals."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\">Running background Web Worker...</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';\nconst url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));\nconst w = new Worker(url);\nw.onmessage = e => { document.getElementById('out').textContent = 'Worker sum = ' + e.data; w.terminate(); };\nw.postMessage([10, 20, 30]);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Web Workers, Service Workers & PWA Fundamentals and state its primary syntax or role.",
          "modelAnswer": "Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches."
        },
        {
          "marks": 5,
          "question": "Explain why Web Workers, Service Workers & PWA Fundamentals exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Service workers terminate between idle events—persist state in IndexedDB/Cache API, never in global variables! Example: `const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Web Workers, Service Workers & PWA Fundamentals` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Web Workers, Service Workers & PWA Fundamentals in one sentence?",
          "answer": "Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches."
        },
        {
          "question": "What common bug happens with Web Workers, Service Workers & PWA Fundamentals and how do you fix it?",
          "answer": "Workers run outside the window and lack direct DOM access."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches.",
        "Why: Service workers terminate between idle events—persist state in IndexedDB/Cache API, never in global variables!",
        "Watch out: Workers run outside the window and lack direct DOM access."
      ],
      "keySyntax": [
        "const workerSrc = 'self.onmessage = e => self.postMessage(e.data.reduce((a,b)=>a+b,0));';",
        "const url = URL.createObjectURL(new Blob([workerSrc], { type: 'text/javascript' }));",
        "const w = new Worker(url);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Web Workers, Service Workers & PWA Fundamentals.",
          "answer": "Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches."
        },
        {
          "prompt": "Fix this mistake: `// Trying to call document.querySelector inside a Web Worker`",
          "answer": "Compute values in Worker, send back via `postMessage`, then update DOM on UI thread."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Web Workers, Service Workers & PWA Fundamentals`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Web Workers run isolated background JS threads communicating via `postMessage` without DOM access; Service Workers act as programmable network proxies (HTTPS/localhost only) enabling PWAs + versioned offline caches. (Service workers terminate between idle events—persist state in IndexedDB/Cache API, never in global variables!)"
    }
  },
  {
    "id": "m22-l10",
    "moduleId": "m22",
    "order": 10,
    "title": "Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l09"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "polling"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Choose real-time transport by communication direction: Polling for rare checks, SSE (`EventSource`) for server-to-client feeds, and WebSockets for two-way live sync.",
    "definition": "`EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP!",
    "whyItExists": "Cross-site WebSocket hijacking steals live feeds if servers trust ambient session cookies without checking `Origin`.",
    "syntax": {
      "code": "// Choice guide logged\nconsole.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });",
      "language": "javascript",
      "highlights": [
        "Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)"
      ]
    },
    "lineByLine": [
      {
        "line": "console.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });",
        "explanation": "Executes or declares `console.log({ polling: 'periodic HTTP', sse: 'Server` as part of `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)`."
      }
    ],
    "whenAndWhere": [
      "Use Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<table border=\"1\" style=\"border-collapse:collapse;width:100%\"><tr><th>Model</th><th>Direction</th><th>Best Use</th></tr><tr><td>SSE</td><td>Server -> Browser</td><td>Live status/feeds</td></tr><tr><td>WebSocket</td><td>Two-Way</td><td>Chat / Collab</td></tr></table>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Choice guide logged\nconsole.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });",
      "description": "Modify the code tabs to observe how `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "// Sending private API tokens inside ws://example.com?token=secret",
        "whyItFails": "URLs leak in server access logs, proxies, and history.",
        "correctedCode": "Authenticate via headers/first handshake frame over `wss://` + validate `Origin`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) inside the starter workspace.",
          "hints": [
            "Recall the core role of Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47): `EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP!",
            "Check the syntax key tokens: Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47).",
            "Begin with: // Choice guide logged",
            "Full working snippet:\n// Choice guide logged\nconsole.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "table",
            "description": "Rendered output includes a valid target element for Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)."
          },
          "solutionSnippet": "// Choice guide logged\nconsole.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<table border=\"1\" style=\"border-collapse:collapse;width:100%\"><tr><th>Model</th><th>Direction</th><th>Best Use</th></tr><tr><td>SSE</td><td>Server -> Browser</td><td>Live status/feeds</td></tr><tr><td>WebSocket</td><td>Two-Way</td><td>Chat / Collab</td></tr></table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "table",
            "description": "Structure or style constraint verified for Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)."
          },
          "solutionSnippet": "// Choice guide logged\nconsole.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "table",
          "description": "Rendered output includes a valid target element for Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)."
        },
        {
          "kind": "dom-exists",
          "selector": "table",
          "description": "Structure or style constraint verified for Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)."
        }
      ],
      "sampleSolution": {
        "html": "<table border=\"1\" style=\"border-collapse:collapse;width:100%\"><tr><th>Model</th><th>Direction</th><th>Best Use</th></tr><tr><td>SSE</td><td>Server -> Browser</td><td>Live status/feeds</td></tr><tr><td>WebSocket</td><td>Two-Way</td><td>Chat / Collab</td></tr></table>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Choice guide logged\nconsole.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) and state its primary syntax or role.",
          "modelAnswer": "`EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP!"
        },
        {
          "marks": 5,
          "question": "Explain why Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Cross-site WebSocket hijacking steals live feeds if servers trust ambient session cookies without checking `Origin`. Example: `// Choice guide logged`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) in one sentence?",
          "answer": "`EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP!"
        },
        {
          "question": "What common bug happens with Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47) and how do you fix it?",
          "answer": "URLs leak in server access logs, proxies, and history."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP!",
        "Why: Cross-site WebSocket hijacking steals live feeds if servers trust ambient session cookies without checking `Origin`.",
        "Watch out: URLs leak in server access logs, proxies, and history."
      ],
      "keySyntax": [
        "// Choice guide logged",
        "console.log({ polling: 'periodic HTTP', sse: 'Server->Client stream', ws: 'Bidirectional' });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47).",
          "answer": "`EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP!"
        },
        {
          "prompt": "Fix this mistake: `// Sending private API tokens inside ws://example.com?token=secret`",
          "answer": "Authenticate via headers/first handshake frame over `wss://` + validate `Origin`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-dupl",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `EventSource` streams server-to-client text over standard HTTP with automatic reconnects; WebSockets open full-duplex binary/text sockets—and MUST validate `Origin` on handshake since browsers skip SOP! (Cross-site WebSocket hijacking steals live feeds if servers trust ambient session cookies without checking `Origin`.)"
    }
  },
  {
    "id": "m22-l11",
    "moduleId": "m22",
    "order": 11,
    "title": "Browser Performance & Core Web Vitals (LCP, INP, CLS)",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l10"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "browser"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Measure actual performance using DevTools Performance & Lighthouse rather than guessing with tiny single-iteration timers!",
    "definition": "Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**).",
    "whyItExists": "Deferring non-critical JS, sizing `<img>`/`width`/`height`, batching DOM reads/writes, and code-splitting modules directly raise all three scores.",
    "syntax": {
      "code": "const t0 = performance.now();\nlet sum = 0; for (let i = 0; i < 50000; i++) sum += i;\nconst ms = (performance.now() - t0).toFixed(2);\ndocument.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;",
      "language": "javascript",
      "highlights": [
        "Browser Performance & Core Web Vitals (LCP, INP, CLS)"
      ]
    },
    "lineByLine": [
      {
        "line": "const t0 = performance.now();",
        "explanation": "Executes or declares `const t0 = performance.now();` as part of `Browser Performance & Core Web Vitals (LCP, INP, CLS)`."
      },
      {
        "line": "let sum = 0; for (let i = 0; i < 50000; i++) sum += i;",
        "explanation": "Executes or declares `let sum = 0; for (let i = 0; i < 50000; i++) sum += ` as part of `Browser Performance & Core Web Vitals (LCP, INP, CLS)`."
      },
      {
        "line": "const ms = (performance.now() - t0).toFixed(2);",
        "explanation": "Executes or declares `const ms = (performance.now() - t0).toFixed(2);` as part of `Browser Performance & Core Web Vitals (LCP, INP, CLS)`."
      },
      {
        "line": "document.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;",
        "explanation": "Executes or declares `document.getElementById('out').textContent = `50k lo` as part of `Browser Performance & Core Web Vitals (LCP, INP, CLS)`."
      }
    ],
    "whenAndWhere": [
      "Use Browser Performance & Core Web Vitals (LCP, INP, CLS) when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Browser Performance & Core Web Vitals (LCP, INP, CLS) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Browser Performance & Core Web Vitals (LCP, INP, CLS)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const t0 = performance.now();\nlet sum = 0; for (let i = 0; i < 50000; i++) sum += i;\nconst ms = (performance.now() - t0).toFixed(2);\ndocument.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;",
      "description": "Modify the code tabs to observe how `Browser Performance & Core Web Vitals (LCP, INP, CLS)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Browser Performance & Core Web Vitals (LCP, INP, CLS)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Browser Performance & Core Web Vitals (LCP, INP, CLS)",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "/* Loading an entire 65-chapter curriculum JSON inside the initial app boot chunk */",
        "whyItFails": "Bloats bundle parse time and delays first interactive paint (INP/LCP).",
        "correctedCode": "Code-split modules cleanly via dynamic `import()` on demand!"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Browser Performance & Core Web Vitals (LCP, INP, CLS) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Browser Performance & Core Web Vitals (LCP, INP, CLS) inside the starter workspace.",
          "hints": [
            "Recall the core role of Browser Performance & Core Web Vitals (LCP, INP, CLS): Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**).",
            "Check the syntax key tokens: Browser Performance & Core Web Vitals (LCP, INP, CLS).",
            "Begin with: const t0 = performance.now();",
            "Full working snippet:\nconst t0 = performance.now();\nlet sum = 0; for (let i = 0; i < 50000; i++) sum += i;\nconst ms = (performance.now() - t0).toFixed(2);\ndocument.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Browser Performance & Core Web Vitals (LCP, INP, CLS)."
          },
          "solutionSnippet": "const t0 = performance.now();\nlet sum = 0; for (let i = 0; i < 50000; i++) sum += i;\nconst ms = (performance.now() - t0).toFixed(2);\ndocument.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Browser Performance & Core Web Vitals (LCP, INP, CLS) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Browser Performance & Core Web Vitals (LCP, INP, CLS)."
          },
          "solutionSnippet": "const t0 = performance.now();\nlet sum = 0; for (let i = 0; i < 50000; i++) sum += i;\nconst ms = (performance.now() - t0).toFixed(2);\ndocument.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Browser Performance & Core Web Vitals (LCP, INP, CLS)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Browser Performance & Core Web Vitals (LCP, INP, CLS)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Browser Performance & Core Web Vitals (LCP, INP, CLS)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Browser Performance & Core Web Vitals (LCP, INP, CLS)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const t0 = performance.now();\nlet sum = 0; for (let i = 0; i < 50000; i++) sum += i;\nconst ms = (performance.now() - t0).toFixed(2);\ndocument.getElementById('out').textContent = `50k loop computed sum=${sum} in ${ms}ms`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Browser Performance & Core Web Vitals (LCP, INP, CLS) and state its primary syntax or role.",
          "modelAnswer": "Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**)."
        },
        {
          "marks": 5,
          "question": "Explain why Browser Performance & Core Web Vitals (LCP, INP, CLS) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Deferring non-critical JS, sizing `<img>`/`width`/`height`, batching DOM reads/writes, and code-splitting modules directly raise all three scores. Example: `const t0 = performance.now();`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Browser Performance & Core Web Vitals (LCP, INP, CLS)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Browser Performance & Core Web Vitals (LCP, INP, CLS) in one sentence?",
          "answer": "Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**)."
        },
        {
          "question": "What common bug happens with Browser Performance & Core Web Vitals (LCP, INP, CLS) and how do you fix it?",
          "answer": "Bloats bundle parse time and delays first interactive paint (INP/LCP)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**).",
        "Why: Deferring non-critical JS, sizing `<img>`/`width`/`height`, batching DOM reads/writes, and code-splitting modules directly raise all three scores.",
        "Watch out: Bloats bundle parse time and delays first interactive paint (INP/LCP)."
      ],
      "keySyntax": [
        "const t0 = performance.now();",
        "let sum = 0; for (let i = 0; i < 50000; i++) sum += i;",
        "const ms = (performance.now() - t0).toFixed(2);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Browser Performance & Core Web Vitals (LCP, INP, CLS).",
          "answer": "Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**)."
        },
        {
          "prompt": "Fix this mistake: `/* Loading an entire 65-chapter curriculum JSON inside the initial app boot chunk */`",
          "answer": "Code-split modules cleanly via dynamic `import()` on demand!"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Browser Performance & Core Web Vitals (LCP, INP, CLS)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stabilit"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Core Web Vitals track loading (**LCP <= 2.5s**), interaction responsiveness (**INP <= 200ms**), and visual stability (**CLS <= 0.1**). (Deferring non-critical JS, sizing `<img>`/`width`/`height`, batching DOM reads/writes, and code-splitting modules directly raise all three scores.)"
    }
  },
  {
    "id": "m22-l12",
    "moduleId": "m22",
    "order": 12,
    "title": "Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)",
    "subject": "browser",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m22-l11"
    ],
    "bookRef": {
      "chapters": [
        45,
        46,
        47,
        62
      ],
      "pages": "319-329"
    },
    "tags": [
      "browser",
      "web"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Build encapsulated reusable HTML tags (`<study-card>`) natively using browser Web Component standards.",
    "definition": "Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!).",
    "whyItExists": "`connectedCallback` may fire more than once when moved—keep setup idempotent.",
    "syntax": {
      "code": "class CourseBadge extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return;\n    const root = this.attachShadow({ mode: 'open' });\n    root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;\n  }\n}\ncustomElements.define('course-badge', CourseBadge);",
      "language": "javascript",
      "highlights": [
        "Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)"
      ]
    },
    "lineByLine": [
      {
        "line": "class CourseBadge extends HTMLElement {",
        "explanation": "Executes or declares `class CourseBadge extends HTMLElement {` as part of `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`."
      },
      {
        "line": "connectedCallback() {",
        "explanation": "Executes or declares `connectedCallback() {` as part of `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`."
      },
      {
        "line": "if (this.shadowRoot) return;",
        "explanation": "Executes or declares `if (this.shadowRoot) return;` as part of `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`."
      },
      {
        "line": "const root = this.attachShadow({ mode: 'open' });",
        "explanation": "Executes or declares `const root = this.attachShadow({ mode: 'open' });` as part of `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`."
      },
      {
        "line": "root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;",
        "explanation": "Executes or declares `root.innerHTML = `<style>span{background:#2451e6;col` as part of `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`."
      }
    ],
    "whenAndWhere": [
      "Use Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<course-badge>Native Web Component</course-badge>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "class CourseBadge extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return;\n    const root = this.attachShadow({ mode: 'open' });\n    root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;\n  }\n}\ncustomElements.define('course-badge', CourseBadge);",
      "description": "Modify the code tabs to observe how `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)",
          "rightConcept": "Generic or manual alternative"
        },
        {
          "feature": "Browser Support & Maintenance",
          "leftConcept": "Standardized & clean",
          "rightConcept": "Verbose or brittle"
        },
        {
          "feature": "Accessibility / Safety",
          "leftConcept": "Preserves predictable semantics",
          "rightConcept": "Requires extra manual ARIA/validation"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "customElements.define('card', MyCard); // single word without hyphen!",
        "whyItFails": "Custom element names MUST contain a hyphen (`-`) to avoid colliding with future standard HTML tags.",
        "correctedCode": "Name tags with a hyphen (`<course-badge>`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) inside the starter workspace.",
          "hints": [
            "Recall the core role of Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM): Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!).",
            "Check the syntax key tokens: Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM).",
            "Begin with: class CourseBadge extends HTMLElement {",
            "Full working snippet:\nclass CourseBadge extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return;\n    const root = this.attachShadow({ mode: 'open' });\n    root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;\n  }\n}\ncustomElements.define('course-badge', CourseBadge);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "course-badge",
            "description": "Rendered output includes a valid target element for Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)."
          },
          "solutionSnippet": "class CourseBadge extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return;\n    const root = this.attachShadow({ mode: 'open' });\n    root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;\n  }\n}\ncustomElements.define('course-badge', CourseBadge);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<course-badge>Native Web Component</course-badge>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "course-badge",
            "description": "Structure or style constraint verified for Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)."
          },
          "solutionSnippet": "class CourseBadge extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return;\n    const root = this.attachShadow({ mode: 'open' });\n    root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;\n  }\n}\ncustomElements.define('course-badge', CourseBadge);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "course-badge",
          "description": "Rendered output includes a valid target element for Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)."
        },
        {
          "kind": "dom-exists",
          "selector": "course-badge",
          "description": "Structure or style constraint verified for Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)."
        }
      ],
      "sampleSolution": {
        "html": "<course-badge>Native Web Component</course-badge>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "class CourseBadge extends HTMLElement {\n  connectedCallback() {\n    if (this.shadowRoot) return;\n    const root = this.attachShadow({ mode: 'open' });\n    root.innerHTML = `<style>span{background:#2451e6;color:#fff;padding:4px 10px;border-radius:99px;font-size:12px}</style><span><slot></slot></span>`;\n  }\n}\ncustomElements.define('course-badge', CourseBadge);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) and state its primary syntax or role.",
          "modelAnswer": "Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!)."
        },
        {
          "marks": 5,
          "question": "Explain why Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`connectedCallback` may fire more than once when moved—keep setup idempotent. Example: `class CourseBadge extends HTMLElement {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) in one sentence?",
          "answer": "Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!)."
        },
        {
          "question": "What common bug happens with Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM) and how do you fix it?",
          "answer": "Custom element names MUST contain a hyphen (`-`) to avoid colliding with future standard HTML tags."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!).",
        "Why: `connectedCallback` may fire more than once when moved—keep setup idempotent.",
        "Watch out: Custom element names MUST contain a hyphen (`-`) to avoid colliding with future standard HTML tags."
      ],
      "keySyntax": [
        "class CourseBadge extends HTMLElement {",
        "connectedCallback() {",
        "if (this.shadowRoot) return;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM).",
          "answer": "Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!)."
        },
        {
          "prompt": "Fix this mistake: `customElements.define('card', MyCard); // single word without hyphen!`",
          "answer": "Name tags with a hyphen (`<course-badge>`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)`?",
      "options": [
        "Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project childr",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Custom elements extend `HTMLElement` (registered with hyphenated names via `customElements.define`), project children via `<slot>`, and isolate styles via Shadow DOM (style encapsulation, NOT a security sandbox!). (`connectedCallback` may fire more than once when moved—keep setup idempotent.)"
    }
  }
];
