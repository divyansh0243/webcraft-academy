import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m23-l01",
    "moduleId": "m23",
    "order": 1,
    "title": "Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "node.js"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Node.js runs JavaScript outside the browser on V8 coordinated with libuv's event loop and OS worker pools.",
    "definition": "Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`.",
    "whyItExists": "Understanding event-loop starvation explains why synchronous loops inside request handlers freeze all connected students.",
    "syntax": {
      "code": "// runtime.mjs (Node 22+)\nimport os from 'node:os';\nconsole.log('CPU count:', os.cpus().length, 'Platform:', os.platform());",
      "language": "javascript",
      "highlights": [
        "Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)"
      ]
    },
    "lineByLine": [
      {
        "line": "import os from 'node:os';",
        "explanation": "Executes or declares `import os from 'node:os';` as part of `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)`."
      },
      {
        "line": "console.log('CPU count:', os.cpus().length, 'Platform:', os.platform());",
        "explanation": "Executes or declares `console.log('CPU count:', os.cpus().length, 'Platfor` as part of `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)`."
      }
    ],
    "whenAndWhere": [
      "Use Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>JS / V8 -> Node bindings -> libuv event loop -> OS I/O & worker pool</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// runtime.mjs (Node 22+)\nimport os from 'node:os';\nconsole.log('CPU count:', os.cpus().length, 'Platform:', os.platform());",
      "description": "Modify the code tabs to observe how `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)",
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
        "wrongCode": "app.get('/hash', () => { for (let i=0; i<1e9; i++) {} });",
        "whyItFails": "Synchronous CPU loops block every concurrent student's API request.",
        "correctedCode": "Use async APIs or offload CPU jobs to `worker_threads` / background queues."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) inside the starter workspace.",
          "hints": [
            "Recall the core role of Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O): Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`.",
            "Check the syntax key tokens: Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O).",
            "Begin with: // runtime.mjs (Node 22+)",
            "Full working snippet:\n// runtime.mjs (Node 22+)\nimport os from 'node:os';\nconsole.log('CPU count:', os.cpus().length, 'Platform:', os.platform());"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)."
          },
          "solutionSnippet": "// runtime.mjs (Node 22+)\nimport os from 'node:os';\nconsole.log('CPU count:', os.cpus().length, 'Platform:', os.platform());"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>JS / V8 -> Node bindings -> libuv event loop -> OS I/O & worker pool</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)."
          },
          "solutionSnippet": "// runtime.mjs (Node 22+)\nimport os from 'node:os';\nconsole.log('CPU count:', os.cpus().length, 'Platform:', os.platform());"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)."
        }
      ],
      "sampleSolution": {
        "html": "<pre>JS / V8 -> Node bindings -> libuv event loop -> OS I/O & worker pool</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// runtime.mjs (Node 22+)\nimport os from 'node:os';\nconsole.log('CPU count:', os.cpus().length, 'Platform:', os.platform());"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) and state its primary syntax or role.",
          "modelAnswer": "Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`."
        },
        {
          "marks": 5,
          "question": "Explain why Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Understanding event-loop starvation explains why synchronous loops inside request handlers freeze all connected students. Example: `// runtime.mjs (Node 22+)`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) in one sentence?",
          "answer": "Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`."
        },
        {
          "question": "What common bug happens with Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O) and how do you fix it?",
          "answer": "Synchronous CPU loops block every concurrent student's API request."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`.",
        "Why: Understanding event-loop starvation explains why synchronous loops inside request handlers freeze all connected students.",
        "Watch out: Synchronous CPU loops block every concurrent student's API request."
      ],
      "keySyntax": [
        "// runtime.mjs (Node 22+)",
        "import os from 'node:os';",
        "console.log('CPU count:', os.cpus().length, 'Platform:', os.platform());"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O).",
          "answer": "Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`."
        },
        {
          "prompt": "Fix this mistake: `app.get('/hash', () => { for (let i=0; i<1e9; i++) {} });`",
          "answer": "Use async APIs or offload CPU jobs to `worker_threads` / background queues."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Node is a JS server runtime—single-threaded for normal JS callbacks while offloading disk/network I/O to libuv and OS facilities; CPU-heavy JS still blocks the loop unless moved to `worker_threads`. (Understanding event-loop starvation explains why synchronous loops inside request handlers freeze all connected students.)"
    }
  },
  {
    "id": "m23-l02",
    "moduleId": "m23",
    "order": 2,
    "title": "NPM, `package.json`, `package-lock.json` & Reproducible Builds",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l01"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "npm,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`package.json` declares app metadata, scripts, and semantic dependency ranges, while `package-lock.json` pins exact verified versions.",
    "definition": "`npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`.",
    "whyItExists": "Package lifecycle scripts run code during install—audit provenance and commit lockfiles cleanly.",
    "syntax": {
      "code": "{\n  \"name\": \"webcraft-api\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }\n}",
      "language": "javascript",
      "highlights": [
        "NPM, `package.json`, `package-lock.json` & Reproducible Builds"
      ]
    },
    "lineByLine": [
      {
        "line": "{",
        "explanation": "Executes or declares `{` as part of `NPM, `package.json`, `package-lock.json` & Reproducible Builds`."
      },
      {
        "line": "\"name\": \"webcraft-api\",",
        "explanation": "Executes or declares `\"name\": \"webcraft-api\",` as part of `NPM, `package.json`, `package-lock.json` & Reproducible Builds`."
      },
      {
        "line": "\"type\": \"module\",",
        "explanation": "Executes or declares `\"type\": \"module\",` as part of `NPM, `package.json`, `package-lock.json` & Reproducible Builds`."
      },
      {
        "line": "\"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }",
        "explanation": "Executes or declares `\"scripts\": { \"start\": \"node src/server.mjs\", \"test\":` as part of `NPM, `package.json`, `package-lock.json` & Reproducible Builds`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `NPM, `package.json`, `package-lock.json` & Reproducible Builds`."
      }
    ],
    "whenAndWhere": [
      "Use NPM, `package.json`, `package-lock.json` & Reproducible Builds when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing NPM, `package.json`, `package-lock.json` & Reproducible Builds for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `NPM, `package.json`, `package-lock.json` & Reproducible Builds` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Use <code>npm ci</code> in CI and keep <code>node_modules/</code> in <code>.gitignore</code>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "{\n  \"name\": \"webcraft-api\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }\n}",
      "description": "Modify the code tabs to observe how `NPM, `package.json`, `package-lock.json` & Reproducible Builds` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "NPM, `package.json`, `package-lock.json` & Reproducible Builds",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built NPM, `package.json`, `package-lock.json` & Reproducible Builds",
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
        "wrongCode": "Committing node_modules/ and .env into Git repositories.",
        "whyItFails": "Bloats repos with thousands of files and exposes private credentials.",
        "correctedCode": "Commit `package.json` + `package-lock.json`; gitignore `.env` and `node_modules/`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: NPM, `package.json`, `package-lock.json` & Reproducible Builds -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for NPM, `package.json`, `package-lock.json` & Reproducible Builds inside the starter workspace.",
          "hints": [
            "Recall the core role of NPM, `package.json`, `package-lock.json` & Reproducible Builds: `npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`.",
            "Check the syntax key tokens: NPM, `package.json`, `package-lock.json` & Reproducible Builds.",
            "Begin with: {",
            "Full working snippet:\n{\n  \"name\": \"webcraft-api\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for NPM, `package.json`, `package-lock.json` & Reproducible Builds."
          },
          "solutionSnippet": "{\n  \"name\": \"webcraft-api\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for NPM, `package.json`, `package-lock.json` & Reproducible Builds and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Use <code>npm ci</code> in CI and keep <code>node_modules/</code> in <code>.gitignore</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for NPM, `package.json`, `package-lock.json` & Reproducible Builds."
          },
          "solutionSnippet": "{\n  \"name\": \"webcraft-api\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `NPM, `package.json`, `package-lock.json` & Reproducible Builds` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `NPM, `package.json`, `package-lock.json` & Reproducible Builds` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for NPM, `package.json`, `package-lock.json` & Reproducible Builds."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for NPM, `package.json`, `package-lock.json` & Reproducible Builds."
        }
      ],
      "sampleSolution": {
        "html": "<p>Use <code>npm ci</code> in CI and keep <code>node_modules/</code> in <code>.gitignore</code>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "{\n  \"name\": \"webcraft-api\",\n  \"type\": \"module\",\n  \"scripts\": { \"start\": \"node src/server.mjs\", \"test\": \"node --test\" }\n}"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define NPM, `package.json`, `package-lock.json` & Reproducible Builds and state its primary syntax or role.",
          "modelAnswer": "`npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`."
        },
        {
          "marks": 5,
          "question": "Explain why NPM, `package.json`, `package-lock.json` & Reproducible Builds exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Package lifecycle scripts run code during install—audit provenance and commit lockfiles cleanly. Example: `{`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `NPM, `package.json`, `package-lock.json` & Reproducible Builds` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is NPM, `package.json`, `package-lock.json` & Reproducible Builds in one sentence?",
          "answer": "`npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`."
        },
        {
          "question": "What common bug happens with NPM, `package.json`, `package-lock.json` & Reproducible Builds and how do you fix it?",
          "answer": "Bloats repos with thousands of files and exposes private credentials."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`.",
        "Why: Package lifecycle scripts run code during install—audit provenance and commit lockfiles cleanly.",
        "Watch out: Bloats repos with thousands of files and exposes private credentials."
      ],
      "keySyntax": [
        "{",
        "\"name\": \"webcraft-api\",",
        "\"type\": \"module\","
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of NPM, `package.json`, `package-lock.json` & Reproducible Builds.",
          "answer": "`npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`."
        },
        {
          "prompt": "Fix this mistake: `Committing node_modules/ and .env into Git repositories.`",
          "answer": "Commit `package.json` + `package-lock.json`; gitignore `.env` and `node_modules/`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `NPM, `package.json`, `package-lock.json` & Reproducible Builds`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or comm",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `npm ci` installs exact reproducible trees from lockfiles cleanly in CI pipelines without altering versions or committing `node_modules`. (Package lifecycle scripts run code during install—audit provenance and commit lockfiles cleanly.)"
    }
  },
  {
    "id": "m23-l03",
    "moduleId": "m23",
    "order": 3,
    "title": "ES Modules (`import`/`export`) vs CommonJS (`require`)",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l02"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "es"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Node supports legacy CommonJS (`require` / `.cjs`) alongside standardized ES Modules (`import` / `export` / `.mjs` or `\"type\": \"module\"`).",
    "definition": "ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly.",
    "whyItExists": "Pick one consistent module mode per project to avoid interop headaches.",
    "syntax": {
      "code": "import process from 'node:process';\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log('Validated port:', port);",
      "language": "javascript",
      "highlights": [
        "ES Modules (`import`/`export`) vs CommonJS (`require`)"
      ]
    },
    "lineByLine": [
      {
        "line": "import process from 'node:process';",
        "explanation": "Executes or declares `import process from 'node:process';` as part of `ES Modules (`import`/`export`) vs CommonJS (`require`)`."
      },
      {
        "line": "const port = Number(process.env.PORT ?? 3000);",
        "explanation": "Executes or declares `const port = Number(process.env.PORT ?? 3000);` as part of `ES Modules (`import`/`export`) vs CommonJS (`require`)`."
      },
      {
        "line": "console.log('Validated port:', port);",
        "explanation": "Executes or declares `console.log('Validated port:', port);` as part of `ES Modules (`import`/`export`) vs CommonJS (`require`)`."
      }
    ],
    "whenAndWhere": [
      "Use ES Modules (`import`/`export`) vs CommonJS (`require`) when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing ES Modules (`import`/`export`) vs CommonJS (`require`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `ES Modules (`import`/`export`) vs CommonJS (`require`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>ESM: <code>import { readFile } from 'node:fs/promises'</code> (explicit standard).</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "import process from 'node:process';\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log('Validated port:', port);",
      "description": "Modify the code tabs to observe how `ES Modules (`import`/`export`) vs CommonJS (`require`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "ES Modules (`import`/`export`) vs CommonJS (`require`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built ES Modules (`import`/`export`) vs CommonJS (`require`)",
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
        "wrongCode": "const x = process.env.PORT; // blindly copying secret env vars into client bundles!",
        "whyItFails": "Any build-time client variable (e.g., `VITE_*`) becomes visible in public JavaScript.",
        "correctedCode": "Keep private keys strictly on backend runtime environments."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: ES Modules (`import`/`export`) vs CommonJS (`require`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for ES Modules (`import`/`export`) vs CommonJS (`require`) inside the starter workspace.",
          "hints": [
            "Recall the core role of ES Modules (`import`/`export`) vs CommonJS (`require`): ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly.",
            "Check the syntax key tokens: ES Modules (`import`/`export`) vs CommonJS (`require`).",
            "Begin with: import process from 'node:process';",
            "Full working snippet:\nimport process from 'node:process';\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log('Validated port:', port);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for ES Modules (`import`/`export`) vs CommonJS (`require`)."
          },
          "solutionSnippet": "import process from 'node:process';\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log('Validated port:', port);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for ES Modules (`import`/`export`) vs CommonJS (`require`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>ESM: <code>import { readFile } from 'node:fs/promises'</code> (explicit standard).</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for ES Modules (`import`/`export`) vs CommonJS (`require`)."
          },
          "solutionSnippet": "import process from 'node:process';\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log('Validated port:', port);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `ES Modules (`import`/`export`) vs CommonJS (`require`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `ES Modules (`import`/`export`) vs CommonJS (`require`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for ES Modules (`import`/`export`) vs CommonJS (`require`)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for ES Modules (`import`/`export`) vs CommonJS (`require`)."
        }
      ],
      "sampleSolution": {
        "html": "<p>ESM: <code>import { readFile } from 'node:fs/promises'</code> (explicit standard).</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "import process from 'node:process';\nconst port = Number(process.env.PORT ?? 3000);\nconsole.log('Validated port:', port);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define ES Modules (`import`/`export`) vs CommonJS (`require`) and state its primary syntax or role.",
          "modelAnswer": "ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why ES Modules (`import`/`export`) vs CommonJS (`require`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Pick one consistent module mode per project to avoid interop headaches. Example: `import process from 'node:process';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `ES Modules (`import`/`export`) vs CommonJS (`require`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is ES Modules (`import`/`export`) vs CommonJS (`require`) in one sentence?",
          "answer": "ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly."
        },
        {
          "question": "What common bug happens with ES Modules (`import`/`export`) vs CommonJS (`require`) and how do you fix it?",
          "answer": "Any build-time client variable (e.g., `VITE_*`) becomes visible in public JavaScript."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly.",
        "Why: Pick one consistent module mode per project to avoid interop headaches.",
        "Watch out: Any build-time client variable (e.g., `VITE_*`) becomes visible in public JavaScript."
      ],
      "keySyntax": [
        "import process from 'node:process';",
        "const port = Number(process.env.PORT ?? 3000);",
        "console.log('Validated port:', port);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of ES Modules (`import`/`export`) vs CommonJS (`require`).",
          "answer": "ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly."
        },
        {
          "prompt": "Fix this mistake: `const x = process.env.PORT; // blindly copying secret env vars into client bundles!`",
          "answer": "Keep private keys strictly on backend runtime environments."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `ES Modules (`import`/`export`) vs CommonJS (`require`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `r"
      ],
      "correctIndex": 3,
      "explanation": "Correct: ESM uses static asynchronous `import`/`export` syntax matching browser modules; CommonJS loads synchronously via `require()`; use `node:` built-in prefixes cleanly. (Pick one consistent module mode per project to avoid interop headaches.)"
    }
  },
  {
    "id": "m23-l04",
    "moduleId": "m23",
    "order": 4,
    "title": "Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l03"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "filesystem"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Always prefer async `fs/promises` in servers and resolve user-controlled filenames safely against canonical directories.",
    "definition": "`path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`.",
    "whyItExists": "Inputs containing `../../etc/passwd` trigger classic Path Traversal file leaks.",
    "syntax": {
      "code": "import { readFile } from 'node:fs/promises';\n// Map allowlisted file IDs server-side rather than trusting req.query.file",
      "language": "javascript",
      "highlights": [
        "Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention"
      ]
    },
    "lineByLine": [
      {
        "line": "import { readFile } from 'node:fs/promises';",
        "explanation": "Executes or declares `import { readFile } from 'node:fs/promises';` as part of `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention`."
      }
    ],
    "whenAndWhere": [
      "Use Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Never pass unsanitized URL filenames directly to <code>readFile()</code>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "import { readFile } from 'node:fs/promises';\n// Map allowlisted file IDs server-side rather than trusting req.query.file",
      "description": "Modify the code tabs to observe how `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention",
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
        "wrongCode": "await readFile(path.join('./uploads', req.query.name));",
        "whyItFails": "`name=../../.env` escapes `./uploads`.",
        "correctedCode": "Generate UUID filenames server-side and map fixed IDs to storage paths cleanly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention inside the starter workspace.",
          "hints": [
            "Recall the core role of Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention: `path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`.",
            "Check the syntax key tokens: Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention.",
            "Begin with: import { readFile } from 'node:fs/promises';",
            "Full working snippet:\nimport { readFile } from 'node:fs/promises';\n// Map allowlisted file IDs server-side rather than trusting req.query.file"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention."
          },
          "solutionSnippet": "import { readFile } from 'node:fs/promises';\n// Map allowlisted file IDs server-side rather than trusting req.query.file"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Never pass unsanitized URL filenames directly to <code>readFile()</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention."
          },
          "solutionSnippet": "import { readFile } from 'node:fs/promises';\n// Map allowlisted file IDs server-side rather than trusting req.query.file"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention."
        }
      ],
      "sampleSolution": {
        "html": "<p>Never pass unsanitized URL filenames directly to <code>readFile()</code>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "import { readFile } from 'node:fs/promises';\n// Map allowlisted file IDs server-side rather than trusting req.query.file"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention and state its primary syntax or role.",
          "modelAnswer": "`path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`."
        },
        {
          "marks": 5,
          "question": "Explain why Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Inputs containing `../../etc/passwd` trigger classic Path Traversal file leaks. Example: `import { readFile } from 'node:fs/promises';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention in one sentence?",
          "answer": "`path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`."
        },
        {
          "question": "What common bug happens with Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention and how do you fix it?",
          "answer": "`name=../../.env` escapes `./uploads`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`.",
        "Why: Inputs containing `../../etc/passwd` trigger classic Path Traversal file leaks.",
        "Watch out: `name=../../.env` escapes `./uploads`."
      ],
      "keySyntax": [
        "import { readFile } from 'node:fs/promises';",
        "// Map allowlisted file IDs server-side rather than trusting req.query.file"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention.",
          "answer": "`path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`."
        },
        {
          "prompt": "Fix this mistake: `await readFile(path.join('./uploads', req.query.name));`",
          "answer": "Generate UUID filenames server-side and map fixed IDs to storage paths cleanly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention`?",
      "options": [
        "`path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relat",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `path.join`/`path.resolve` construct portable paths; `new URL('./data.json', import.meta.url)` locates module-relative files cleanly; never pass raw user strings straight into `readFile`. (Inputs containing `../../etc/passwd` trigger classic Path Traversal file leaks.)"
    }
  },
  {
    "id": "m23-l05",
    "moduleId": "m23",
    "order": 5,
    "title": "Processes, `EventEmitter` & Graceful Shutdown",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l04"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "processes,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`EventEmitter` decouples domain producers/subscribers while `SIGTERM` handlers drain active HTTP connections cleanly on deploys.",
    "definition": "`bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O.",
    "whyItExists": "Note `spawn(cmd, args)` with fixed executable & array arguments prevents OS command injection unlike shell strings.",
    "syntax": {
      "code": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('error', e => console.error(e.message));",
      "language": "javascript",
      "highlights": [
        "Processes, `EventEmitter` & Graceful Shutdown"
      ]
    },
    "lineByLine": [
      {
        "line": "import { EventEmitter } from 'node:events';",
        "explanation": "Executes or declares `import { EventEmitter } from 'node:events';` as part of `Processes, `EventEmitter` & Graceful Shutdown`."
      },
      {
        "line": "const bus = new EventEmitter();",
        "explanation": "Executes or declares `const bus = new EventEmitter();` as part of `Processes, `EventEmitter` & Graceful Shutdown`."
      },
      {
        "line": "bus.on('error', e => console.error(e.message));",
        "explanation": "Executes or declares `bus.on('error', e => console.error(e.message));` as part of `Processes, `EventEmitter` & Graceful Shutdown`."
      }
    ],
    "whenAndWhere": [
      "Use Processes, `EventEmitter` & Graceful Shutdown when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Processes, `EventEmitter` & Graceful Shutdown for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Processes, `EventEmitter` & Graceful Shutdown` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Graceful shutdown stops new requests, finishes inflight writes, and closes DB pools.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('error', e => console.error(e.message));",
      "description": "Modify the code tabs to observe how `Processes, `EventEmitter` & Graceful Shutdown` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Processes, `EventEmitter` & Graceful Shutdown",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Processes, `EventEmitter` & Graceful Shutdown",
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
        "wrongCode": "exec('ping ' + req.query.host); // OS command injection!",
        "whyItFails": "Adding `; rm -rf /` inside `host` runs arbitrary shell commands.",
        "correctedCode": "Use `execFile`/`spawn` with `shell: false` and strict input validation."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Processes, `EventEmitter` & Graceful Shutdown -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Processes, `EventEmitter` & Graceful Shutdown inside the starter workspace.",
          "hints": [
            "Recall the core role of Processes, `EventEmitter` & Graceful Shutdown: `bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O.",
            "Check the syntax key tokens: Processes, `EventEmitter` & Graceful Shutdown.",
            "Begin with: import { EventEmitter } from 'node:events';",
            "Full working snippet:\nimport { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('error', e => console.error(e.message));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Processes, `EventEmitter` & Graceful Shutdown."
          },
          "solutionSnippet": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('error', e => console.error(e.message));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Processes, `EventEmitter` & Graceful Shutdown and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Graceful shutdown stops new requests, finishes inflight writes, and closes DB pools.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Processes, `EventEmitter` & Graceful Shutdown."
          },
          "solutionSnippet": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('error', e => console.error(e.message));"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Processes, `EventEmitter` & Graceful Shutdown` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Processes, `EventEmitter` & Graceful Shutdown` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Processes, `EventEmitter` & Graceful Shutdown."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Processes, `EventEmitter` & Graceful Shutdown."
        }
      ],
      "sampleSolution": {
        "html": "<p>Graceful shutdown stops new requests, finishes inflight writes, and closes DB pools.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "import { EventEmitter } from 'node:events';\nconst bus = new EventEmitter();\nbus.on('error', e => console.error(e.message));"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Processes, `EventEmitter` & Graceful Shutdown and state its primary syntax or role.",
          "modelAnswer": "`bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O."
        },
        {
          "marks": 5,
          "question": "Explain why Processes, `EventEmitter` & Graceful Shutdown exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Note `spawn(cmd, args)` with fixed executable & array arguments prevents OS command injection unlike shell strings. Example: `import { EventEmitter } from 'node:events';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Processes, `EventEmitter` & Graceful Shutdown` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Processes, `EventEmitter` & Graceful Shutdown in one sentence?",
          "answer": "`bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O."
        },
        {
          "question": "What common bug happens with Processes, `EventEmitter` & Graceful Shutdown and how do you fix it?",
          "answer": "Adding `; rm -rf /` inside `host` runs arbitrary shell commands."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O.",
        "Why: Note `spawn(cmd, args)` with fixed executable & array arguments prevents OS command injection unlike shell strings.",
        "Watch out: Adding `; rm -rf /` inside `host` runs arbitrary shell commands."
      ],
      "keySyntax": [
        "import { EventEmitter } from 'node:events';",
        "const bus = new EventEmitter();",
        "bus.on('error', e => console.error(e.message));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Processes, `EventEmitter` & Graceful Shutdown.",
          "answer": "`bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O."
        },
        {
          "prompt": "Fix this mistake: `exec('ping ' + req.query.host); // OS command injection!`",
          "answer": "Use `execFile`/`spawn` with `shell: false` and strict input validation."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Processes, `EventEmitter` & Graceful Shutdown`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent un",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `bus.on` / `bus.once` / `bus.emit` invoke listeners synchronously; handle `'error'` events explicitly to prevent uncaught crashes; set `process.exitCode` cleanly rather than truncating I/O. (Note `spawn(cmd, args)` with fixed executable & array arguments prevents OS command injection unlike shell strings.)"
    }
  },
  {
    "id": "m23-l06",
    "moduleId": "m23",
    "order": 6,
    "title": "Buffers, Streams, Backpressure & `pipeline()`",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l05"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "buffers,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Loading a 2 GB video upload into memory with `readFile` crashes servers—Streams transfer bounded chunks respecting consumer Backpressure.",
    "definition": "`Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`).",
    "whyItExists": "Prevent unbounded request body buffering by capping byte limits explicitly.",
    "syntax": {
      "code": "import { pipeline } from 'node:stream/promises';\n// await pipeline(reqStream, transformStream, resStream);",
      "language": "javascript",
      "highlights": [
        "Buffers, Streams, Backpressure & `pipeline()`"
      ]
    },
    "lineByLine": [
      {
        "line": "import { pipeline } from 'node:stream/promises';",
        "explanation": "Executes or declares `import { pipeline } from 'node:stream/promises';` as part of `Buffers, Streams, Backpressure & `pipeline()``."
      }
    ],
    "whenAndWhere": [
      "Use Buffers, Streams, Backpressure & `pipeline()` when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Buffers, Streams, Backpressure & `pipeline()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Buffers, Streams, Backpressure & `pipeline()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>Readable source -> Transform -> Writable sink (backpressure pauses fast upstream)</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "import { pipeline } from 'node:stream/promises';\n// await pipeline(reqStream, transformStream, resStream);",
      "description": "Modify the code tabs to observe how `Buffers, Streams, Backpressure & `pipeline()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Buffers, Streams, Backpressure & `pipeline()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Buffers, Streams, Backpressure & `pipeline()`",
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
        "wrongCode": "req.on('data', chunk => { hugeString += chunk; }); // unbounded upload!",
        "whyItFails": "Attackers stream 10 GB payloads exhausting Node RAM (`OOM`).",
        "correctedCode": "Track byte counts and reject payloads exceeding `limit` (HTTP 413 Payload Too Large)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Buffers, Streams, Backpressure & `pipeline()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Buffers, Streams, Backpressure & `pipeline()` inside the starter workspace.",
          "hints": [
            "Recall the core role of Buffers, Streams, Backpressure & `pipeline()`: `Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`).",
            "Check the syntax key tokens: Buffers, Streams, Backpressure & `pipeline()`.",
            "Begin with: import { pipeline } from 'node:stream/promises';",
            "Full working snippet:\nimport { pipeline } from 'node:stream/promises';\n// await pipeline(reqStream, transformStream, resStream);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for Buffers, Streams, Backpressure & `pipeline()`."
          },
          "solutionSnippet": "import { pipeline } from 'node:stream/promises';\n// await pipeline(reqStream, transformStream, resStream);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Buffers, Streams, Backpressure & `pipeline()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>Readable source -> Transform -> Writable sink (backpressure pauses fast upstream)</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for Buffers, Streams, Backpressure & `pipeline()`."
          },
          "solutionSnippet": "import { pipeline } from 'node:stream/promises';\n// await pipeline(reqStream, transformStream, resStream);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Buffers, Streams, Backpressure & `pipeline()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Buffers, Streams, Backpressure & `pipeline()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for Buffers, Streams, Backpressure & `pipeline()`."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for Buffers, Streams, Backpressure & `pipeline()`."
        }
      ],
      "sampleSolution": {
        "html": "<pre>Readable source -> Transform -> Writable sink (backpressure pauses fast upstream)</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "import { pipeline } from 'node:stream/promises';\n// await pipeline(reqStream, transformStream, resStream);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Buffers, Streams, Backpressure & `pipeline()` and state its primary syntax or role.",
          "modelAnswer": "`Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`)."
        },
        {
          "marks": 5,
          "question": "Explain why Buffers, Streams, Backpressure & `pipeline()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Prevent unbounded request body buffering by capping byte limits explicitly. Example: `import { pipeline } from 'node:stream/promises';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Buffers, Streams, Backpressure & `pipeline()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Buffers, Streams, Backpressure & `pipeline()` in one sentence?",
          "answer": "`Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`)."
        },
        {
          "question": "What common bug happens with Buffers, Streams, Backpressure & `pipeline()` and how do you fix it?",
          "answer": "Attackers stream 10 GB payloads exhausting Node RAM (`OOM`)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`).",
        "Why: Prevent unbounded request body buffering by capping byte limits explicitly.",
        "Watch out: Attackers stream 10 GB payloads exhausting Node RAM (`OOM`)."
      ],
      "keySyntax": [
        "import { pipeline } from 'node:stream/promises';",
        "// await pipeline(reqStream, transformStream, resStream);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Buffers, Streams, Backpressure & `pipeline()`.",
          "answer": "`Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`)."
        },
        {
          "prompt": "Fix this mistake: `req.on('data', chunk => { hugeString += chunk; }); // unbounded upload!`",
          "answer": "Track byte counts and reject payloads exceeding `limit` (HTTP 413 Payload Too Large)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Buffers, Streams, Backpressure & `pipeline()``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, t",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `Buffer` wraps raw binary bytes; Readable/Writable/Transform streams chunk data; `stream/promises` `pipeline(src, tx, dst)` propagates errors cleanly and slows fast producers (`write() === false` -> `'drain'`). (Prevent unbounded request body buffering by capping byte limits explicitly.)"
    }
  },
  {
    "id": "m23-l07",
    "moduleId": "m23",
    "order": 7,
    "title": "Native `node:http` Servers & Automated `node:test` Suites",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l06"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "native"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Build a clean dependency-free HTTP server separating server factory creation from port listening so tests spin ephemeral ports cleanly.",
    "definition": "`createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`.",
    "whyItExists": "Always `return` immediately after sending responses so later fallback code doesn't write headers twice (`ERR_HTTP_HEADERS_SENT`).",
    "syntax": {
      "code": "import { createServer } from 'node:http';\nexport const buildServer = () => createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});",
      "language": "javascript",
      "highlights": [
        "Native `node:http` Servers & Automated `node:test` Suites"
      ]
    },
    "lineByLine": [
      {
        "line": "import { createServer } from 'node:http';",
        "explanation": "Executes or declares `import { createServer } from 'node:http';` as part of `Native `node:http` Servers & Automated `node:test` Suites`."
      },
      {
        "line": "export const buildServer = () => createServer((req, res) => {",
        "explanation": "Executes or declares `export const buildServer = () => createServer((req, ` as part of `Native `node:http` Servers & Automated `node:test` Suites`."
      },
      {
        "line": "res.writeHead(200, { 'Content-Type': 'application/json' });",
        "explanation": "Executes or declares `res.writeHead(200, { 'Content-Type': 'application/js` as part of `Native `node:http` Servers & Automated `node:test` Suites`."
      },
      {
        "line": "res.end(JSON.stringify({ ok: true }));",
        "explanation": "Executes or declares `res.end(JSON.stringify({ ok: true }));` as part of `Native `node:http` Servers & Automated `node:test` Suites`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `Native `node:http` Servers & Automated `node:test` Suites`."
      }
    ],
    "whenAndWhere": [
      "Use Native `node:http` Servers & Automated `node:test` Suites when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Native `node:http` Servers & Automated `node:test` Suites for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Native `node:http` Servers & Automated `node:test` Suites` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Run native tests fast with zero third-party deps: <code>node --test server.test.mjs</code>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "import { createServer } from 'node:http';\nexport const buildServer = () => createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});",
      "description": "Modify the code tabs to observe how `Native `node:http` Servers & Automated `node:test` Suites` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Native `node:http` Servers & Automated `node:test` Suites",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Native `node:http` Servers & Automated `node:test` Suites",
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
        "wrongCode": "if (!ok) res.status(400).end(); res.json({ data }); // forgot return!",
        "whyItFails": "Tries to write two HTTP responses for one request, crashing handler.",
        "correctedCode": "Add `return` on every terminal response branch."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Native `node:http` Servers & Automated `node:test` Suites -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Native `node:http` Servers & Automated `node:test` Suites inside the starter workspace.",
          "hints": [
            "Recall the core role of Native `node:http` Servers & Automated `node:test` Suites: `createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`.",
            "Check the syntax key tokens: Native `node:http` Servers & Automated `node:test` Suites.",
            "Begin with: import { createServer } from 'node:http';",
            "Full working snippet:\nimport { createServer } from 'node:http';\nexport const buildServer = () => createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Native `node:http` Servers & Automated `node:test` Suites."
          },
          "solutionSnippet": "import { createServer } from 'node:http';\nexport const buildServer = () => createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Native `node:http` Servers & Automated `node:test` Suites and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Run native tests fast with zero third-party deps: <code>node --test server.test.mjs</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Native `node:http` Servers & Automated `node:test` Suites."
          },
          "solutionSnippet": "import { createServer } from 'node:http';\nexport const buildServer = () => createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Native `node:http` Servers & Automated `node:test` Suites` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Native `node:http` Servers & Automated `node:test` Suites` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Native `node:http` Servers & Automated `node:test` Suites."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Native `node:http` Servers & Automated `node:test` Suites."
        }
      ],
      "sampleSolution": {
        "html": "<p>Run native tests fast with zero third-party deps: <code>node --test server.test.mjs</code>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "import { createServer } from 'node:http';\nexport const buildServer = () => createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ ok: true }));\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Native `node:http` Servers & Automated `node:test` Suites and state its primary syntax or role.",
          "modelAnswer": "`createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`."
        },
        {
          "marks": 5,
          "question": "Explain why Native `node:http` Servers & Automated `node:test` Suites exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Always `return` immediately after sending responses so later fallback code doesn't write headers twice (`ERR_HTTP_HEADERS_SENT`). Example: `import { createServer } from 'node:http';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Native `node:http` Servers & Automated `node:test` Suites` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Native `node:http` Servers & Automated `node:test` Suites in one sentence?",
          "answer": "`createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`."
        },
        {
          "question": "What common bug happens with Native `node:http` Servers & Automated `node:test` Suites and how do you fix it?",
          "answer": "Tries to write two HTTP responses for one request, crashing handler."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`.",
        "Why: Always `return` immediately after sending responses so later fallback code doesn't write headers twice (`ERR_HTTP_HEADERS_SENT`).",
        "Watch out: Tries to write two HTTP responses for one request, crashing handler."
      ],
      "keySyntax": [
        "import { createServer } from 'node:http';",
        "export const buildServer = () => createServer((req, res) => {",
        "res.writeHead(200, { 'Content-Type': 'application/json' });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Native `node:http` Servers & Automated `node:test` Suites.",
          "answer": "`createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`."
        },
        {
          "prompt": "Fix this mistake: `if (!ok) res.status(400).end(); res.json({ data }); // forgot return!`",
          "answer": "Add `return` on every terminal response branch."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Native `node:http` Servers & Automated `node:test` Suites`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/header"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `createServer((req, res) => ...)` parses pathname/method, enforces request size caps, writes explicit status/headers, and terminates responses cleanly—tested end-to-end with `node:test` + `assert/strict`. (Always `return` immediately after sending responses so later fallback code doesn't write headers twice (`ERR_HTTP_HEADERS_SENT`).)"
    }
  },
  {
    "id": "m23-l08",
    "moduleId": "m23",
    "order": 8,
    "title": "Express.js 5 Routing, Ordered Middleware & Error Boundaries",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l07"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "express.js"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Express chains middleware functions linearly: body parsers (`express.json({ limit: '8kb' })`) -> auth -> validation -> routes -> 4-arg error boundary.",
    "definition": "Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients.",
    "whyItExists": "Placing routes BEFORE `express.json()` leaves `req.body` `undefined`!",
    "syntax": {
      "code": "app.use(express.json({ limit: '8kb' }));\napp.post('/api/courses', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });\n  return res.status(201).json({ name: name.trim() });\n});",
      "language": "javascript",
      "highlights": [
        "Express.js 5 Routing, Ordered Middleware & Error Boundaries"
      ]
    },
    "lineByLine": [
      {
        "line": "app.use(express.json({ limit: '8kb' }));",
        "explanation": "Executes or declares `app.use(express.json({ limit: '8kb' }));` as part of `Express.js 5 Routing, Ordered Middleware & Error Boundaries`."
      },
      {
        "line": "app.post('/api/courses', (req, res) => {",
        "explanation": "Executes or declares `app.post('/api/courses', (req, res) => {` as part of `Express.js 5 Routing, Ordered Middleware & Error Boundaries`."
      },
      {
        "line": "const name = req.body?.name;",
        "explanation": "Executes or declares `const name = req.body?.name;` as part of `Express.js 5 Routing, Ordered Middleware & Error Boundaries`."
      },
      {
        "line": "if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });",
        "explanation": "Executes or declares `if (typeof name !== 'string' || !name.trim()) return` as part of `Express.js 5 Routing, Ordered Middleware & Error Boundaries`."
      },
      {
        "line": "return res.status(201).json({ name: name.trim() });",
        "explanation": "Executes or declares `return res.status(201).json({ name: name.trim() });` as part of `Express.js 5 Routing, Ordered Middleware & Error Boundaries`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `Express.js 5 Routing, Ordered Middleware & Error Boundaries`."
      }
    ],
    "whenAndWhere": [
      "Use Express.js 5 Routing, Ordered Middleware & Error Boundaries when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Express.js 5 Routing, Ordered Middleware & Error Boundaries for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Express.js 5 Routing, Ordered Middleware & Error Boundaries` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>Request -> express.json({limit:'8kb'}) -> Auth -> Route Handler -> Error Boundary</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "app.use(express.json({ limit: '8kb' }));\napp.post('/api/courses', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });\n  return res.status(201).json({ name: name.trim() });\n});",
      "description": "Modify the code tabs to observe how `Express.js 5 Routing, Ordered Middleware & Error Boundaries` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Express.js 5 Routing, Ordered Middleware & Error Boundaries",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Express.js 5 Routing, Ordered Middleware & Error Boundaries",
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
        "wrongCode": "app.use((err, req, res, next) => res.status(500).json(err.stack));",
        "whyItFails": "Exposes internal file paths, SQL tables, and software versions to attackers.",
        "correctedCode": "Return generic safe error messages to clients while logging details server-side."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Express.js 5 Routing, Ordered Middleware & Error Boundaries -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Express.js 5 Routing, Ordered Middleware & Error Boundaries inside the starter workspace.",
          "hints": [
            "Recall the core role of Express.js 5 Routing, Ordered Middleware & Error Boundaries: Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients.",
            "Check the syntax key tokens: Express.js 5 Routing, Ordered Middleware & Error Boundaries.",
            "Begin with: app.use(express.json({ limit: '8kb' }));",
            "Full working snippet:\napp.use(express.json({ limit: '8kb' }));\napp.post('/api/courses', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });\n  return res.status(201).json({ name: name.trim() });\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for Express.js 5 Routing, Ordered Middleware & Error Boundaries."
          },
          "solutionSnippet": "app.use(express.json({ limit: '8kb' }));\napp.post('/api/courses', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });\n  return res.status(201).json({ name: name.trim() });\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Express.js 5 Routing, Ordered Middleware & Error Boundaries and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>Request -> express.json({limit:'8kb'}) -> Auth -> Route Handler -> Error Boundary</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for Express.js 5 Routing, Ordered Middleware & Error Boundaries."
          },
          "solutionSnippet": "app.use(express.json({ limit: '8kb' }));\napp.post('/api/courses', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });\n  return res.status(201).json({ name: name.trim() });\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Express.js 5 Routing, Ordered Middleware & Error Boundaries` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Express.js 5 Routing, Ordered Middleware & Error Boundaries` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for Express.js 5 Routing, Ordered Middleware & Error Boundaries."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for Express.js 5 Routing, Ordered Middleware & Error Boundaries."
        }
      ],
      "sampleSolution": {
        "html": "<pre>Request -> express.json({limit:'8kb'}) -> Auth -> Route Handler -> Error Boundary</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "app.use(express.json({ limit: '8kb' }));\napp.post('/api/courses', (req, res) => {\n  const name = req.body?.name;\n  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'Invalid' });\n  return res.status(201).json({ name: name.trim() });\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Express.js 5 Routing, Ordered Middleware & Error Boundaries and state its primary syntax or role.",
          "modelAnswer": "Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients."
        },
        {
          "marks": 5,
          "question": "Explain why Express.js 5 Routing, Ordered Middleware & Error Boundaries exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Placing routes BEFORE `express.json()` leaves `req.body` `undefined`! Example: `app.use(express.json({ limit: '8kb' }));`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Express.js 5 Routing, Ordered Middleware & Error Boundaries` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Express.js 5 Routing, Ordered Middleware & Error Boundaries in one sentence?",
          "answer": "Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients."
        },
        {
          "question": "What common bug happens with Express.js 5 Routing, Ordered Middleware & Error Boundaries and how do you fix it?",
          "answer": "Exposes internal file paths, SQL tables, and software versions to attackers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients.",
        "Why: Placing routes BEFORE `express.json()` leaves `req.body` `undefined`!",
        "Watch out: Exposes internal file paths, SQL tables, and software versions to attackers."
      ],
      "keySyntax": [
        "app.use(express.json({ limit: '8kb' }));",
        "app.post('/api/courses', (req, res) => {",
        "const name = req.body?.name;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Express.js 5 Routing, Ordered Middleware & Error Boundaries.",
          "answer": "Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients."
        },
        {
          "prompt": "Fix this mistake: `app.use((err, req, res, next) => res.status(500).json(err.stack));`",
          "answer": "Return generic safe error messages to clients while logging details server-side."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Express.js 5 Routing, Ordered Middleware & Error Boundaries`?",
      "options": [
        "Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Middleware inspects/transforms `req`/`res` and invokes `next()`; Express 5 forwards rejected async handler promises automatically to `(err, req, res, next)` without hiding stack traces to clients. (Placing routes BEFORE `express.json()` leaves `req.body` `undefined`!)"
    }
  },
  {
    "id": "m23-l09",
    "moduleId": "m23",
    "order": 9,
    "title": "REST Contracts, Pagination, HTTP Semantics & Status Codes",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l08"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "rest"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Predictable REST APIs map resource nouns (`/api/courses`) to idempotent HTTP methods (`GET`, `PUT`, `DELETE`) and explicit error contracts.",
    "definition": "Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object.",
    "whyItExists": "Client filters (`?owner=me`) or unguessable UUIDs never replace server-side permission checks.",
    "syntax": {
      "code": "GET /api/courses        -> 200 OK\nPOST /api/courses       -> 201 Created + Location\nPATCH /api/courses/17   -> 200 / 204\nDELETE /api/courses/17  -> 204 No Content",
      "language": "javascript",
      "highlights": [
        "REST Contracts, Pagination, HTTP Semantics & Status Codes"
      ]
    },
    "lineByLine": [
      {
        "line": "GET /api/courses        -> 200 OK",
        "explanation": "Executes or declares `GET /api/courses        -> 200 OK` as part of `REST Contracts, Pagination, HTTP Semantics & Status Codes`."
      },
      {
        "line": "POST /api/courses       -> 201 Created + Location",
        "explanation": "Executes or declares `POST /api/courses       -> 201 Created + Location` as part of `REST Contracts, Pagination, HTTP Semantics & Status Codes`."
      },
      {
        "line": "PATCH /api/courses/17   -> 200 / 204",
        "explanation": "Executes or declares `PATCH /api/courses/17   -> 200 / 204` as part of `REST Contracts, Pagination, HTTP Semantics & Status Codes`."
      },
      {
        "line": "DELETE /api/courses/17  -> 204 No Content",
        "explanation": "Executes or declares `DELETE /api/courses/17  -> 204 No Content` as part of `REST Contracts, Pagination, HTTP Semantics & Status Codes`."
      }
    ],
    "whenAndWhere": [
      "Use REST Contracts, Pagination, HTTP Semantics & Status Codes when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing REST Contracts, Pagination, HTTP Semantics & Status Codes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `REST Contracts, Pagination, HTTP Semantics & Status Codes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>REST endpoints enforce per-object authorization and bounded page sizes (<=100).</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "GET /api/courses        -> 200 OK\nPOST /api/courses       -> 201 Created + Location\nPATCH /api/courses/17   -> 200 / 204\nDELETE /api/courses/17  -> 204 No Content",
      "description": "Modify the code tabs to observe how `REST Contracts, Pagination, HTTP Semantics & Status Codes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "REST Contracts, Pagination, HTTP Semantics & Status Codes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built REST Contracts, Pagination, HTTP Semantics & Status Codes",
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
        "wrongCode": "POST /api/deleteCourseByGet?id=5",
        "whyItFails": "Verbs inside URLs + mutating via GET violates HTTP/REST idempotency and safety.",
        "correctedCode": "Use `DELETE /api/courses/5` with authorization."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: REST Contracts, Pagination, HTTP Semantics & Status Codes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for REST Contracts, Pagination, HTTP Semantics & Status Codes inside the starter workspace.",
          "hints": [
            "Recall the core role of REST Contracts, Pagination, HTTP Semantics & Status Codes: Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object.",
            "Check the syntax key tokens: REST Contracts, Pagination, HTTP Semantics & Status Codes.",
            "Begin with: GET /api/courses        -> 200 OK",
            "Full working snippet:\nGET /api/courses        -> 200 OK\nPOST /api/courses       -> 201 Created + Location\nPATCH /api/courses/17   -> 200 / 204\nDELETE /api/courses/17  -> 204 No Content"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for REST Contracts, Pagination, HTTP Semantics & Status Codes."
          },
          "solutionSnippet": "GET /api/courses        -> 200 OK\nPOST /api/courses       -> 201 Created + Location\nPATCH /api/courses/17   -> 200 / 204\nDELETE /api/courses/17  -> 204 No Content"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for REST Contracts, Pagination, HTTP Semantics & Status Codes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>REST endpoints enforce per-object authorization and bounded page sizes (<=100).</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for REST Contracts, Pagination, HTTP Semantics & Status Codes."
          },
          "solutionSnippet": "GET /api/courses        -> 200 OK\nPOST /api/courses       -> 201 Created + Location\nPATCH /api/courses/17   -> 200 / 204\nDELETE /api/courses/17  -> 204 No Content"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `REST Contracts, Pagination, HTTP Semantics & Status Codes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `REST Contracts, Pagination, HTTP Semantics & Status Codes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for REST Contracts, Pagination, HTTP Semantics & Status Codes."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for REST Contracts, Pagination, HTTP Semantics & Status Codes."
        }
      ],
      "sampleSolution": {
        "html": "<p>REST endpoints enforce per-object authorization and bounded page sizes (<=100).</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "GET /api/courses        -> 200 OK\nPOST /api/courses       -> 201 Created + Location\nPATCH /api/courses/17   -> 200 / 204\nDELETE /api/courses/17  -> 204 No Content"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define REST Contracts, Pagination, HTTP Semantics & Status Codes and state its primary syntax or role.",
          "modelAnswer": "Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object."
        },
        {
          "marks": 5,
          "question": "Explain why REST Contracts, Pagination, HTTP Semantics & Status Codes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Client filters (`?owner=me`) or unguessable UUIDs never replace server-side permission checks. Example: `GET /api/courses        -> 200 OK`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `REST Contracts, Pagination, HTTP Semantics & Status Codes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is REST Contracts, Pagination, HTTP Semantics & Status Codes in one sentence?",
          "answer": "Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object."
        },
        {
          "question": "What common bug happens with REST Contracts, Pagination, HTTP Semantics & Status Codes and how do you fix it?",
          "answer": "Verbs inside URLs + mutating via GET violates HTTP/REST idempotency and safety."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object.",
        "Why: Client filters (`?owner=me`) or unguessable UUIDs never replace server-side permission checks.",
        "Watch out: Verbs inside URLs + mutating via GET violates HTTP/REST idempotency and safety."
      ],
      "keySyntax": [
        "GET /api/courses        -> 200 OK",
        "POST /api/courses       -> 201 Created + Location",
        "PATCH /api/courses/17   -> 200 / 204"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of REST Contracts, Pagination, HTTP Semantics & Status Codes.",
          "answer": "Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object."
        },
        {
          "prompt": "Fix this mistake: `POST /api/deleteCourseByGet?id=5`",
          "answer": "Use `DELETE /api/courses/5` with authorization."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `REST Contracts, Pagination, HTTP Semantics & Status Codes`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Use offset or cursor pagination (with unique tie-breakers and bounded `limit`), ETag/`If-Match` conditional checks (412 Precondition Failed), and strict server ownership authorization on every object. (Client filters (`?owner=me`) or unguessable UUIDs never replace server-side permission checks.)"
    }
  },
  {
    "id": "m23-l10",
    "moduleId": "m23",
    "order": 10,
    "title": "SQL, Relational Design (PostgreSQL), Constraints & Transactions",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l09"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "sql,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Relational tables model entities with normalized foreign keys, check constraints, indexes, parameterized queries (`$1`), and ACID transactions.",
    "definition": "Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible.",
    "whyItExists": "Parameterized values separate SQL grammar from data completely (note dynamic `ORDER BY` columns require an explicit allowlist!).",
    "syntax": {
      "code": "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;",
      "language": "javascript",
      "highlights": [
        "SQL, Relational Design (PostgreSQL), Constraints & Transactions"
      ]
    },
    "lineByLine": [
      {
        "line": "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;",
        "explanation": "Executes or declares `SELECT c.name, a.title FROM course c JOIN assignment` as part of `SQL, Relational Design (PostgreSQL), Constraints & Transactions`."
      }
    ],
    "whenAndWhere": [
      "Use SQL, Relational Design (PostgreSQL), Constraints & Transactions when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing SQL, Relational Design (PostgreSQL), Constraints & Transactions for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `SQL, Relational Design (PostgreSQL), Constraints & Transactions` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Always parameterize values (<code>$1</code>) and use <code>IS NULL</code> rather than <code>= NULL</code>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;",
      "description": "Modify the code tabs to observe how `SQL, Relational Design (PostgreSQL), Constraints & Transactions` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "SQL, Relational Design (PostgreSQL), Constraints & Transactions",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built SQL, Relational Design (PostgreSQL), Constraints & Transactions",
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
        "wrongCode": "pool.query(\"SELECT * FROM users WHERE email = '\" + email + \"'\");",
        "whyItFails": "Concatenating input directly enables trivial SQL injection.",
        "correctedCode": "pool.query('SELECT * FROM users WHERE email = $1', [email]);"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: SQL, Relational Design (PostgreSQL), Constraints & Transactions -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for SQL, Relational Design (PostgreSQL), Constraints & Transactions inside the starter workspace.",
          "hints": [
            "Recall the core role of SQL, Relational Design (PostgreSQL), Constraints & Transactions: Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible.",
            "Check the syntax key tokens: SQL, Relational Design (PostgreSQL), Constraints & Transactions.",
            "Begin with: SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;",
            "Full working snippet:\nSELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for SQL, Relational Design (PostgreSQL), Constraints & Transactions."
          },
          "solutionSnippet": "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for SQL, Relational Design (PostgreSQL), Constraints & Transactions and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Always parameterize values (<code>$1</code>) and use <code>IS NULL</code> rather than <code>= NULL</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for SQL, Relational Design (PostgreSQL), Constraints & Transactions."
          },
          "solutionSnippet": "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `SQL, Relational Design (PostgreSQL), Constraints & Transactions` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `SQL, Relational Design (PostgreSQL), Constraints & Transactions` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for SQL, Relational Design (PostgreSQL), Constraints & Transactions."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for SQL, Relational Design (PostgreSQL), Constraints & Transactions."
        }
      ],
      "sampleSolution": {
        "html": "<p>Always parameterize values (<code>$1</code>) and use <code>IS NULL</code> rather than <code>= NULL</code>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define SQL, Relational Design (PostgreSQL), Constraints & Transactions and state its primary syntax or role.",
          "modelAnswer": "Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible."
        },
        {
          "marks": 5,
          "question": "Explain why SQL, Relational Design (PostgreSQL), Constraints & Transactions exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Parameterized values separate SQL grammar from data completely (note dynamic `ORDER BY` columns require an explicit allowlist!). Example: `SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `SQL, Relational Design (PostgreSQL), Constraints & Transactions` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is SQL, Relational Design (PostgreSQL), Constraints & Transactions in one sentence?",
          "answer": "Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible."
        },
        {
          "question": "What common bug happens with SQL, Relational Design (PostgreSQL), Constraints & Transactions and how do you fix it?",
          "answer": "Concatenating input directly enables trivial SQL injection."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible.",
        "Why: Parameterized values separate SQL grammar from data completely (note dynamic `ORDER BY` columns require an explicit allowlist!).",
        "Watch out: Concatenating input directly enables trivial SQL injection."
      ],
      "keySyntax": [
        "SELECT c.name, a.title FROM course c JOIN assignment a ON a.course_id = c.id WHERE c.id = $1;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of SQL, Relational Design (PostgreSQL), Constraints & Transactions.",
          "answer": "Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible."
        },
        {
          "prompt": "Fix this mistake: `pool.query(\"SELECT * FROM users WHERE email = '\" + email + \"'\");`",
          "answer": "pool.query('SELECT * FROM users WHERE email = $1', [email]);"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `SQL, Relational Design (PostgreSQL), Constraints & Transactions`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Primary keys uniquely identify rows; foreign keys enforce referential integrity; ACID transactions group dependent mutations cleanly (`BEGIN`/`COMMIT`/`ROLLBACK`); `$1` bound parameters make SQL injection impossible. (Parameterized values separate SQL grammar from data completely (note dynamic `ORDER BY` columns require an explicit allowlist!).)"
    }
  },
  {
    "id": "m23-l11",
    "moduleId": "m23",
    "order": 11,
    "title": "Document Databases (MongoDB & Cloud Firestore) & Repositories",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l10"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "document"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Document databases store rich nested records (`JSON`/`BSON`)—choose embedding when bounded and read together, or references/subcollections when growing independently.",
    "definition": "Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays.",
    "whyItExists": "Flexible schemas never mean skipping validation—enforce strict field allowlists (`hasOnly`) in rules/repositories.",
    "syntax": {
      "code": "// Firestore Repository Pattern:\n// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)",
      "language": "javascript",
      "highlights": [
        "Document Databases (MongoDB & Cloud Firestore) & Repositories"
      ]
    },
    "lineByLine": [
      {
        "line": "// Firestore Repository Pattern:",
        "explanation": "Documents `// Firestore Repository Pattern:` as part of `Document Databases (MongoDB & Cloud Firestore) & Repositories`."
      },
      {
        "line": "// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)",
        "explanation": "Documents `// Keep user private state under users/{uid}/subcollecti` as part of `Document Databases (MongoDB & Cloud Firestore) & Repositories`."
      }
    ],
    "whenAndWhere": [
      "Use Document Databases (MongoDB & Cloud Firestore) & Repositories when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Document Databases (MongoDB & Cloud Firestore) & Repositories for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Document Databases (MongoDB & Cloud Firestore) & Repositories` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Firestore isolates private student subcollections cleanly without SQL N+1 loops.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Firestore Repository Pattern:\n// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)",
      "description": "Modify the code tabs to observe how `Document Databases (MongoDB & Cloud Firestore) & Repositories` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Document Databases (MongoDB & Cloud Firestore) & Repositories",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Document Databases (MongoDB & Cloud Firestore) & Repositories",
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
        "wrongCode": "db.collection('items').find(req.body.filter); // direct client query object!",
        "whyItFails": "Permits NoSQL `$ne`/`$gt` operator injection if raw client objects pass into query builders.",
        "correctedCode": "Construct queries strictly from validated scalar values."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Document Databases (MongoDB & Cloud Firestore) & Repositories -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Document Databases (MongoDB & Cloud Firestore) & Repositories inside the starter workspace.",
          "hints": [
            "Recall the core role of Document Databases (MongoDB & Cloud Firestore) & Repositories: Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays.",
            "Check the syntax key tokens: Document Databases (MongoDB & Cloud Firestore) & Repositories.",
            "Begin with: // Firestore Repository Pattern:",
            "Full working snippet:\n// Firestore Repository Pattern:\n// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Document Databases (MongoDB & Cloud Firestore) & Repositories."
          },
          "solutionSnippet": "// Firestore Repository Pattern:\n// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Document Databases (MongoDB & Cloud Firestore) & Repositories and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Firestore isolates private student subcollections cleanly without SQL N+1 loops.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Document Databases (MongoDB & Cloud Firestore) & Repositories."
          },
          "solutionSnippet": "// Firestore Repository Pattern:\n// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Document Databases (MongoDB & Cloud Firestore) & Repositories` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Document Databases (MongoDB & Cloud Firestore) & Repositories` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Document Databases (MongoDB & Cloud Firestore) & Repositories."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Document Databases (MongoDB & Cloud Firestore) & Repositories."
        }
      ],
      "sampleSolution": {
        "html": "<p>Firestore isolates private student subcollections cleanly without SQL N+1 loops.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Firestore Repository Pattern:\n// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Document Databases (MongoDB & Cloud Firestore) & Repositories and state its primary syntax or role.",
          "modelAnswer": "Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays."
        },
        {
          "marks": 5,
          "question": "Explain why Document Databases (MongoDB & Cloud Firestore) & Repositories exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Flexible schemas never mean skipping validation—enforce strict field allowlists (`hasOnly`) in rules/repositories. Example: `// Firestore Repository Pattern:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Document Databases (MongoDB & Cloud Firestore) & Repositories` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Document Databases (MongoDB & Cloud Firestore) & Repositories in one sentence?",
          "answer": "Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays."
        },
        {
          "question": "What common bug happens with Document Databases (MongoDB & Cloud Firestore) & Repositories and how do you fix it?",
          "answer": "Permits NoSQL `$ne`/`$gt` operator injection if raw client objects pass into query builders."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays.",
        "Why: Flexible schemas never mean skipping validation—enforce strict field allowlists (`hasOnly`) in rules/repositories.",
        "Watch out: Permits NoSQL `$ne`/`$gt` operator injection if raw client objects pass into query builders."
      ],
      "keySyntax": [
        "// Firestore Repository Pattern:",
        "// Keep user private state under users/{uid}/subcollection enforced by isOwner(uid)"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Document Databases (MongoDB & Cloud Firestore) & Repositories.",
          "answer": "Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays."
        },
        {
          "prompt": "Fix this mistake: `db.collection('items').find(req.body.filter); // direct client query object!`",
          "answer": "Construct queries strictly from validated scalar values."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Document Databases (MongoDB & Cloud Firestore) & Repositories`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarati"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Cloud Firestore (used in WebCraft Academy!) pairs isolated user subcollections (`users/{uid}/notes`) with declarative security rules and compound indexes; avoid N+1 query loops and unbounded arrays. (Flexible schemas never mean skipping validation—enforce strict field allowlists (`hasOnly`) in rules/repositories.)"
    }
  },
  {
    "id": "m23-l12",
    "moduleId": "m23",
    "order": 12,
    "title": "TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l11"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "typescript"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "TypeScript catches contract mismatches statically during editing—yet notice types are erased at runtime, so still validate network inputs!",
    "definition": "Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`).",
    "whyItExists": "Writing `raw as StudentProfile` does NOT validate runtime fields—it just silences TypeScript!",
    "syntax": {
      "code": "type Result = { ok: true; score: number } | { ok: false; error: string };\nfunction parse(raw: unknown): Result {\n  if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };\n  return { ok: true, score: raw };\n}",
      "language": "javascript",
      "highlights": [
        "TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)"
      ]
    },
    "lineByLine": [
      {
        "line": "type Result = { ok: true; score: number } | { ok: false; error: string };",
        "explanation": "Executes or declares `type Result = { ok: true; score: number } | { ok: fa` as part of `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)`."
      },
      {
        "line": "function parse(raw: unknown): Result {",
        "explanation": "Executes or declares `function parse(raw: unknown): Result {` as part of `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)`."
      },
      {
        "line": "if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };",
        "explanation": "Executes or declares `if (typeof raw !== 'number' || !Number.isFinite(raw)` as part of `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)`."
      },
      {
        "line": "return { ok: true, score: raw };",
        "explanation": "Executes or declares `return { ok: true, score: raw };` as part of `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)`."
      }
    ],
    "whenAndWhere": [
      "Use TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>TypeScript guarantees compile-time contracts; runtime validators verify network boundaries.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "type Result = { ok: true; score: number } | { ok: false; error: string };\nfunction parse(raw: unknown): Result {\n  if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };\n  return { ok: true, score: raw };\n}",
      "description": "Modify the code tabs to observe how `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)",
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
        "wrongCode": "const user = JSON.parse(body) as AdminUser;",
        "whyItFails": "Zero runtime guarantee exists that parsed properties match `AdminUser`.",
        "correctedCode": "Accept `unknown` and validate required fields before narrowing."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) inside the starter workspace.",
          "hints": [
            "Recall the core role of TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier): Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`).",
            "Check the syntax key tokens: TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier).",
            "Begin with: type Result = { ok: true; score: number } | { ok: false; error: string };",
            "Full working snippet:\ntype Result = { ok: true; score: number } | { ok: false; error: string };\nfunction parse(raw: unknown): Result {\n  if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };\n  return { ok: true, score: raw };\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)."
          },
          "solutionSnippet": "type Result = { ok: true; score: number } | { ok: false; error: string };\nfunction parse(raw: unknown): Result {\n  if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };\n  return { ok: true, score: raw };\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>TypeScript guarantees compile-time contracts; runtime validators verify network boundaries.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)."
          },
          "solutionSnippet": "type Result = { ok: true; score: number } | { ok: false; error: string };\nfunction parse(raw: unknown): Result {\n  if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };\n  return { ok: true, score: raw };\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)."
        }
      ],
      "sampleSolution": {
        "html": "<p>TypeScript guarantees compile-time contracts; runtime validators verify network boundaries.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "type Result = { ok: true; score: number } | { ok: false; error: string };\nfunction parse(raw: unknown): Result {\n  if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };\n  return { ok: true, score: raw };\n}"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) and state its primary syntax or role.",
          "modelAnswer": "Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`)."
        },
        {
          "marks": 5,
          "question": "Explain why TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Writing `raw as StudentProfile` does NOT validate runtime fields—it just silences TypeScript! Example: `type Result = { ok: true; score: number } | { ok: false; error: string };`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) in one sentence?",
          "answer": "Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`)."
        },
        {
          "question": "What common bug happens with TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier) and how do you fix it?",
          "answer": "Zero runtime guarantee exists that parsed properties match `AdminUser`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`).",
        "Why: Writing `raw as StudentProfile` does NOT validate runtime fields—it just silences TypeScript!",
        "Watch out: Zero runtime guarantee exists that parsed properties match `AdminUser`."
      ],
      "keySyntax": [
        "type Result = { ok: true; score: number } | { ok: false; error: string };",
        "function parse(raw: unknown): Result {",
        "if (typeof raw !== 'number' || !Number.isFinite(raw)) return { ok: false, error: 'Bad' };"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier).",
          "answer": "Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`)."
        },
        {
          "prompt": "Fix this mistake: `const user = JSON.parse(body) as AdminUser;`",
          "answer": "Accept `unknown` and validate required fields before narrowing."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)`?",
      "options": [
        "Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Prefer `unknown` over `any` for untrusted JSON, narrowing via runtime checks cleanly into discriminated unions (`{ ok: true; value } | { ok: false; error }`). (Writing `raw as StudentProfile` does NOT validate runtime fields—it just silences TypeScript!)"
    }
  },
  {
    "id": "m23-l13",
    "moduleId": "m23",
    "order": 13,
    "title": "React Component Architecture, State Immutability & Hooks (Ch 57.2)",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l12"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "react"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "React renders UI declaratively as a pure function of props and immutable state (`useState`, `useEffect`), using frameworks only where interactive state complexity pays off.",
    "definition": "Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup.",
    "whyItExists": "Using array index `key={i}` breaks input/focus identity when lists reorder or delete.",
    "syntax": {
      "code": "// React pattern:\n// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));",
      "language": "javascript",
      "highlights": [
        "React Component Architecture, State Immutability & Hooks (Ch 57.2)"
      ]
    },
    "lineByLine": [
      {
        "line": "// React pattern:",
        "explanation": "Documents `// React pattern:` as part of `React Component Architecture, State Immutability & Hooks (Ch 57.2)`."
      },
      {
        "line": "// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));",
        "explanation": "Documents `// setNotes(prev => prev.map(n => n.id === id ? { ...n, ` as part of `React Component Architecture, State Immutability & Hooks (Ch 57.2)`."
      }
    ],
    "whenAndWhere": [
      "Use React Component Architecture, State Immutability & Hooks (Ch 57.2) when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing React Component Architecture, State Immutability & Hooks (Ch 57.2) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `React Component Architecture, State Immutability & Hooks (Ch 57.2)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>JSX auto-escapes string interpolation cleanly—avoid <code>dangerouslySetInnerHTML</code>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// React pattern:\n// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));",
      "description": "Modify the code tabs to observe how `React Component Architecture, State Immutability & Hooks (Ch 57.2)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "React Component Architecture, State Immutability & Hooks (Ch 57.2)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built React Component Architecture, State Immutability & Hooks (Ch 57.2)",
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
        "wrongCode": "items.push(newItem); setItems(items); // mutating state array in place!",
        "whyItFails": "Same array reference fails `Object.is` check, skipping React re-render.",
        "correctedCode": "Always allocate new arrays/objects cleanly on updates."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: React Component Architecture, State Immutability & Hooks (Ch 57.2) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for React Component Architecture, State Immutability & Hooks (Ch 57.2) inside the starter workspace.",
          "hints": [
            "Recall the core role of React Component Architecture, State Immutability & Hooks (Ch 57.2): Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup.",
            "Check the syntax key tokens: React Component Architecture, State Immutability & Hooks (Ch 57.2).",
            "Begin with: // React pattern:",
            "Full working snippet:\n// React pattern:\n// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for React Component Architecture, State Immutability & Hooks (Ch 57.2)."
          },
          "solutionSnippet": "// React pattern:\n// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for React Component Architecture, State Immutability & Hooks (Ch 57.2) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>JSX auto-escapes string interpolation cleanly—avoid <code>dangerouslySetInnerHTML</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for React Component Architecture, State Immutability & Hooks (Ch 57.2)."
          },
          "solutionSnippet": "// React pattern:\n// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `React Component Architecture, State Immutability & Hooks (Ch 57.2)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `React Component Architecture, State Immutability & Hooks (Ch 57.2)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for React Component Architecture, State Immutability & Hooks (Ch 57.2)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for React Component Architecture, State Immutability & Hooks (Ch 57.2)."
        }
      ],
      "sampleSolution": {
        "html": "<p>JSX auto-escapes string interpolation cleanly—avoid <code>dangerouslySetInnerHTML</code>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// React pattern:\n// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define React Component Architecture, State Immutability & Hooks (Ch 57.2) and state its primary syntax or role.",
          "modelAnswer": "Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup."
        },
        {
          "marks": 5,
          "question": "Explain why React Component Architecture, State Immutability & Hooks (Ch 57.2) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using array index `key={i}` breaks input/focus identity when lists reorder or delete. Example: `// React pattern:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `React Component Architecture, State Immutability & Hooks (Ch 57.2)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is React Component Architecture, State Immutability & Hooks (Ch 57.2) in one sentence?",
          "answer": "Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup."
        },
        {
          "question": "What common bug happens with React Component Architecture, State Immutability & Hooks (Ch 57.2) and how do you fix it?",
          "answer": "Same array reference fails `Object.is` check, skipping React re-render."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup.",
        "Why: Using array index `key={i}` breaks input/focus identity when lists reorder or delete.",
        "Watch out: Same array reference fails `Object.is` check, skipping React re-render."
      ],
      "keySyntax": [
        "// React pattern:",
        "// setNotes(prev => prev.map(n => n.id === id ? { ...n, pinned: true } : n));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of React Component Architecture, State Immutability & Hooks (Ch 57.2).",
          "answer": "Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup."
        },
        {
          "prompt": "Fix this mistake: `items.push(newItem); setItems(items); // mutating state array in place!`",
          "answer": "Always allocate new arrays/objects cleanly on updates."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `React Component Architecture, State Immutability & Hooks (Ch 57.2)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Components update state immutably (`setItems(old => [...old, item])`) with stable database ID `key` props; reserve `useEffect` strictly for external system sync with cleanup. (Using array index `key={i}` breaks input/focus identity when lists reorder or delete.)"
    }
  },
  {
    "id": "m23-l14",
    "moduleId": "m23",
    "order": 14,
    "title": "Application Architecture, Sessions, JWT & Authorization (Ch 58)",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l13"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "application"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Authentication proves who you are; Authorization decides whether you own or may touch a specific resource.",
    "definition": "Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE).",
    "whyItExists": "Remember: hash user passwords strictly with slow salted `Argon2id` or `bcrypt`, never plain `SHA-256`.",
    "syntax": {
      "code": "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud",
      "language": "javascript",
      "highlights": [
        "Application Architecture, Sessions, JWT & Authorization (Ch 58)"
      ]
    },
    "lineByLine": [
      {
        "line": "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud",
        "explanation": "Documents `// Verified JWT checks: signature + expected alg (reject` as part of `Application Architecture, Sessions, JWT & Authorization (Ch 58)`."
      }
    ],
    "whenAndWhere": [
      "Use Application Architecture, Sessions, JWT & Authorization (Ch 58) when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Application Architecture, Sessions, JWT & Authorization (Ch 58) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Application Architecture, Sessions, JWT & Authorization (Ch 58)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>Login -> Verify Hash -> Issue Signed Token / Cookie -> Server Checks Object Ownership</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud",
      "description": "Modify the code tabs to observe how `Application Architecture, Sessions, JWT & Authorization (Ch 58)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Application Architecture, Sessions, JWT & Authorization (Ch 58)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Application Architecture, Sessions, JWT & Authorization (Ch 58)",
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
        "wrongCode": "if (req.body.role === 'admin') allowAdmin();",
        "whyItFails": "Clients forge request body flags trivially.",
        "correctedCode": "Enforce `request.auth.token.admin === true` via verified Firebase Auth custom claims!"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Application Architecture, Sessions, JWT & Authorization (Ch 58) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Application Architecture, Sessions, JWT & Authorization (Ch 58) inside the starter workspace.",
          "hints": [
            "Recall the core role of Application Architecture, Sessions, JWT & Authorization (Ch 58): Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE).",
            "Check the syntax key tokens: Application Architecture, Sessions, JWT & Authorization (Ch 58).",
            "Begin with: // Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud",
            "Full working snippet:\n// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for Application Architecture, Sessions, JWT & Authorization (Ch 58)."
          },
          "solutionSnippet": "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Application Architecture, Sessions, JWT & Authorization (Ch 58) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>Login -> Verify Hash -> Issue Signed Token / Cookie -> Server Checks Object Ownership</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for Application Architecture, Sessions, JWT & Authorization (Ch 58)."
          },
          "solutionSnippet": "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Application Architecture, Sessions, JWT & Authorization (Ch 58)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Application Architecture, Sessions, JWT & Authorization (Ch 58)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for Application Architecture, Sessions, JWT & Authorization (Ch 58)."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for Application Architecture, Sessions, JWT & Authorization (Ch 58)."
        }
      ],
      "sampleSolution": {
        "html": "<pre>Login -> Verify Hash -> Issue Signed Token / Cookie -> Server Checks Object Ownership</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Application Architecture, Sessions, JWT & Authorization (Ch 58) and state its primary syntax or role.",
          "modelAnswer": "Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE)."
        },
        {
          "marks": 5,
          "question": "Explain why Application Architecture, Sessions, JWT & Authorization (Ch 58) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Remember: hash user passwords strictly with slow salted `Argon2id` or `bcrypt`, never plain `SHA-256`. Example: `// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Application Architecture, Sessions, JWT & Authorization (Ch 58)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Application Architecture, Sessions, JWT & Authorization (Ch 58) in one sentence?",
          "answer": "Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE)."
        },
        {
          "question": "What common bug happens with Application Architecture, Sessions, JWT & Authorization (Ch 58) and how do you fix it?",
          "answer": "Clients forge request body flags trivially."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE).",
        "Why: Remember: hash user passwords strictly with slow salted `Argon2id` or `bcrypt`, never plain `SHA-256`.",
        "Watch out: Clients forge request body flags trivially."
      ],
      "keySyntax": [
        "// Verified JWT checks: signature + expected alg (reject none!) + exp + iss + aud"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Application Architecture, Sessions, JWT & Authorization (Ch 58).",
          "answer": "Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE)."
        },
        {
          "prompt": "Fix this mistake: `if (req.body.role === 'admin') allowAdmin();`",
          "answer": "Enforce `request.auth.token.admin === true` via verified Firebase Auth custom claims!"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Application Architecture, Sessions, JWT & Authorization (Ch 58)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signe",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Compare server Sessions (opaque `Secure; HttpOnly; SameSite` cookie, instant revocation + CSRF tokens), JWTs (signed Base64URL claims—readable by anyone, never put secrets inside!), and OAuth 2.0 + OIDC (PKCE). (Remember: hash user passwords strictly with slow salted `Argon2id` or `bcrypt`, never plain `SHA-256`.)"
    }
  },
  {
    "id": "m23-l15",
    "moduleId": "m23",
    "order": 15,
    "title": "Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m23-l14"
    ],
    "bookRef": {
      "chapters": [
        48,
        49,
        50,
        51,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        59,
        63
      ],
      "pages": "331-371, 383-385"
    },
    "tags": [
      "fullstack",
      "deployment,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Containers package runtime environments reproducibly while GitHub Actions CI gates deployments behind typecheck, test, lint, and build checks.",
    "definition": "Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores.",
    "whyItExists": "WebCraft Academy itself ships via GitHub Actions -> Vitest + `tsc` + Content Audit -> Firebase Hosting!",
    "syntax": {
      "code": "FROM node:22-bookworm-slim\nWORKDIR /app\nUSER node\nCMD [\"node\", \"server.mjs\"]",
      "language": "javascript",
      "highlights": [
        "Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)"
      ]
    },
    "lineByLine": [
      {
        "line": "FROM node:22-bookworm-slim",
        "explanation": "Executes or declares `FROM node:22-bookworm-slim` as part of `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)`."
      },
      {
        "line": "WORKDIR /app",
        "explanation": "Executes or declares `WORKDIR /app` as part of `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)`."
      },
      {
        "line": "USER node",
        "explanation": "Executes or declares `USER node` as part of `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)`."
      },
      {
        "line": "CMD [\"node\", \"server.mjs\"]",
        "explanation": "Executes or declares `CMD [\"node\", \"server.mjs\"]` as part of `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)`."
      }
    ],
    "whenAndWhere": [
      "Use Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>Commit -> CI (typecheck + lint + test + build) -> Deploy Live Hosting</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "FROM node:22-bookworm-slim\nWORKDIR /app\nUSER node\nCMD [\"node\", \"server.mjs\"]",
      "description": "Modify the code tabs to observe how `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)",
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
        "wrongCode": "Deploying manual changes directly without running CI tests or restoring tested backups.",
        "whyItFails": "Ships broken builds silently and leaves untested backups useless during outages.",
        "correctedCode": "Enforce automated CI checks before merging or promoting production artifacts."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) inside the starter workspace.",
          "hints": [
            "Recall the core role of Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59): Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores.",
            "Check the syntax key tokens: Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59).",
            "Begin with: FROM node:22-bookworm-slim",
            "Full working snippet:\nFROM node:22-bookworm-slim\nWORKDIR /app\nUSER node\nCMD [\"node\", \"server.mjs\"]"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)."
          },
          "solutionSnippet": "FROM node:22-bookworm-slim\nWORKDIR /app\nUSER node\nCMD [\"node\", \"server.mjs\"]"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>Commit -> CI (typecheck + lint + test + build) -> Deploy Live Hosting</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)."
          },
          "solutionSnippet": "FROM node:22-bookworm-slim\nWORKDIR /app\nUSER node\nCMD [\"node\", \"server.mjs\"]"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)."
        }
      ],
      "sampleSolution": {
        "html": "<pre>Commit -> CI (typecheck + lint + test + build) -> Deploy Live Hosting</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "FROM node:22-bookworm-slim\nWORKDIR /app\nUSER node\nCMD [\"node\", \"server.mjs\"]"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) and state its primary syntax or role.",
          "modelAnswer": "Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores."
        },
        {
          "marks": 5,
          "question": "Explain why Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "WebCraft Academy itself ships via GitHub Actions -> Vitest + `tsc` + Content Audit -> Firebase Hosting! Example: `FROM node:22-bookworm-slim`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) in one sentence?",
          "answer": "Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores."
        },
        {
          "question": "What common bug happens with Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59) and how do you fix it?",
          "answer": "Ships broken builds silently and leaves untested backups useless during outages."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores.",
        "Why: WebCraft Academy itself ships via GitHub Actions -> Vitest + `tsc` + Content Audit -> Firebase Hosting!",
        "Watch out: Ships broken builds silently and leaves untested backups useless during outages."
      ],
      "keySyntax": [
        "FROM node:22-bookworm-slim",
        "WORKDIR /app",
        "USER node"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59).",
          "answer": "Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores."
        },
        {
          "prompt": "Fix this mistake: `Deploying manual changes directly without running CI tests or restoring tested backups.`",
          "answer": "Enforce automated CI checks before merging or promoting production artifacts."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines ga"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Use slim non-root Docker images (`USER node`), reverse proxies/CDNs terminating TLS, GitHub Actions CI pipelines gating `main`, liveness/readiness probes, and tested backup restores. (WebCraft Academy itself ships via GitHub Actions -> Vitest + `tsc` + Content Audit -> Firebase Hosting!)"
    }
  }
];
