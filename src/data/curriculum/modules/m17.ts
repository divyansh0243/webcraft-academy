import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m17-l01",
    "moduleId": "m17",
    "order": 1,
    "title": "Connecting JavaScript (`defer` & `module`) and Console",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "connecting"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "JavaScript adds computation, state, and interaction to static HTML/CSS documents inside browsers and Node.js runtimes.",
    "definition": "Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`.",
    "whyItExists": "Blocking `<script>` tags inside `<head>` run before `<body>` parses, breaking DOM lookups.",
    "syntax": {
      "code": "const msg = 'JavaScript connected cleanly';\nconsole.log(msg);\ndocument.getElementById('out').textContent = msg;",
      "language": "javascript",
      "highlights": [
        "Connecting JavaScript (`defer` & `module`) and Console"
      ]
    },
    "lineByLine": [
      {
        "line": "const msg = 'JavaScript connected cleanly';",
        "explanation": "Executes or declares `const msg = 'JavaScript connected cleanly';` as part of `Connecting JavaScript (`defer` & `module`) and Console`."
      },
      {
        "line": "console.log(msg);",
        "explanation": "Executes or declares `console.log(msg);` as part of `Connecting JavaScript (`defer` & `module`) and Console`."
      },
      {
        "line": "document.getElementById('out').textContent = msg;",
        "explanation": "Executes or declares `document.getElementById('out').textContent = msg;` as part of `Connecting JavaScript (`defer` & `module`) and Console`."
      }
    ],
    "whenAndWhere": [
      "Use Connecting JavaScript (`defer` & `module`) and Console when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Connecting JavaScript (`defer` & `module`) and Console for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Connecting JavaScript (`defer` & `module`) and Console` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\">Waiting...</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const msg = 'JavaScript connected cleanly';\nconsole.log(msg);\ndocument.getElementById('out').textContent = msg;",
      "description": "Modify the code tabs to observe how `Connecting JavaScript (`defer` & `module`) and Console` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Connecting JavaScript (`defer` & `module`) and Console",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Connecting JavaScript (`defer` & `module`) and Console",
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
        "wrongCode": "<head><script>document.querySelector('#out').textContent = 'Hi';</script></head>",
        "whyItFails": "`#out` does not exist yet during `<head>` parsing, throwing `TypeError: Cannot set properties of null`.",
        "correctedCode": "Put scripts at end of `<body>` or add `defer` / `type=\"module\"` in `<head>`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Connecting JavaScript (`defer` & `module`) and Console -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Connecting JavaScript (`defer` & `module`) and Console inside the starter workspace.",
          "hints": [
            "Recall the core role of Connecting JavaScript (`defer` & `module`) and Console: Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`.",
            "Check the syntax key tokens: Connecting JavaScript (`defer` & `module`) and Console.",
            "Begin with: const msg = 'JavaScript connected cleanly';",
            "Full working snippet:\nconst msg = 'JavaScript connected cleanly';\nconsole.log(msg);\ndocument.getElementById('out').textContent = msg;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "body > *",
            "description": "Rendered output includes a valid target element for Connecting JavaScript (`defer` & `module`) and Console."
          },
          "solutionSnippet": "const msg = 'JavaScript connected cleanly';\nconsole.log(msg);\ndocument.getElementById('out').textContent = msg;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Connecting JavaScript (`defer` & `module`) and Console and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\">Waiting...</p>"
          ],
          "assertion": {
            "kind": "dom-text",
            "selector": "#out",
            "expected": "connected",
            "description": "JS sets text inside #out cleanly."
          },
          "solutionSnippet": "const msg = 'JavaScript connected cleanly';\nconsole.log(msg);\ndocument.getElementById('out').textContent = msg;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Connecting JavaScript (`defer` & `module`) and Console` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Connecting JavaScript (`defer` & `module`) and Console` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "body > *",
          "description": "Rendered output includes a valid target element for Connecting JavaScript (`defer` & `module`) and Console."
        },
        {
          "kind": "dom-text",
          "selector": "#out",
          "expected": "connected",
          "description": "JS sets text inside #out cleanly."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\">Waiting...</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const msg = 'JavaScript connected cleanly';\nconsole.log(msg);\ndocument.getElementById('out').textContent = msg;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Connecting JavaScript (`defer` & `module`) and Console and state its primary syntax or role.",
          "modelAnswer": "Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`."
        },
        {
          "marks": 5,
          "question": "Explain why Connecting JavaScript (`defer` & `module`) and Console exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Blocking `<script>` tags inside `<head>` run before `<body>` parses, breaking DOM lookups. Example: `const msg = 'JavaScript connected cleanly';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Connecting JavaScript (`defer` & `module`) and Console` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Connecting JavaScript (`defer` & `module`) and Console in one sentence?",
          "answer": "Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`."
        },
        {
          "question": "What common bug happens with Connecting JavaScript (`defer` & `module`) and Console and how do you fix it?",
          "answer": "`#out` does not exist yet during `<head>` parsing, throwing `TypeError: Cannot set properties of null`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`.",
        "Why: Blocking `<script>` tags inside `<head>` run before `<body>` parses, breaking DOM lookups.",
        "Watch out: `#out` does not exist yet during `<head>` parsing, throwing `TypeError: Cannot set properties of null`."
      ],
      "keySyntax": [
        "const msg = 'JavaScript connected cleanly';",
        "console.log(msg);",
        "document.getElementById('out').textContent = msg;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Connecting JavaScript (`defer` & `module`) and Console.",
          "answer": "Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`."
        },
        {
          "prompt": "Fix this mistake: `<head><script>document.querySelector('#out').textContent = 'Hi';</script></head>`",
          "answer": "Put scripts at end of `<body>` or add `defer` / `type=\"module\"` in `<head>`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Connecting JavaScript (`defer` & `module`) and Console`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (stri",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Include external scripts via `<script src=\"app.js\" defer></script>` or `<script type=\"module\" src=\"main.js\">` (strict mode + deferred automatically); inspect runtime values via `console.log`/`error`/`table`. (Blocking `<script>` tags inside `<head>` run before `<body>` parses, breaking DOM lookups.)"
    }
  },
  {
    "id": "m17-l02",
    "moduleId": "m17",
    "order": 2,
    "title": "Statements, Expressions & Comments",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l01"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "statements,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "An expression computes a value (`2 + 3`, `name.trim()`), whereas a statement performs a step (`if`, `let x = 5;`, `return`).",
    "definition": "Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing.",
    "whyItExists": "Understanding why an `if` statement cannot sit inside `${...}` prevents syntax errors.",
    "syntax": {
      "code": "const unitPrice = 120;\nconst total = unitPrice * 3; // expression\nconsole.log(`Total: ${total}`);",
      "language": "javascript",
      "highlights": [
        "Statements, Expressions & Comments"
      ]
    },
    "lineByLine": [
      {
        "line": "const unitPrice = 120;",
        "explanation": "Executes or declares `const unitPrice = 120;` as part of `Statements, Expressions & Comments`."
      },
      {
        "line": "const total = unitPrice * 3; // expression",
        "explanation": "Executes or declares `const total = unitPrice * 3; // expression` as part of `Statements, Expressions & Comments`."
      },
      {
        "line": "console.log(`Total: ${total}`);",
        "explanation": "Executes or declares `console.log(`Total: ${total}`);` as part of `Statements, Expressions & Comments`."
      }
    ],
    "whenAndWhere": [
      "Use Statements, Expressions & Comments when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Statements, Expressions & Comments for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Statements, Expressions & Comments` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const total = 120 * 3; document.getElementById('out').textContent = `Total = ${total}`;",
      "description": "Modify the code tabs to observe how `Statements, Expressions & Comments` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Statements, Expressions & Comments",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Statements, Expressions & Comments",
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
        "wrongCode": "const msg = `Result: ${if (ok) 'Yes'}`;",
        "whyItFails": "`if (...)` is a statement, not an expression; template interpolations accept expressions only.",
        "correctedCode": "const msg = `Result: ${ok ? 'Yes' : 'No'}`;"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Statements, Expressions & Comments -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Statements, Expressions & Comments inside the starter workspace.",
          "hints": [
            "Recall the core role of Statements, Expressions & Comments: Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing.",
            "Check the syntax key tokens: Statements, Expressions & Comments.",
            "Begin with: const unitPrice = 120;",
            "Full working snippet:\nconst unitPrice = 120;\nconst total = unitPrice * 3; // expression\nconsole.log(`Total: ${total}`);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Statements, Expressions & Comments."
          },
          "solutionSnippet": "const unitPrice = 120;\nconst total = unitPrice * 3; // expression\nconsole.log(`Total: ${total}`);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Statements, Expressions & Comments and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Statements, Expressions & Comments."
          },
          "solutionSnippet": "const total = 120 * 3; document.getElementById('out').textContent = `Total = ${total}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Statements, Expressions & Comments` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Statements, Expressions & Comments` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Statements, Expressions & Comments."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Statements, Expressions & Comments."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const total = 120 * 3; document.getElementById('out').textContent = `Total = ${total}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Statements, Expressions & Comments and state its primary syntax or role.",
          "modelAnswer": "Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing."
        },
        {
          "marks": 5,
          "question": "Explain why Statements, Expressions & Comments exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Understanding why an `if` statement cannot sit inside `${...}` prevents syntax errors. Example: `const unitPrice = 120;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Statements, Expressions & Comments` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Statements, Expressions & Comments in one sentence?",
          "answer": "Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing."
        },
        {
          "question": "What common bug happens with Statements, Expressions & Comments and how do you fix it?",
          "answer": "`if (...)` is a statement, not an expression; template interpolations accept expressions only."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing.",
        "Why: Understanding why an `if` statement cannot sit inside `${...}` prevents syntax errors.",
        "Watch out: `if (...)` is a statement, not an expression; template interpolations accept expressions only."
      ],
      "keySyntax": [
        "const unitPrice = 120;",
        "const total = unitPrice * 3; // expression",
        "console.log(`Total: ${total}`);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Statements, Expressions & Comments.",
          "answer": "Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing."
        },
        {
          "prompt": "Fix this mistake: `const msg = `Result: ${if (ok) 'Yes'}`;`",
          "answer": "const msg = `Result: ${ok ? 'Yes' : 'No'}`;"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Statements, Expressions & Comments`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`co",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Expressions evaluate to values usable inside arguments or template literals; statements control execution flow (`const`, `if`, `for`); comments (`//`, `/* */`) clarify intent without executing. (Understanding why an `if` statement cannot sit inside `${...}` prevents syntax errors.)"
    }
  },
  {
    "id": "m17-l03",
    "moduleId": "m17",
    "order": 3,
    "title": "Variables (`var`, `let`, `const`) & Temporal Dead Zone",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l02"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "variables"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "JavaScript offers three variable bindings—prefer `const` by default, `let` when reassigning, and avoid legacy `var`.",
    "definition": "`const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`.",
    "whyItExists": "`for (let i = 0; ...)` creates a fresh binding per iteration, eliminating classic closure bugs.",
    "syntax": {
      "code": "const student = { name: 'Asha', score: 88 };\nstudent.score = 92; // Allowed: binding stays constant, inner object mutated\nlet attempts = 1;\nattempts += 1;\nconsole.log(student.name, student.score, attempts);",
      "language": "javascript",
      "highlights": [
        "Variables (`var`, `let`, `const`) & Temporal Dead Zone"
      ]
    },
    "lineByLine": [
      {
        "line": "const student = { name: 'Asha', score: 88 };",
        "explanation": "Executes or declares `const student = { name: 'Asha', score: 88 };` as part of `Variables (`var`, `let`, `const`) & Temporal Dead Zone`."
      },
      {
        "line": "student.score = 92; // Allowed: binding stays constant, inner object mutated",
        "explanation": "Executes or declares `student.score = 92; // Allowed: binding stays consta` as part of `Variables (`var`, `let`, `const`) & Temporal Dead Zone`."
      },
      {
        "line": "let attempts = 1;",
        "explanation": "Executes or declares `let attempts = 1;` as part of `Variables (`var`, `let`, `const`) & Temporal Dead Zone`."
      },
      {
        "line": "attempts += 1;",
        "explanation": "Executes or declares `attempts += 1;` as part of `Variables (`var`, `let`, `const`) & Temporal Dead Zone`."
      },
      {
        "line": "console.log(student.name, student.score, attempts);",
        "explanation": "Executes or declares `console.log(student.name, student.score, attempts);` as part of `Variables (`var`, `let`, `const`) & Temporal Dead Zone`."
      }
    ],
    "whenAndWhere": [
      "Use Variables (`var`, `let`, `const`) & Temporal Dead Zone when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Variables (`var`, `let`, `const`) & Temporal Dead Zone for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Variables (`var`, `let`, `const`) & Temporal Dead Zone` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const student = { name: 'Asha', score: 92 }; document.getElementById('out').textContent = `${student.name}: ${student.score}`;",
      "description": "Modify the code tabs to observe how `Variables (`var`, `let`, `const`) & Temporal Dead Zone` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Variables (`var`, `let`, `const`) & Temporal Dead Zone",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Variables (`var`, `let`, `const`) & Temporal Dead Zone",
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
        "wrongCode": "console.log(count);\nvar count = 5; // prints undefined silently instead of catching mistake!",
        "whyItFails": "`var` hoists declaration to function top with `undefined`, masking bugs.",
        "correctedCode": "Declare variables with `const` or `let` before use."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Variables (`var`, `let`, `const`) & Temporal Dead Zone -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Variables (`var`, `let`, `const`) & Temporal Dead Zone inside the starter workspace.",
          "hints": [
            "Recall the core role of Variables (`var`, `let`, `const`) & Temporal Dead Zone: `const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`.",
            "Check the syntax key tokens: Variables (`var`, `let`, `const`) & Temporal Dead Zone.",
            "Begin with: const student = { name: 'Asha', score: 88 };",
            "Full working snippet:\nconst student = { name: 'Asha', score: 88 };\nstudent.score = 92; // Allowed: binding stays constant, inner object mutated\nlet attempts = 1;\nattempts += 1;\nconsole.log(student.name, student.score, attempts);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Variables (`var`, `let`, `const`) & Temporal Dead Zone."
          },
          "solutionSnippet": "const student = { name: 'Asha', score: 88 };\nstudent.score = 92; // Allowed: binding stays constant, inner object mutated\nlet attempts = 1;\nattempts += 1;\nconsole.log(student.name, student.score, attempts);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Variables (`var`, `let`, `const`) & Temporal Dead Zone and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Variables (`var`, `let`, `const`) & Temporal Dead Zone."
          },
          "solutionSnippet": "const student = { name: 'Asha', score: 92 }; document.getElementById('out').textContent = `${student.name}: ${student.score}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Variables (`var`, `let`, `const`) & Temporal Dead Zone` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Variables (`var`, `let`, `const`) & Temporal Dead Zone` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Variables (`var`, `let`, `const`) & Temporal Dead Zone."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Variables (`var`, `let`, `const`) & Temporal Dead Zone."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const student = { name: 'Asha', score: 92 }; document.getElementById('out').textContent = `${student.name}: ${student.score}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Variables (`var`, `let`, `const`) & Temporal Dead Zone and state its primary syntax or role.",
          "modelAnswer": "`const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`."
        },
        {
          "marks": 5,
          "question": "Explain why Variables (`var`, `let`, `const`) & Temporal Dead Zone exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`for (let i = 0; ...)` creates a fresh binding per iteration, eliminating classic closure bugs. Example: `const student = { name: 'Asha', score: 88 };`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Variables (`var`, `let`, `const`) & Temporal Dead Zone` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Variables (`var`, `let`, `const`) & Temporal Dead Zone in one sentence?",
          "answer": "`const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`."
        },
        {
          "question": "What common bug happens with Variables (`var`, `let`, `const`) & Temporal Dead Zone and how do you fix it?",
          "answer": "`var` hoists declaration to function top with `undefined`, masking bugs."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`.",
        "Why: `for (let i = 0; ...)` creates a fresh binding per iteration, eliminating classic closure bugs.",
        "Watch out: `var` hoists declaration to function top with `undefined`, masking bugs."
      ],
      "keySyntax": [
        "const student = { name: 'Asha', score: 88 };",
        "student.score = 92; // Allowed: binding stays constant, inner object mutated",
        "let attempts = 1;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Variables (`var`, `let`, `const`) & Temporal Dead Zone.",
          "answer": "`const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`."
        },
        {
          "prompt": "Fix this mistake: `console.log(count);\nvar count = 5; // prints undefined silently instead of catching mistake!`",
          "answer": "Declare variables with `const` or `let` before use."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Variables (`var`, `let`, `const`) & Temporal Dead Zone`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed be"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `const` and `let` are block-scoped (`{}`) and sit in a Temporal Dead Zone (throwing `ReferenceError` if accessed before initialization); `const` locks the binding, not object property mutation; `var` leaks out of blocks and hoists as `undefined`. (`for (let i = 0; ...)` creates a fresh binding per iteration, eliminating classic closure bugs.)"
    },
    "labId": "lab-js-variables"
  },
  {
    "id": "m17-l04",
    "moduleId": "m17",
    "order": 4,
    "title": "Primitive vs Reference Values & The Seven Primitives",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l03"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "primitive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Primitives copy by value and are immutable; objects/arrays copy references pointing to the same underlying heap structure.",
    "definition": "JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity.",
    "whyItExists": "Wait: `typeof null === 'object'` is a historical JS bug—test `value === null` explicitly, and check arrays via `Array.isArray(val)`!",
    "syntax": {
      "code": "const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log('Same reference:', a === b, 'Array check:', Array.isArray(a), 'typeof null:', typeof null);",
      "language": "javascript",
      "highlights": [
        "Primitive vs Reference Values & The Seven Primitives"
      ]
    },
    "lineByLine": [
      {
        "line": "const a = [1, 2];",
        "explanation": "Executes or declares `const a = [1, 2];` as part of `Primitive vs Reference Values & The Seven Primitives`."
      },
      {
        "line": "const b = a;",
        "explanation": "Executes or declares `const b = a;` as part of `Primitive vs Reference Values & The Seven Primitives`."
      },
      {
        "line": "b.push(3);",
        "explanation": "Executes or declares `b.push(3);` as part of `Primitive vs Reference Values & The Seven Primitives`."
      },
      {
        "line": "console.log('Same reference:', a === b, 'Array check:', Array.isArray(a), 'typeof null:', typeof null);",
        "explanation": "Executes or declares `console.log('Same reference:', a === b, 'Array check` as part of `Primitive vs Reference Values & The Seven Primitives`."
      }
    ],
    "whenAndWhere": [
      "Use Primitive vs Reference Values & The Seven Primitives when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Primitive vs Reference Values & The Seven Primitives for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Primitive vs Reference Values & The Seven Primitives` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const a = [1,2]; const b = a; b.push(3); document.getElementById('out').textContent = 'a=' + JSON.stringify(a) + ' typeof null=' + typeof null;",
      "description": "Modify the code tabs to observe how `Primitive vs Reference Values & The Seven Primitives` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Primitive vs Reference Values & The Seven Primitives",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Primitive vs Reference Values & The Seven Primitives",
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
        "wrongCode": "if (typeof data === 'object') { /* crashes if data is null or array! */ }",
        "whyItFails": "`typeof null` and `typeof []` both return `'object'`.",
        "correctedCode": "if (data !== null && typeof data === 'object' && !Array.isArray(data)) { ... }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Primitive vs Reference Values & The Seven Primitives -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Primitive vs Reference Values & The Seven Primitives inside the starter workspace.",
          "hints": [
            "Recall the core role of Primitive vs Reference Values & The Seven Primitives: JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity.",
            "Check the syntax key tokens: Primitive vs Reference Values & The Seven Primitives.",
            "Begin with: const a = [1, 2];",
            "Full working snippet:\nconst a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log('Same reference:', a === b, 'Array check:', Array.isArray(a), 'typeof null:', typeof null);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Primitive vs Reference Values & The Seven Primitives."
          },
          "solutionSnippet": "const a = [1, 2];\nconst b = a;\nb.push(3);\nconsole.log('Same reference:', a === b, 'Array check:', Array.isArray(a), 'typeof null:', typeof null);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Primitive vs Reference Values & The Seven Primitives and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Primitive vs Reference Values & The Seven Primitives."
          },
          "solutionSnippet": "const a = [1,2]; const b = a; b.push(3); document.getElementById('out').textContent = 'a=' + JSON.stringify(a) + ' typeof null=' + typeof null;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Primitive vs Reference Values & The Seven Primitives` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Primitive vs Reference Values & The Seven Primitives` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Primitive vs Reference Values & The Seven Primitives."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Primitive vs Reference Values & The Seven Primitives."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const a = [1,2]; const b = a; b.push(3); document.getElementById('out').textContent = 'a=' + JSON.stringify(a) + ' typeof null=' + typeof null;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Primitive vs Reference Values & The Seven Primitives and state its primary syntax or role.",
          "modelAnswer": "JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity."
        },
        {
          "marks": 5,
          "question": "Explain why Primitive vs Reference Values & The Seven Primitives exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Wait: `typeof null === 'object'` is a historical JS bug—test `value === null` explicitly, and check arrays via `Array.isArray(val)`! Example: `const a = [1, 2];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Primitive vs Reference Values & The Seven Primitives` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Primitive vs Reference Values & The Seven Primitives in one sentence?",
          "answer": "JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity."
        },
        {
          "question": "What common bug happens with Primitive vs Reference Values & The Seven Primitives and how do you fix it?",
          "answer": "`typeof null` and `typeof []` both return `'object'`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity.",
        "Why: Wait: `typeof null === 'object'` is a historical JS bug—test `value === null` explicitly, and check arrays via `Array.isArray(val)`!",
        "Watch out: `typeof null` and `typeof []` both return `'object'`."
      ],
      "keySyntax": [
        "const a = [1, 2];",
        "const b = a;",
        "b.push(3);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Primitive vs Reference Values & The Seven Primitives.",
          "answer": "JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity."
        },
        {
          "prompt": "Fix this mistake: `if (typeof data === 'object') { /* crashes if data is null or array! */ }`",
          "answer": "if (data !== null && typeof data === 'object' && !Array.isArray(data)) { ... }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Primitive vs Reference Values & The Seven Primitives`?",
      "options": [
        "JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: JavaScript defines 7 primitives (`undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol`); all other values (arrays, functions, maps, plain objects) are objects compared by reference identity. (Wait: `typeof null === 'object'` is a historical JS bug—test `value === null` explicitly, and check arrays via `Array.isArray(val)`!)"
    },
    "labId": "lab-object-references"
  },
  {
    "id": "m17-l05",
    "moduleId": "m17",
    "order": 5,
    "title": "Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l04"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "strings,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Know what distinguishes intentional emptiness (`null`), uninitialized absence (`undefined`), large exact integers (`BigInt`), and unique property keys (`Symbol`).",
    "definition": "`Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys.",
    "whyItExists": "Store financial currency in integer paise/cents (`1999`), never floating rupees (`19.99`), to avoid binary rounding drift.",
    "syntax": {
      "code": "const big = 9007199254740991n + 2n;\nconst idKey = Symbol('id');\nconst obj = { [idKey]: 42 };\nconsole.log(big.toString(), obj[idKey], Number.isNaN(NaN));",
      "language": "javascript",
      "highlights": [
        "Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`"
      ]
    },
    "lineByLine": [
      {
        "line": "const big = 9007199254740991n + 2n;",
        "explanation": "Executes or declares `const big = 9007199254740991n + 2n;` as part of `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol``."
      },
      {
        "line": "const idKey = Symbol('id');",
        "explanation": "Executes or declares `const idKey = Symbol('id');` as part of `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol``."
      },
      {
        "line": "const obj = { [idKey]: 42 };",
        "explanation": "Executes or declares `const obj = { [idKey]: 42 };` as part of `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol``."
      },
      {
        "line": "console.log(big.toString(), obj[idKey], Number.isNaN(NaN));",
        "explanation": "Executes or declares `console.log(big.toString(), obj[idKey], Number.isNaN` as part of `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol``."
      }
    ],
    "whenAndWhere": [
      "Use Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "document.getElementById('out').textContent = 'BigInt=' + (9007199254740991n + 2n).toString() + ' NaN===NaN is ' + (NaN === NaN);",
      "description": "Modify the code tabs to observe how `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`",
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
        "wrongCode": "if (val === NaN) { ... }",
        "whyItFails": "`NaN === NaN` is always `false` in IEEE-754!",
        "correctedCode": "if (Number.isNaN(val)) { ... }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` inside the starter workspace.",
          "hints": [
            "Recall the core role of Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`: `Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys.",
            "Check the syntax key tokens: Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`.",
            "Begin with: const big = 9007199254740991n + 2n;",
            "Full working snippet:\nconst big = 9007199254740991n + 2n;\nconst idKey = Symbol('id');\nconst obj = { [idKey]: 42 };\nconsole.log(big.toString(), obj[idKey], Number.isNaN(NaN));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`."
          },
          "solutionSnippet": "const big = 9007199254740991n + 2n;\nconst idKey = Symbol('id');\nconst obj = { [idKey]: 42 };\nconsole.log(big.toString(), obj[idKey], Number.isNaN(NaN));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'BigInt=' + (9007199254740991n + 2n).toString() + ' NaN===NaN is ' + (NaN === NaN);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'BigInt=' + (9007199254740991n + 2n).toString() + ' NaN===NaN is ' + (NaN === NaN);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` and state its primary syntax or role.",
          "modelAnswer": "`Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys."
        },
        {
          "marks": 5,
          "question": "Explain why Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Store financial currency in integer paise/cents (`1999`), never floating rupees (`19.99`), to avoid binary rounding drift. Example: `const big = 9007199254740991n + 2n;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` in one sentence?",
          "answer": "`Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys."
        },
        {
          "question": "What common bug happens with Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol` and how do you fix it?",
          "answer": "`NaN === NaN` is always `false` in IEEE-754!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys.",
        "Why: Store financial currency in integer paise/cents (`1999`), never floating rupees (`19.99`), to avoid binary rounding drift.",
        "Watch out: `NaN === NaN` is always `false` in IEEE-754!"
      ],
      "keySyntax": [
        "const big = 9007199254740991n + 2n;",
        "const idKey = Symbol('id');",
        "const obj = { [idKey]: 42 };"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`.",
          "answer": "`Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys."
        },
        {
          "prompt": "Fix this mistake: `if (val === NaN) { ... }`",
          "answer": "if (Number.isNaN(val)) { ... }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `Number` uses IEEE-754 64-bit floats (`0.1 + 0.2 !== 0.3`); use `BigInt` (`9007199254740993n`) for arbitrarily huge integers and `Symbol()` for collision-free keys. (Store financial currency in integer paise/cents (`1999`), never floating rupees (`19.99`), to avoid binary rounding drift.)"
    }
  },
  {
    "id": "m17-l06",
    "moduleId": "m17",
    "order": 6,
    "title": "Explicit Type Conversion vs Implicit Coercion",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l05"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "explicit"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`\"5\" + 1` evaluates to `\"51\"` while `\"5\" - 1` equals `4`—explicit conversions keep code predictable!",
    "definition": "Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`.",
    "whyItExists": "Blank text inputs turn silently into `0` with `Number(\"\")`, so validate `input.trim() !== \"\"` before numeric parsing.",
    "syntax": {
      "code": "const raw = '42';\nconsole.log(Number(raw) + 8, raw + 8, Number('  '), Number('12x'), Number.parseInt('12x', 10));",
      "language": "javascript",
      "highlights": [
        "Explicit Type Conversion vs Implicit Coercion"
      ]
    },
    "lineByLine": [
      {
        "line": "const raw = '42';",
        "explanation": "Executes or declares `const raw = '42';` as part of `Explicit Type Conversion vs Implicit Coercion`."
      },
      {
        "line": "console.log(Number(raw) + 8, raw + 8, Number('  '), Number('12x'), Number.parseInt('12x', 10));",
        "explanation": "Executes or declares `console.log(Number(raw) + 8, raw + 8, Number('  '), ` as part of `Explicit Type Conversion vs Implicit Coercion`."
      }
    ],
    "whenAndWhere": [
      "Use Explicit Type Conversion vs Implicit Coercion when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Explicit Type Conversion vs Implicit Coercion for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Explicit Type Conversion vs Implicit Coercion` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "document.getElementById('out').textContent = `Number('42')+8=${Number('42')+8} vs '42'+8=${'42'+8}`;",
      "description": "Modify the code tabs to observe how `Explicit Type Conversion vs Implicit Coercion` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Explicit Type Conversion vs Implicit Coercion",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Explicit Type Conversion vs Implicit Coercion",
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
        "wrongCode": "const score = Number(userInput); // allows '' -> 0 passing valid number check!",
        "whyItFails": "Empty strings convert to `0` silently via `Number(\"\")`.",
        "correctedCode": "if (userInput.trim() === '' || !Number.isFinite(Number(userInput))) throw new Error('Invalid');"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Explicit Type Conversion vs Implicit Coercion -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Explicit Type Conversion vs Implicit Coercion inside the starter workspace.",
          "hints": [
            "Recall the core role of Explicit Type Conversion vs Implicit Coercion: Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`.",
            "Check the syntax key tokens: Explicit Type Conversion vs Implicit Coercion.",
            "Begin with: const raw = '42';",
            "Full working snippet:\nconst raw = '42';\nconsole.log(Number(raw) + 8, raw + 8, Number('  '), Number('12x'), Number.parseInt('12x', 10));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Explicit Type Conversion vs Implicit Coercion."
          },
          "solutionSnippet": "const raw = '42';\nconsole.log(Number(raw) + 8, raw + 8, Number('  '), Number('12x'), Number.parseInt('12x', 10));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Explicit Type Conversion vs Implicit Coercion and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Explicit Type Conversion vs Implicit Coercion."
          },
          "solutionSnippet": "document.getElementById('out').textContent = `Number('42')+8=${Number('42')+8} vs '42'+8=${'42'+8}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Explicit Type Conversion vs Implicit Coercion` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Explicit Type Conversion vs Implicit Coercion` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Explicit Type Conversion vs Implicit Coercion."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Explicit Type Conversion vs Implicit Coercion."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = `Number('42')+8=${Number('42')+8} vs '42'+8=${'42'+8}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Explicit Type Conversion vs Implicit Coercion and state its primary syntax or role.",
          "modelAnswer": "Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`."
        },
        {
          "marks": 5,
          "question": "Explain why Explicit Type Conversion vs Implicit Coercion exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Blank text inputs turn silently into `0` with `Number(\"\")`, so validate `input.trim() !== \"\"` before numeric parsing. Example: `const raw = '42';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Explicit Type Conversion vs Implicit Coercion` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Explicit Type Conversion vs Implicit Coercion in one sentence?",
          "answer": "Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`."
        },
        {
          "question": "What common bug happens with Explicit Type Conversion vs Implicit Coercion and how do you fix it?",
          "answer": "Empty strings convert to `0` silently via `Number(\"\")`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`.",
        "Why: Blank text inputs turn silently into `0` with `Number(\"\")`, so validate `input.trim() !== \"\"` before numeric parsing.",
        "Watch out: Empty strings convert to `0` silently via `Number(\"\")`."
      ],
      "keySyntax": [
        "const raw = '42';",
        "console.log(Number(raw) + 8, raw + 8, Number('  '), Number('12x'), Number.parseInt('12x', 10));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Explicit Type Conversion vs Implicit Coercion.",
          "answer": "Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`."
        },
        {
          "prompt": "Fix this mistake: `const score = Number(userInput); // allows '' -> 0 passing valid number check!`",
          "answer": "if (userInput.trim() === '' || !Number.isFinite(Number(userInput))) throw new Error('Invalid');"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Explicit Type Conversion vs Implicit Coercion`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, an",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Use `Number(s)`, `String(x)`, and `Boolean(x)` explicitly; note `Number(\" \")` is `0`, `Number(\"12px\")` is `NaN`, and `parseInt(\"12px\", 10)` parses leading digits cleanly to `12`. (Blank text inputs turn silently into `0` with `Number(\"\")`, so validate `input.trim() !== \"\"` before numeric parsing.)"
    }
  },
  {
    "id": "m17-l07",
    "moduleId": "m17",
    "order": 7,
    "title": "Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l06"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "operators"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Logical `&&` and `||` return their deciding operand rather than always returning a boolean, while ternary `cond ? a : b` chooses expressions concisely.",
    "definition": "Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence.",
    "whyItExists": "Always check operator precedence tables (or use parentheses) around mixed `&&`/`||` and `??` expressions.",
    "syntax": {
      "code": "const score = 0;\nconsole.log('OR fallback loses zero:', score || 50);\nconsole.log('Nullish preserves zero:', score ?? 50);\nconsole.log('Ternary:', score >= 40 ? 'Pass' : 'Fail');",
      "language": "javascript",
      "highlights": [
        "Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence"
      ]
    },
    "lineByLine": [
      {
        "line": "const score = 0;",
        "explanation": "Executes or declares `const score = 0;` as part of `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence`."
      },
      {
        "line": "console.log('OR fallback loses zero:', score || 50);",
        "explanation": "Executes or declares `console.log('OR fallback loses zero:', score || 50);` as part of `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence`."
      },
      {
        "line": "console.log('Nullish preserves zero:', score ?? 50);",
        "explanation": "Executes or declares `console.log('Nullish preserves zero:', score ?? 50);` as part of `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence`."
      },
      {
        "line": "console.log('Ternary:', score >= 40 ? 'Pass' : 'Fail');",
        "explanation": "Executes or declares `console.log('Ternary:', score >= 40 ? 'Pass' : 'Fail` as part of `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence`."
      }
    ],
    "whenAndWhere": [
      "Use Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const s = 0; document.getElementById('out').textContent = `0||50=${s||50}, 0??50=${s??50}`;",
      "description": "Modify the code tabs to observe how `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence",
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
        "wrongCode": "const limit = userLimit || 10; // breaks when student deliberately enters 0!",
        "whyItFails": "`||` discards all falsy numbers (`0`) and empty strings (`\"\"`).",
        "correctedCode": "const limit = userLimit ?? 10;"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence inside the starter workspace.",
          "hints": [
            "Recall the core role of Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence: Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence.",
            "Check the syntax key tokens: Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence.",
            "Begin with: const score = 0;",
            "Full working snippet:\nconst score = 0;\nconsole.log('OR fallback loses zero:', score || 50);\nconsole.log('Nullish preserves zero:', score ?? 50);\nconsole.log('Ternary:', score >= 40 ? 'Pass' : 'Fail');"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence."
          },
          "solutionSnippet": "const score = 0;\nconsole.log('OR fallback loses zero:', score || 50);\nconsole.log('Nullish preserves zero:', score ?? 50);\nconsole.log('Ternary:', score >= 40 ? 'Pass' : 'Fail');"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence."
          },
          "solutionSnippet": "const s = 0; document.getElementById('out').textContent = `0||50=${s||50}, 0??50=${s??50}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const s = 0; document.getElementById('out').textContent = `0||50=${s||50}, 0??50=${s??50}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence and state its primary syntax or role.",
          "modelAnswer": "Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence."
        },
        {
          "marks": 5,
          "question": "Explain why Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Always check operator precedence tables (or use parentheses) around mixed `&&`/`||` and `??` expressions. Example: `const score = 0;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence in one sentence?",
          "answer": "Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence."
        },
        {
          "question": "What common bug happens with Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence and how do you fix it?",
          "answer": "`||` discards all falsy numbers (`0`) and empty strings (`\"\"`)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence.",
        "Why: Always check operator precedence tables (or use parentheses) around mixed `&&`/`||` and `??` expressions.",
        "Watch out: `||` discards all falsy numbers (`0`) and empty strings (`\"\"`)."
      ],
      "keySyntax": [
        "const score = 0;",
        "console.log('OR fallback loses zero:', score || 50);",
        "console.log('Nullish preserves zero:', score ?? 50);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence.",
          "answer": "Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence."
        },
        {
          "prompt": "Fix this mistake: `const limit = userLimit || 10; // breaks when student deliberately enters 0!`",
          "answer": "const limit = userLimit ?? 10;"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Arithmetic (`+ - * / % **`), assignment (`+= ??=`), strict equality (`=== !==`), logical (`&& || !`), nullish (`??`), ternary (`?:`), and bitwise (`& | ^ << >>`) operators follow fixed precedence. (Always check operator precedence tables (or use parentheses) around mixed `&&`/`||` and `??` expressions.)"
    }
  },
  {
    "id": "m17-l08",
    "moduleId": "m17",
    "order": 8,
    "title": "Strict Equality (`===`), Truthy & Falsy Values",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l07"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "strict"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Loose `==` performs surprising type conversions (`\"\" == 0` is `true`, `null == undefined` is `true`)—prefer `===` universally.",
    "definition": "Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!).",
    "whyItExists": "Writing `if (arr)` on an empty array `[]` evaluates `true`—always test `arr.length > 0`.",
    "syntax": {
      "code": "console.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));",
      "language": "javascript",
      "highlights": [
        "Strict Equality (`===`), Truthy & Falsy Values"
      ]
    },
    "lineByLine": [
      {
        "line": "console.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));",
        "explanation": "Executes or declares `console.log(0 == '0', 0 === '0', Boolean([]), Boolea` as part of `Strict Equality (`===`), Truthy & Falsy Values`."
      }
    ],
    "whenAndWhere": [
      "Use Strict Equality (`===`), Truthy & Falsy Values when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Strict Equality (`===`), Truthy & Falsy Values for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Strict Equality (`===`), Truthy & Falsy Values` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "document.getElementById('out').textContent = `0=='0': ${0=='0'}, 0==='0': ${0==='0'}, Boolean([]): ${Boolean([])}`;",
      "description": "Modify the code tabs to observe how `Strict Equality (`===`), Truthy & Falsy Values` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Strict Equality (`===`), Truthy & Falsy Values",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Strict Equality (`===`), Truthy & Falsy Values",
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
        "wrongCode": "if (items) { processFirst(items[0]); } // runs even when items is []!",
        "whyItFails": "Empty arrays `[]` and `{}` are truthy in JavaScript.",
        "correctedCode": "if (Array.isArray(items) && items.length > 0) { ... }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Strict Equality (`===`), Truthy & Falsy Values -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Strict Equality (`===`), Truthy & Falsy Values inside the starter workspace.",
          "hints": [
            "Recall the core role of Strict Equality (`===`), Truthy & Falsy Values: Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!).",
            "Check the syntax key tokens: Strict Equality (`===`), Truthy & Falsy Values.",
            "Begin with: console.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));",
            "Full working snippet:\nconsole.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Strict Equality (`===`), Truthy & Falsy Values."
          },
          "solutionSnippet": "console.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Strict Equality (`===`), Truthy & Falsy Values and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Strict Equality (`===`), Truthy & Falsy Values."
          },
          "solutionSnippet": "document.getElementById('out').textContent = `0=='0': ${0=='0'}, 0==='0': ${0==='0'}, Boolean([]): ${Boolean([])}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Strict Equality (`===`), Truthy & Falsy Values` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Strict Equality (`===`), Truthy & Falsy Values` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Strict Equality (`===`), Truthy & Falsy Values."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Strict Equality (`===`), Truthy & Falsy Values."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = `0=='0': ${0=='0'}, 0==='0': ${0==='0'}, Boolean([]): ${Boolean([])}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Strict Equality (`===`), Truthy & Falsy Values and state its primary syntax or role.",
          "modelAnswer": "Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!)."
        },
        {
          "marks": 5,
          "question": "Explain why Strict Equality (`===`), Truthy & Falsy Values exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Writing `if (arr)` on an empty array `[]` evaluates `true`—always test `arr.length > 0`. Example: `console.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Strict Equality (`===`), Truthy & Falsy Values` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Strict Equality (`===`), Truthy & Falsy Values in one sentence?",
          "answer": "Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!)."
        },
        {
          "question": "What common bug happens with Strict Equality (`===`), Truthy & Falsy Values and how do you fix it?",
          "answer": "Empty arrays `[]` and `{}` are truthy in JavaScript."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!).",
        "Why: Writing `if (arr)` on an empty array `[]` evaluates `true`—always test `arr.length > 0`.",
        "Watch out: Empty arrays `[]` and `{}` are truthy in JavaScript."
      ],
      "keySyntax": [
        "console.log(0 == '0', 0 === '0', Boolean([]), Boolean(''));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Strict Equality (`===`), Truthy & Falsy Values.",
          "answer": "Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!)."
        },
        {
          "prompt": "Fix this mistake: `if (items) { processFirst(items[0]); } // runs even when items is []!`",
          "answer": "if (Array.isArray(items) && items.length > 0) { ... }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Strict Equality (`===`), Truthy & Falsy Values`?",
      "options": [
        "Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Strict equality (`===`) checks both type and value without coercion; the complete JS falsy list is `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, and `NaN` (`[]` and `{}` are truthy!). (Writing `if (arr)` on an empty array `[]` evaluates `true`—always test `arr.length > 0`.)"
    }
  },
  {
    "id": "m17-l09",
    "moduleId": "m17",
    "order": 9,
    "title": "Conditionals (`if / else`) & `switch` Statements",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l08"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "conditionals"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Branch program logic cleanly using `if / else if / else` for ranges or `switch` (with `break`) for discrete matching cases.",
    "definition": "`if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`.",
    "whyItExists": "Omitted `break` statements silently execute subsequent `case` blocks until the next `break`!",
    "syntax": {
      "code": "function grade(score) {\n  if (score >= 90) return 'A+';\n  if (score >= 75) return 'A';\n  return 'B';\n}\nconsole.log(grade(92), grade(80));",
      "language": "javascript",
      "highlights": [
        "Conditionals (`if / else`) & `switch` Statements"
      ]
    },
    "lineByLine": [
      {
        "line": "function grade(score) {",
        "explanation": "Executes or declares `function grade(score) {` as part of `Conditionals (`if / else`) & `switch` Statements`."
      },
      {
        "line": "if (score >= 90) return 'A+';",
        "explanation": "Executes or declares `if (score >= 90) return 'A+';` as part of `Conditionals (`if / else`) & `switch` Statements`."
      },
      {
        "line": "if (score >= 75) return 'A';",
        "explanation": "Executes or declares `if (score >= 75) return 'A';` as part of `Conditionals (`if / else`) & `switch` Statements`."
      },
      {
        "line": "return 'B';",
        "explanation": "Executes or declares `return 'B';` as part of `Conditionals (`if / else`) & `switch` Statements`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Conditionals (`if / else`) & `switch` Statements`."
      },
      {
        "line": "console.log(grade(92), grade(80));",
        "explanation": "Executes or declares `console.log(grade(92), grade(80));` as part of `Conditionals (`if / else`) & `switch` Statements`."
      }
    ],
    "whenAndWhere": [
      "Use Conditionals (`if / else`) & `switch` Statements when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Conditionals (`if / else`) & `switch` Statements for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Conditionals (`if / else`) & `switch` Statements` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const g = (s) => s >= 90 ? 'A+' : s >= 75 ? 'A' : 'B'; document.getElementById('out').textContent = '92 -> ' + g(92);",
      "description": "Modify the code tabs to observe how `Conditionals (`if / else`) & `switch` Statements` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Conditionals (`if / else`) & `switch` Statements",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Conditionals (`if / else`) & `switch` Statements",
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
        "wrongCode": "switch(code) { case 200: msg='OK'; case 404: msg='Missing'; }",
        "whyItFails": "Missing `break` falls through from `200` into `404`, overwriting `msg` with `'Missing'`!",
        "correctedCode": "Add `break;` (or `return`) at the end of every switch case."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Conditionals (`if / else`) & `switch` Statements -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Conditionals (`if / else`) & `switch` Statements inside the starter workspace.",
          "hints": [
            "Recall the core role of Conditionals (`if / else`) & `switch` Statements: `if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`.",
            "Check the syntax key tokens: Conditionals (`if / else`) & `switch` Statements.",
            "Begin with: function grade(score) {",
            "Full working snippet:\nfunction grade(score) {\n  if (score >= 90) return 'A+';\n  if (score >= 75) return 'A';\n  return 'B';\n}\nconsole.log(grade(92), grade(80));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Conditionals (`if / else`) & `switch` Statements."
          },
          "solutionSnippet": "function grade(score) {\n  if (score >= 90) return 'A+';\n  if (score >= 75) return 'A';\n  return 'B';\n}\nconsole.log(grade(92), grade(80));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Conditionals (`if / else`) & `switch` Statements and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Conditionals (`if / else`) & `switch` Statements."
          },
          "solutionSnippet": "const g = (s) => s >= 90 ? 'A+' : s >= 75 ? 'A' : 'B'; document.getElementById('out').textContent = '92 -> ' + g(92);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Conditionals (`if / else`) & `switch` Statements` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Conditionals (`if / else`) & `switch` Statements` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Conditionals (`if / else`) & `switch` Statements."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Conditionals (`if / else`) & `switch` Statements."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const g = (s) => s >= 90 ? 'A+' : s >= 75 ? 'A' : 'B'; document.getElementById('out').textContent = '92 -> ' + g(92);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Conditionals (`if / else`) & `switch` Statements and state its primary syntax or role.",
          "modelAnswer": "`if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`."
        },
        {
          "marks": 5,
          "question": "Explain why Conditionals (`if / else`) & `switch` Statements exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitted `break` statements silently execute subsequent `case` blocks until the next `break`! Example: `function grade(score) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Conditionals (`if / else`) & `switch` Statements` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Conditionals (`if / else`) & `switch` Statements in one sentence?",
          "answer": "`if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`."
        },
        {
          "question": "What common bug happens with Conditionals (`if / else`) & `switch` Statements and how do you fix it?",
          "answer": "Missing `break` falls through from `200` into `404`, overwriting `msg` with `'Missing'`!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`.",
        "Why: Omitted `break` statements silently execute subsequent `case` blocks until the next `break`!",
        "Watch out: Missing `break` falls through from `200` into `404`, overwriting `msg` with `'Missing'`!"
      ],
      "keySyntax": [
        "function grade(score) {",
        "if (score >= 90) return 'A+';",
        "if (score >= 75) return 'A';"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Conditionals (`if / else`) & `switch` Statements.",
          "answer": "`if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`."
        },
        {
          "prompt": "Fix this mistake: `switch(code) { case 200: msg='OK'; case 404: msg='Missing'; }`",
          "answer": "Add `break;` (or `return`) at the end of every switch case."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Conditionals (`if / else`) & `switch` Statements`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels an",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `if` evaluates truthy conditions; `switch` matches expressions using strict equality `===` against `case` labels and falls through without `break` or `return`. (Omitted `break` statements silently execute subsequent `case` blocks until the next `break`!)"
    }
  },
  {
    "id": "m17-l10",
    "moduleId": "m17",
    "order": 10,
    "title": "`for`, `while`, `do-while`, `for...of`, `break` & `continue`",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l09"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "`for`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Repeat deterministic tasks safely with `for`/`for...of`, condition-driven `while`, post-tested `do...while`, and early exits (`break`/`continue`).",
    "definition": "`for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration.",
    "whyItExists": "`forEach` ignores `break` and `continue`—use a standard `for...of` loop whenever early exit or `await` is required.",
    "syntax": {
      "code": "const items = ['HTML', 'CSS', 'JS'];\nconst out = [];\nfor (const item of items) {\n  if (item === 'CSS') continue;\n  out.push(item);\n}\nconsole.log(out);",
      "language": "javascript",
      "highlights": [
        "`for`, `while`, `do-while`, `for...of`, `break` & `continue`"
      ]
    },
    "lineByLine": [
      {
        "line": "const items = ['HTML', 'CSS', 'JS'];",
        "explanation": "Executes or declares `const items = ['HTML', 'CSS', 'JS'];` as part of ``for`, `while`, `do-while`, `for...of`, `break` & `continue``."
      },
      {
        "line": "const out = [];",
        "explanation": "Executes or declares `const out = [];` as part of ``for`, `while`, `do-while`, `for...of`, `break` & `continue``."
      },
      {
        "line": "for (const item of items) {",
        "explanation": "Executes or declares `for (const item of items) {` as part of ``for`, `while`, `do-while`, `for...of`, `break` & `continue``."
      },
      {
        "line": "if (item === 'CSS') continue;",
        "explanation": "Executes or declares `if (item === 'CSS') continue;` as part of ``for`, `while`, `do-while`, `for...of`, `break` & `continue``."
      },
      {
        "line": "out.push(item);",
        "explanation": "Executes or declares `out.push(item);` as part of ``for`, `while`, `do-while`, `for...of`, `break` & `continue``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of ``for`, `while`, `do-while`, `for...of`, `break` & `continue``."
      }
    ],
    "whenAndWhere": [
      "Use `for`, `while`, `do-while`, `for...of`, `break` & `continue` when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `for`, `while`, `do-while`, `for...of`, `break` & `continue` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``for`, `while`, `do-while`, `for...of`, `break` & `continue`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const out = []; for (const x of ['HTML','CSS','JS']) { if (x==='CSS') continue; out.push(x); } document.getElementById('out').textContent = out.join(', ');",
      "description": "Modify the code tabs to observe how ``for`, `while`, `do-while`, `for...of`, `break` & `continue`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`for`, `while`, `do-while`, `for...of`, `break` & `continue`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `for`, `while`, `do-while`, `for...of`, `break` & `continue`",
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
        "wrongCode": "for (const i in [10, 20, 30]) { total += i; } // i is string '0', '1', '2'!",
        "whyItFails": "`for...in` iterates string keys and inherited properties rather than numeric values.",
        "correctedCode": "for (const val of [10, 20, 30]) { total += val; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `for`, `while`, `do-while`, `for...of`, `break` & `continue` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `for`, `while`, `do-while`, `for...of`, `break` & `continue` inside the starter workspace.",
          "hints": [
            "Recall the core role of `for`, `while`, `do-while`, `for...of`, `break` & `continue`: `for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration.",
            "Check the syntax key tokens: `for`, `while`, `do-while`, `for...of`, `break` & `continue`.",
            "Begin with: const items = ['HTML', 'CSS', 'JS'];",
            "Full working snippet:\nconst items = ['HTML', 'CSS', 'JS'];\nconst out = [];\nfor (const item of items) {\n  if (item === 'CSS') continue;\n  out.push(item);\n}\nconsole.log(out);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `for`, `while`, `do-while`, `for...of`, `break` & `continue`."
          },
          "solutionSnippet": "const items = ['HTML', 'CSS', 'JS'];\nconst out = [];\nfor (const item of items) {\n  if (item === 'CSS') continue;\n  out.push(item);\n}\nconsole.log(out);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `for`, `while`, `do-while`, `for...of`, `break` & `continue` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `for`, `while`, `do-while`, `for...of`, `break` & `continue`."
          },
          "solutionSnippet": "const out = []; for (const x of ['HTML','CSS','JS']) { if (x==='CSS') continue; out.push(x); } document.getElementById('out').textContent = out.join(', ');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``for`, `while`, `do-while`, `for...of`, `break` & `continue`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``for`, `while`, `do-while`, `for...of`, `break` & `continue`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `for`, `while`, `do-while`, `for...of`, `break` & `continue`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `for`, `while`, `do-while`, `for...of`, `break` & `continue`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const out = []; for (const x of ['HTML','CSS','JS']) { if (x==='CSS') continue; out.push(x); } document.getElementById('out').textContent = out.join(', ');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `for`, `while`, `do-while`, `for...of`, `break` & `continue` and state its primary syntax or role.",
          "modelAnswer": "`for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration."
        },
        {
          "marks": 5,
          "question": "Explain why `for`, `while`, `do-while`, `for...of`, `break` & `continue` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`forEach` ignores `break` and `continue`—use a standard `for...of` loop whenever early exit or `await` is required. Example: `const items = ['HTML', 'CSS', 'JS'];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``for`, `while`, `do-while`, `for...of`, `break` & `continue`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `for`, `while`, `do-while`, `for...of`, `break` & `continue` in one sentence?",
          "answer": "`for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration."
        },
        {
          "question": "What common bug happens with `for`, `while`, `do-while`, `for...of`, `break` & `continue` and how do you fix it?",
          "answer": "`for...in` iterates string keys and inherited properties rather than numeric values."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration.",
        "Why: `forEach` ignores `break` and `continue`—use a standard `for...of` loop whenever early exit or `await` is required.",
        "Watch out: `for...in` iterates string keys and inherited properties rather than numeric values."
      ],
      "keySyntax": [
        "const items = ['HTML', 'CSS', 'JS'];",
        "const out = [];",
        "for (const item of items) {"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `for`, `while`, `do-while`, `for...of`, `break` & `continue`.",
          "answer": "`for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration."
        },
        {
          "prompt": "Fix this mistake: `for (const i in [10, 20, 30]) { total += i; } // i is string '0', '1', '2'!`",
          "answer": "for (const val of [10, 20, 30]) { total += val; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``for`, `while`, `do-while`, `for...of`, `break` & `continue``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones,",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `for...of` iterates values of iterables cleanly; `for...in` walks enumerable string keys (including inherited ones, avoid on arrays!); `break` exits the loop while `continue` advances to the next iteration. (`forEach` ignores `break` and `continue`—use a standard `for...of` loop whenever early exit or `await` is required.)"
    }
  },
  {
    "id": "m17-l11",
    "moduleId": "m17",
    "order": 11,
    "title": "Output-Prediction & Edge-Case Tracing Drills",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l10"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "output-prediction"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "University exams frequently print 4–6 tricky coercion, `??` vs `||`, and loop outputs to test mental evaluation without an IDE.",
    "definition": "Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line.",
    "whyItExists": "Builds bug-spotting instincts directly aligned with Chapter 64.3 model papers.",
    "syntax": {
      "code": "console.log(0 ?? 5, 0 || 5);\nconsole.log('5' - 2, '5' + 2);\nconsole.log(typeof typeof 123);",
      "language": "javascript",
      "highlights": [
        "Output-Prediction & Edge-Case Tracing Drills"
      ]
    },
    "lineByLine": [
      {
        "line": "console.log(0 ?? 5, 0 || 5);",
        "explanation": "Executes or declares `console.log(0 ?? 5, 0 || 5);` as part of `Output-Prediction & Edge-Case Tracing Drills`."
      },
      {
        "line": "console.log('5' - 2, '5' + 2);",
        "explanation": "Executes or declares `console.log('5' - 2, '5' + 2);` as part of `Output-Prediction & Edge-Case Tracing Drills`."
      },
      {
        "line": "console.log(typeof typeof 123);",
        "explanation": "Executes or declares `console.log(typeof typeof 123);` as part of `Output-Prediction & Edge-Case Tracing Drills`."
      }
    ],
    "whenAndWhere": [
      "Use Output-Prediction & Edge-Case Tracing Drills when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Output-Prediction & Edge-Case Tracing Drills for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Output-Prediction & Edge-Case Tracing Drills` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "document.getElementById('out').textContent = `${0??5} | ${0||5} | ${'5'-2} | ${'5'+2} | ${typeof typeof 123}`;",
      "description": "Modify the code tabs to observe how `Output-Prediction & Edge-Case Tracing Drills` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Output-Prediction & Edge-Case Tracing Drills",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Output-Prediction & Edge-Case Tracing Drills",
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
        "wrongCode": "/* Guessing '5' + 2 gives 7 instead of '52' */",
        "whyItFails": "`+` favors string concatenation whenever either side is a string.",
        "correctedCode": "Convert strings explicitly (`Number('5') + 2 === 7`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Output-Prediction & Edge-Case Tracing Drills -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Output-Prediction & Edge-Case Tracing Drills inside the starter workspace.",
          "hints": [
            "Recall the core role of Output-Prediction & Edge-Case Tracing Drills: Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line.",
            "Check the syntax key tokens: Output-Prediction & Edge-Case Tracing Drills.",
            "Begin with: console.log(0 ?? 5, 0 || 5);",
            "Full working snippet:\nconsole.log(0 ?? 5, 0 || 5);\nconsole.log('5' - 2, '5' + 2);\nconsole.log(typeof typeof 123);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Output-Prediction & Edge-Case Tracing Drills."
          },
          "solutionSnippet": "console.log(0 ?? 5, 0 || 5);\nconsole.log('5' - 2, '5' + 2);\nconsole.log(typeof typeof 123);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Output-Prediction & Edge-Case Tracing Drills and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Output-Prediction & Edge-Case Tracing Drills."
          },
          "solutionSnippet": "document.getElementById('out').textContent = `${0??5} | ${0||5} | ${'5'-2} | ${'5'+2} | ${typeof typeof 123}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Output-Prediction & Edge-Case Tracing Drills` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Output-Prediction & Edge-Case Tracing Drills` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Output-Prediction & Edge-Case Tracing Drills."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Output-Prediction & Edge-Case Tracing Drills."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = `${0??5} | ${0||5} | ${'5'-2} | ${'5'+2} | ${typeof typeof 123}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Output-Prediction & Edge-Case Tracing Drills and state its primary syntax or role.",
          "modelAnswer": "Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line."
        },
        {
          "marks": 5,
          "question": "Explain why Output-Prediction & Edge-Case Tracing Drills exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Builds bug-spotting instincts directly aligned with Chapter 64.3 model papers. Example: `console.log(0 ?? 5, 0 || 5);`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Output-Prediction & Edge-Case Tracing Drills` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Output-Prediction & Edge-Case Tracing Drills in one sentence?",
          "answer": "Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line."
        },
        {
          "question": "What common bug happens with Output-Prediction & Edge-Case Tracing Drills and how do you fix it?",
          "answer": "`+` favors string concatenation whenever either side is a string."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line.",
        "Why: Builds bug-spotting instincts directly aligned with Chapter 64.3 model papers.",
        "Watch out: `+` favors string concatenation whenever either side is a string."
      ],
      "keySyntax": [
        "console.log(0 ?? 5, 0 || 5);",
        "console.log('5' - 2, '5' + 2);",
        "console.log(typeof typeof 123);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Output-Prediction & Edge-Case Tracing Drills.",
          "answer": "Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line."
        },
        {
          "prompt": "Fix this mistake: `/* Guessing '5' + 2 gives 7 instead of '52' */`",
          "answer": "Convert strings explicitly (`Number('5') + 2 === 7`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Output-Prediction & Edge-Case Tracing Drills`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and "
      ],
      "correctIndex": 3,
      "explanation": "Correct: Tracing JS accurately checks type conversions, operator evaluation order, mutating vs non-mutating operations, and block scoping line by line. (Builds bug-spotting instincts directly aligned with Chapter 64.3 model papers.)"
    }
  },
  {
    "id": "m17-l12",
    "moduleId": "m17",
    "order": 12,
    "title": "Pure Helper Functions & Input Validation Starter",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m17-l11"
    ],
    "bookRef": {
      "chapters": [
        37
      ],
      "pages": "288-291"
    },
    "tags": [
      "javascript",
      "pure"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combine strict type checks, explicit numeric parsing, and range guards into a clean reusable score validator.",
    "definition": "Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly.",
    "whyItExists": "Demonstrates practical Chapters 37 & 41 robustness cleanly.",
    "syntax": {
      "code": "function parseScore(raw) {\n  if (typeof raw !== 'string' || raw.trim() === '') return { ok: false, error: 'Required' };\n  const n = Number(raw);\n  if (!Number.isFinite(n) || n < 0 || n > 100) return { ok: false, error: '0..100 only' };\n  return { ok: true, value: n };\n}\nconsole.log(parseScore('92'), parseScore(''));",
      "language": "javascript",
      "highlights": [
        "Pure Helper Functions & Input Validation Starter"
      ]
    },
    "lineByLine": [
      {
        "line": "function parseScore(raw) {",
        "explanation": "Executes or declares `function parseScore(raw) {` as part of `Pure Helper Functions & Input Validation Starter`."
      },
      {
        "line": "if (typeof raw !== 'string' || raw.trim() === '') return { ok: false, error: 'Required' };",
        "explanation": "Executes or declares `if (typeof raw !== 'string' || raw.trim() === '') re` as part of `Pure Helper Functions & Input Validation Starter`."
      },
      {
        "line": "const n = Number(raw);",
        "explanation": "Executes or declares `const n = Number(raw);` as part of `Pure Helper Functions & Input Validation Starter`."
      },
      {
        "line": "if (!Number.isFinite(n) || n < 0 || n > 100) return { ok: false, error: '0..100 only' };",
        "explanation": "Executes or declares `if (!Number.isFinite(n) || n < 0 || n > 100) return ` as part of `Pure Helper Functions & Input Validation Starter`."
      },
      {
        "line": "return { ok: true, value: n };",
        "explanation": "Executes or declares `return { ok: true, value: n };` as part of `Pure Helper Functions & Input Validation Starter`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Pure Helper Functions & Input Validation Starter`."
      }
    ],
    "whenAndWhere": [
      "Use Pure Helper Functions & Input Validation Starter when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Pure Helper Functions & Input Validation Starter for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Pure Helper Functions & Input Validation Starter` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const p = (r) => { const n = Number(r); return r.trim() && Number.isFinite(n) && n>=0 && n<=100 ? n : 'Invalid'; }; document.getElementById('out').textContent = p('95') + ' / ' + p(' ');",
      "description": "Modify the code tabs to observe how `Pure Helper Functions & Input Validation Starter` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Pure Helper Functions & Input Validation Starter",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Pure Helper Functions & Input Validation Starter",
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
        "wrongCode": "if (Number(val) >= 0) { ... } // lets '' pass as 0!",
        "whyItFails": "`Number('')` coerces quietly to `0`.",
        "correctedCode": "Check `val.trim() !== ''` and `Number.isFinite(n)` before range tests."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Pure Helper Functions & Input Validation Starter -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Pure Helper Functions & Input Validation Starter inside the starter workspace.",
          "hints": [
            "Recall the core role of Pure Helper Functions & Input Validation Starter: Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly.",
            "Check the syntax key tokens: Pure Helper Functions & Input Validation Starter.",
            "Begin with: function parseScore(raw) {",
            "Full working snippet:\nfunction parseScore(raw) {\n  if (typeof raw !== 'string' || raw.trim() === '') return { ok: false, error: 'Required' };\n  const n = Number(raw);\n  if (!Number.isFinite(n) || n < 0 || n > 100) return { ok: false, error: '0..100 only' };\n  return { ok: true, value: n };\n}\nconsole.log(parseScore('92'), parseScore(''));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Pure Helper Functions & Input Validation Starter."
          },
          "solutionSnippet": "function parseScore(raw) {\n  if (typeof raw !== 'string' || raw.trim() === '') return { ok: false, error: 'Required' };\n  const n = Number(raw);\n  if (!Number.isFinite(n) || n < 0 || n > 100) return { ok: false, error: '0..100 only' };\n  return { ok: true, value: n };\n}\nconsole.log(parseScore('92'), parseScore(''));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Pure Helper Functions & Input Validation Starter and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Pure Helper Functions & Input Validation Starter."
          },
          "solutionSnippet": "const p = (r) => { const n = Number(r); return r.trim() && Number.isFinite(n) && n>=0 && n<=100 ? n : 'Invalid'; }; document.getElementById('out').textContent = p('95') + ' / ' + p(' ');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Pure Helper Functions & Input Validation Starter` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Pure Helper Functions & Input Validation Starter` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Pure Helper Functions & Input Validation Starter."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Pure Helper Functions & Input Validation Starter."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const p = (r) => { const n = Number(r); return r.trim() && Number.isFinite(n) && n>=0 && n<=100 ? n : 'Invalid'; }; document.getElementById('out').textContent = p('95') + ' / ' + p(' ');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Pure Helper Functions & Input Validation Starter and state its primary syntax or role.",
          "modelAnswer": "Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly."
        },
        {
          "marks": 5,
          "question": "Explain why Pure Helper Functions & Input Validation Starter exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Demonstrates practical Chapters 37 & 41 robustness cleanly. Example: `function parseScore(raw) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Pure Helper Functions & Input Validation Starter` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Pure Helper Functions & Input Validation Starter in one sentence?",
          "answer": "Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly."
        },
        {
          "question": "What common bug happens with Pure Helper Functions & Input Validation Starter and how do you fix it?",
          "answer": "`Number('')` coerces quietly to `0`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly.",
        "Why: Demonstrates practical Chapters 37 & 41 robustness cleanly.",
        "Watch out: `Number('')` coerces quietly to `0`."
      ],
      "keySyntax": [
        "function parseScore(raw) {",
        "if (typeof raw !== 'string' || raw.trim() === '') return { ok: false, error: 'Required' };",
        "const n = Number(raw);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Pure Helper Functions & Input Validation Starter.",
          "answer": "Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly."
        },
        {
          "prompt": "Fix this mistake: `if (Number(val) >= 0) { ... } // lets '' pass as 0!`",
          "answer": "Check `val.trim() !== ''` and `Number.isFinite(n)` before range tests."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Pure Helper Functions & Input Validation Starter`?",
      "options": [
        "Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range num",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Defensively validating raw form input rejects non-strings, blank whitespace, `NaN`/`Infinity`, and out-of-range numbers explicitly. (Demonstrates practical Chapters 37 & 41 robustness cleanly.)"
    }
  }
];
