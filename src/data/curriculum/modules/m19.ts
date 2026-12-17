import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m19-l01",
    "moduleId": "m19",
    "order": 1,
    "title": "Execution Contexts, Call Stack & Lexical Environments",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "execution"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Whenever JavaScript invokes a function, the engine pushes an Execution Context onto the Call Stack holding local variables and an outer lexical scope link.",
    "definition": "The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain.",
    "whyItExists": "Every JS job runs-to-completion: no timer callback can interrupt a synchronous stack mid-function.",
    "syntax": {
      "code": "function inner() { return 'top frame'; }\nfunction outer() { return inner(); }\nconsole.log(outer());",
      "language": "javascript",
      "highlights": [
        "Execution Contexts, Call Stack & Lexical Environments"
      ]
    },
    "lineByLine": [
      {
        "line": "function inner() { return 'top frame'; }",
        "explanation": "Executes or declares `function inner() { return 'top frame'; }` as part of `Execution Contexts, Call Stack & Lexical Environments`."
      },
      {
        "line": "function outer() { return inner(); }",
        "explanation": "Executes or declares `function outer() { return inner(); }` as part of `Execution Contexts, Call Stack & Lexical Environments`."
      },
      {
        "line": "console.log(outer());",
        "explanation": "Executes or declares `console.log(outer());` as part of `Execution Contexts, Call Stack & Lexical Environments`."
      }
    ],
    "whenAndWhere": [
      "Use Execution Contexts, Call Stack & Lexical Environments when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Execution Contexts, Call Stack & Lexical Environments for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Execution Contexts, Call Stack & Lexical Environments` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "function b(){return 'done';} function a(){return b();} document.getElementById('out').textContent = a();",
      "description": "Modify the code tabs to observe how `Execution Contexts, Call Stack & Lexical Environments` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Execution Contexts, Call Stack & Lexical Environments",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Execution Contexts, Call Stack & Lexical Environments",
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
        "wrongCode": "// Long heavy CPU loops on main thread",
        "whyItFails": "Blocks clicks, animations, and rendering until the call stack clears completely.",
        "correctedCode": "Offload heavy CPU jobs into Web Workers."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Execution Contexts, Call Stack & Lexical Environments -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Execution Contexts, Call Stack & Lexical Environments inside the starter workspace.",
          "hints": [
            "Recall the core role of Execution Contexts, Call Stack & Lexical Environments: The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain.",
            "Check the syntax key tokens: Execution Contexts, Call Stack & Lexical Environments.",
            "Begin with: function inner() { return 'top frame'; }",
            "Full working snippet:\nfunction inner() { return 'top frame'; }\nfunction outer() { return inner(); }\nconsole.log(outer());"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Execution Contexts, Call Stack & Lexical Environments."
          },
          "solutionSnippet": "function inner() { return 'top frame'; }\nfunction outer() { return inner(); }\nconsole.log(outer());"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Execution Contexts, Call Stack & Lexical Environments and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Execution Contexts, Call Stack & Lexical Environments."
          },
          "solutionSnippet": "function b(){return 'done';} function a(){return b();} document.getElementById('out').textContent = a();"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Execution Contexts, Call Stack & Lexical Environments` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Execution Contexts, Call Stack & Lexical Environments` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Execution Contexts, Call Stack & Lexical Environments."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Execution Contexts, Call Stack & Lexical Environments."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "function b(){return 'done';} function a(){return b();} document.getElementById('out').textContent = a();"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Execution Contexts, Call Stack & Lexical Environments and state its primary syntax or role.",
          "modelAnswer": "The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain."
        },
        {
          "marks": 5,
          "question": "Explain why Execution Contexts, Call Stack & Lexical Environments exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Every JS job runs-to-completion: no timer callback can interrupt a synchronous stack mid-function. Example: `function inner() { return 'top frame'; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Execution Contexts, Call Stack & Lexical Environments` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Execution Contexts, Call Stack & Lexical Environments in one sentence?",
          "answer": "The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain."
        },
        {
          "question": "What common bug happens with Execution Contexts, Call Stack & Lexical Environments and how do you fix it?",
          "answer": "Blocks clicks, animations, and rendering until the call stack clears completely."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain.",
        "Why: Every JS job runs-to-completion: no timer callback can interrupt a synchronous stack mid-function.",
        "Watch out: Blocks clicks, animations, and rendering until the call stack clears completely."
      ],
      "keySyntax": [
        "function inner() { return 'top frame'; }",
        "function outer() { return inner(); }",
        "console.log(outer());"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Execution Contexts, Call Stack & Lexical Environments.",
          "answer": "The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain."
        },
        {
          "prompt": "Fix this mistake: `// Long heavy CPU loops on main thread`",
          "answer": "Offload heavy CPU jobs into Web Workers."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Execution Contexts, Call Stack & Lexical Environments`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings wi",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: The Call Stack tracks LIFO active function frames; each frame holds a Lexical Environment pairing local bindings with an outer parent pointer forming the Scope Chain. (Every JS job runs-to-completion: no timer callback can interrupt a synchronous stack mid-function.)"
    },
    "labId": "lab-event-loop"
  },
  {
    "id": "m19-l02",
    "moduleId": "m19",
    "order": 2,
    "title": "`this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l01"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "`this`"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Unlike static scope variables, `this` depends on HOW a function is called—defaulting to object receiver, explicit `.call()`, or arrow capture.",
    "definition": "`fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`.",
    "whyItExists": "Using arrow functions inside class event handlers preserves instance `this` cleanly.",
    "syntax": {
      "code": "function greet(prefix) { return `${prefix}, ${this.name}`; }\nconsole.log(greet.call({ name: 'Aman' }, 'Hello'));\nconst bound = greet.bind({ name: 'Asha' }, 'Hi');\nconsole.log(bound());",
      "language": "javascript",
      "highlights": [
        "`this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)"
      ]
    },
    "lineByLine": [
      {
        "line": "function greet(prefix) { return `${prefix}, ${this.name}`; }",
        "explanation": "Executes or declares `function greet(prefix) { return `${prefix}, ${this.n` as part of ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)`."
      },
      {
        "line": "console.log(greet.call({ name: 'Aman' }, 'Hello'));",
        "explanation": "Executes or declares `console.log(greet.call({ name: 'Aman' }, 'Hello'));` as part of ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)`."
      },
      {
        "line": "const bound = greet.bind({ name: 'Asha' }, 'Hi');",
        "explanation": "Executes or declares `const bound = greet.bind({ name: 'Asha' }, 'Hi');` as part of ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)`."
      },
      {
        "line": "console.log(bound());",
        "explanation": "Executes or declares `console.log(bound());` as part of ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)`."
      }
    ],
    "whenAndWhere": [
      "Use `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "function g(p){return p+' '+this.n;} document.getElementById('out').textContent = g.call({n:'Aman'}, 'Welcome');",
      "description": "Modify the code tabs to observe how ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)",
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
        "wrongCode": "const obj = { n: 'Web', say: () => this?.n };",
        "whyItFails": "Arrow method captures outer module/window `this` (`undefined`), not `obj`!",
        "correctedCode": "Use shorthand method syntax `say() { return this.n; }` on object literals."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) inside the starter workspace.",
          "hints": [
            "Recall the core role of `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`): `fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`.",
            "Check the syntax key tokens: `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`).",
            "Begin with: function greet(prefix) { return `${prefix}, ${this.name}`; }",
            "Full working snippet:\nfunction greet(prefix) { return `${prefix}, ${this.name}`; }\nconsole.log(greet.call({ name: 'Aman' }, 'Hello'));\nconst bound = greet.bind({ name: 'Asha' }, 'Hi');\nconsole.log(bound());"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)."
          },
          "solutionSnippet": "function greet(prefix) { return `${prefix}, ${this.name}`; }\nconsole.log(greet.call({ name: 'Aman' }, 'Hello'));\nconst bound = greet.bind({ name: 'Asha' }, 'Hi');\nconsole.log(bound());"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)."
          },
          "solutionSnippet": "function g(p){return p+' '+this.n;} document.getElementById('out').textContent = g.call({n:'Aman'}, 'Welcome');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "function g(p){return p+' '+this.n;} document.getElementById('out').textContent = g.call({n:'Aman'}, 'Welcome');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) and state its primary syntax or role.",
          "modelAnswer": "`fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`."
        },
        {
          "marks": 5,
          "question": "Explain why `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using arrow functions inside class event handlers preserves instance `this` cleanly. Example: `function greet(prefix) { return `${prefix}, ${this.name}`; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) in one sentence?",
          "answer": "`fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`."
        },
        {
          "question": "What common bug happens with `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`) and how do you fix it?",
          "answer": "Arrow method captures outer module/window `this` (`undefined`), not `obj`!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`.",
        "Why: Using arrow functions inside class event handlers preserves instance `this` cleanly.",
        "Watch out: Arrow method captures outer module/window `this` (`undefined`), not `obj`!"
      ],
      "keySyntax": [
        "function greet(prefix) { return `${prefix}, ${this.name}`; }",
        "console.log(greet.call({ name: 'Aman' }, 'Hello'));",
        "const bound = greet.bind({ name: 'Asha' }, 'Hi');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`).",
          "answer": "`fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`."
        },
        {
          "prompt": "Fix this mistake: `const obj = { n: 'Web', say: () => this?.n };`",
          "answer": "Use shorthand method syntax `say() { return this.n; }` on object literals."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` c",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `fn.call(ctx, a, b)` invokes with explicit `this`; `fn.apply(ctx, [a, b])` passes array arguments; `fn.bind(ctx)` creates a permanently bound function; arrow functions inherit surrounding lexical `this`. (Using arrow functions inside class event handlers preserves instance `this` cleanly.)"
    }
  },
  {
    "id": "m19-l03",
    "moduleId": "m19",
    "order": 3,
    "title": "Prototypes, Prototype Chains, Classes & Private `#Fields`",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l02"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "prototypes,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "JavaScript is prototype-based under the hood—ES `class` syntax organizes prototype methods, inheritance (`extends`/`super`), getters/setters, and true private `#fields` cleanly.",
    "definition": "Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level.",
    "whyItExists": "`Object.hasOwn(inst, 'describe')` is `false` because methods reside on `Class.prototype`, saving memory.",
    "syntax": {
      "code": "class Course {\n  #score = 0;\n  constructor(name) { this.name = name; }\n  set score(v) { if (v < 0 || v > 100) throw new RangeError('0..100'); this.#score = v; }\n  get score() { return this.#score; }\n}\nconst c = new Course('Web'); c.score = 94;\nconsole.log(c.name, c.score, Object.hasOwn(c, 'score'));",
      "language": "javascript",
      "highlights": [
        "Prototypes, Prototype Chains, Classes & Private `#Fields`"
      ]
    },
    "lineByLine": [
      {
        "line": "class Course {",
        "explanation": "Executes or declares `class Course {` as part of `Prototypes, Prototype Chains, Classes & Private `#Fields``."
      },
      {
        "line": "constructor(name) { this.name = name; }",
        "explanation": "Executes or declares `constructor(name) { this.name = name; }` as part of `Prototypes, Prototype Chains, Classes & Private `#Fields``."
      },
      {
        "line": "set score(v) { if (v < 0 || v > 100) throw new RangeError('0..100'); this.#score = v; }",
        "explanation": "Executes or declares `set score(v) { if (v < 0 || v > 100) throw new Range` as part of `Prototypes, Prototype Chains, Classes & Private `#Fields``."
      },
      {
        "line": "get score() { return this.#score; }",
        "explanation": "Executes or declares `get score() { return this.#score; }` as part of `Prototypes, Prototype Chains, Classes & Private `#Fields``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Prototypes, Prototype Chains, Classes & Private `#Fields``."
      },
      {
        "line": "const c = new Course('Web'); c.score = 94;",
        "explanation": "Executes or declares `const c = new Course('Web'); c.score = 94;` as part of `Prototypes, Prototype Chains, Classes & Private `#Fields``."
      }
    ],
    "whenAndWhere": [
      "Use Prototypes, Prototype Chains, Classes & Private `#Fields` when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Prototypes, Prototype Chains, Classes & Private `#Fields` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Prototypes, Prototype Chains, Classes & Private `#Fields`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "class C { #s=0; set s(v){this.#s=v;} get s(){return this.#s;} } const c=new C(); c.s=94; document.getElementById('out').textContent = 'Private #score = ' + c.s;",
      "description": "Modify the code tabs to observe how `Prototypes, Prototype Chains, Classes & Private `#Fields`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Prototypes, Prototype Chains, Classes & Private `#Fields`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Prototypes, Prototype Chains, Classes & Private `#Fields`",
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
        "wrongCode": "class User { constructor() { this._secret = 1; } } // underscore isn't actually private!",
        "whyItFails": "Any caller can still mutate `user._secret` directly.",
        "correctedCode": "Use true `#secret` private fields with validated getter/setter."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Prototypes, Prototype Chains, Classes & Private `#Fields` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Prototypes, Prototype Chains, Classes & Private `#Fields` inside the starter workspace.",
          "hints": [
            "Recall the core role of Prototypes, Prototype Chains, Classes & Private `#Fields`: Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level.",
            "Check the syntax key tokens: Prototypes, Prototype Chains, Classes & Private `#Fields`.",
            "Begin with: class Course {",
            "Full working snippet:\nclass Course {\n  #score = 0;\n  constructor(name) { this.name = name; }\n  set score(v) { if (v < 0 || v > 100) throw new RangeError('0..100'); this.#score = v; }\n  get score() { return this.#score; }\n}\nconst c = new Course('Web'); c.score = 94;\nconsole.log(c.name, c.score, Object.hasOwn(c, 'score'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Prototypes, Prototype Chains, Classes & Private `#Fields`."
          },
          "solutionSnippet": "class Course {\n  #score = 0;\n  constructor(name) { this.name = name; }\n  set score(v) { if (v < 0 || v > 100) throw new RangeError('0..100'); this.#score = v; }\n  get score() { return this.#score; }\n}\nconst c = new Course('Web'); c.score = 94;\nconsole.log(c.name, c.score, Object.hasOwn(c, 'score'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Prototypes, Prototype Chains, Classes & Private `#Fields` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Prototypes, Prototype Chains, Classes & Private `#Fields`."
          },
          "solutionSnippet": "class C { #s=0; set s(v){this.#s=v;} get s(){return this.#s;} } const c=new C(); c.s=94; document.getElementById('out').textContent = 'Private #score = ' + c.s;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Prototypes, Prototype Chains, Classes & Private `#Fields`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Prototypes, Prototype Chains, Classes & Private `#Fields`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Prototypes, Prototype Chains, Classes & Private `#Fields`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Prototypes, Prototype Chains, Classes & Private `#Fields`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "class C { #s=0; set s(v){this.#s=v;} get s(){return this.#s;} } const c=new C(); c.s=94; document.getElementById('out').textContent = 'Private #score = ' + c.s;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Prototypes, Prototype Chains, Classes & Private `#Fields` and state its primary syntax or role.",
          "modelAnswer": "Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level."
        },
        {
          "marks": 5,
          "question": "Explain why Prototypes, Prototype Chains, Classes & Private `#Fields` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`Object.hasOwn(inst, 'describe')` is `false` because methods reside on `Class.prototype`, saving memory. Example: `class Course {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Prototypes, Prototype Chains, Classes & Private `#Fields`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Prototypes, Prototype Chains, Classes & Private `#Fields` in one sentence?",
          "answer": "Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level."
        },
        {
          "question": "What common bug happens with Prototypes, Prototype Chains, Classes & Private `#Fields` and how do you fix it?",
          "answer": "Any caller can still mutate `user._secret` directly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level.",
        "Why: `Object.hasOwn(inst, 'describe')` is `false` because methods reside on `Class.prototype`, saving memory.",
        "Watch out: Any caller can still mutate `user._secret` directly."
      ],
      "keySyntax": [
        "class Course {",
        "#score = 0;",
        "constructor(name) { this.name = name; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Prototypes, Prototype Chains, Classes & Private `#Fields`.",
          "answer": "Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level."
        },
        {
          "prompt": "Fix this mistake: `class User { constructor() { this._secret = 1; } } // underscore isn't actually private!`",
          "answer": "Use true `#secret` private fields with validated getter/setter."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Prototypes, Prototype Chains, Classes & Private `#Fields``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Missing property lookups climb internal `[[Prototype]]` links up to `Object.prototype` -> `null`; ES classes define shared prototype methods and enforce `#private` encapsulation at language level. (`Object.hasOwn(inst, 'describe')` is `false` because methods reside on `Class.prototype`, saving memory.)"
    }
  },
  {
    "id": "m19-l04",
    "moduleId": "m19",
    "order": 4,
    "title": "ES Modules (`import` / `export`) & Encapsulation",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l03"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "es"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "ES Modules split large applications into single-responsibility files with explicit exports and isolated top-level scope.",
    "definition": "`export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise.",
    "whyItExists": "Browsers enforce strict CORS on `<script type=\"module\">`—serve modules over HTTP, never `file://`.",
    "syntax": {
      "code": "// math.mjs: export const add = (a, b) => a + b;\n// main.mjs: import { add } from './math.mjs';\nconst add = (a, b) => a + b;\nconsole.log('Module pattern sum:', add(4, 6));",
      "language": "javascript",
      "highlights": [
        "ES Modules (`import` / `export`) & Encapsulation"
      ]
    },
    "lineByLine": [
      {
        "line": "const add = (a, b) => a + b;",
        "explanation": "Executes or declares `const add = (a, b) => a + b;` as part of `ES Modules (`import` / `export`) & Encapsulation`."
      },
      {
        "line": "console.log('Module pattern sum:', add(4, 6));",
        "explanation": "Executes or declares `console.log('Module pattern sum:', add(4, 6));` as part of `ES Modules (`import` / `export`) & Encapsulation`."
      }
    ],
    "whenAndWhere": [
      "Use ES Modules (`import` / `export`) & Encapsulation when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing ES Modules (`import` / `export`) & Encapsulation for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `ES Modules (`import` / `export`) & Encapsulation` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "document.getElementById('out').textContent = 'ES Modules enforce strict mode + scoped bindings automatically.';",
      "description": "Modify the code tabs to observe how `ES Modules (`import` / `export`) & Encapsulation` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "ES Modules (`import` / `export`) & Encapsulation",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built ES Modules (`import` / `export`) & Encapsulation",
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
        "wrongCode": "// Mixing require() inside a browser ES module without bundler",
        "whyItFails": "`require` is CommonJS (Node), unavailable natively in browsers.",
        "correctedCode": "Use native `import` / `export` ES Modules cleanly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: ES Modules (`import` / `export`) & Encapsulation -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for ES Modules (`import` / `export`) & Encapsulation inside the starter workspace.",
          "hints": [
            "Recall the core role of ES Modules (`import` / `export`) & Encapsulation: `export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise.",
            "Check the syntax key tokens: ES Modules (`import` / `export`) & Encapsulation.",
            "Begin with: // math.mjs: export const add = (a, b) => a + b;",
            "Full working snippet:\n// math.mjs: export const add = (a, b) => a + b;\n// main.mjs: import { add } from './math.mjs';\nconst add = (a, b) => a + b;\nconsole.log('Module pattern sum:', add(4, 6));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for ES Modules (`import` / `export`) & Encapsulation."
          },
          "solutionSnippet": "// math.mjs: export const add = (a, b) => a + b;\n// main.mjs: import { add } from './math.mjs';\nconst add = (a, b) => a + b;\nconsole.log('Module pattern sum:', add(4, 6));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for ES Modules (`import` / `export`) & Encapsulation and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for ES Modules (`import` / `export`) & Encapsulation."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'ES Modules enforce strict mode + scoped bindings automatically.';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `ES Modules (`import` / `export`) & Encapsulation` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `ES Modules (`import` / `export`) & Encapsulation` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for ES Modules (`import` / `export`) & Encapsulation."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for ES Modules (`import` / `export`) & Encapsulation."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'ES Modules enforce strict mode + scoped bindings automatically.';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define ES Modules (`import` / `export`) & Encapsulation and state its primary syntax or role.",
          "modelAnswer": "`export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise."
        },
        {
          "marks": 5,
          "question": "Explain why ES Modules (`import` / `export`) & Encapsulation exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Browsers enforce strict CORS on `<script type=\"module\">`—serve modules over HTTP, never `file://`. Example: `// math.mjs: export const add = (a, b) => a + b;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `ES Modules (`import` / `export`) & Encapsulation` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is ES Modules (`import` / `export`) & Encapsulation in one sentence?",
          "answer": "`export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise."
        },
        {
          "question": "What common bug happens with ES Modules (`import` / `export`) & Encapsulation and how do you fix it?",
          "answer": "`require` is CommonJS (Node), unavailable natively in browsers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise.",
        "Why: Browsers enforce strict CORS on `<script type=\"module\">`—serve modules over HTTP, never `file://`.",
        "Watch out: `require` is CommonJS (Node), unavailable natively in browsers."
      ],
      "keySyntax": [
        "// math.mjs: export const add = (a, b) => a + b;",
        "// main.mjs: import { add } from './math.mjs';",
        "const add = (a, b) => a + b;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of ES Modules (`import` / `export`) & Encapsulation.",
          "answer": "`export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise."
        },
        {
          "prompt": "Fix this mistake: `// Mixing require() inside a browser ES module without bundler`",
          "answer": "Use native `import` / `export` ES Modules cleanly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `ES Modules (`import` / `export`) & Encapsulation`?",
      "options": [
        "`export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `export const x` creates named live exports; `export default` sets one default export; `import { x } from './mod.js'` imports explicitly; dynamic `import()` returns a lazy Promise. (Browsers enforce strict CORS on `<script type=\"module\">`—serve modules over HTTP, never `file://`.)"
    }
  },
  {
    "id": "m19-l05",
    "moduleId": "m19",
    "order": 5,
    "title": "Error Handling (`try / catch / finally`) & Custom Errors",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l04"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "error"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Throw descriptive `Error` subclasses on invalid invariants and catch at boundaries capable of recovering or reporting safely.",
    "definition": "`try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling.",
    "whyItExists": "Never `return` inside `finally`—it silently swallows earlier errors and return values!",
    "syntax": {
      "code": "class ValidationError extends Error {}\ntry {\n  throw new ValidationError('Score must be <= 100');\n} catch (err) {\n  console.log(err instanceof ValidationError, err.message);\n}",
      "language": "javascript",
      "highlights": [
        "Error Handling (`try / catch / finally`) & Custom Errors"
      ]
    },
    "lineByLine": [
      {
        "line": "class ValidationError extends Error {}",
        "explanation": "Executes or declares `class ValidationError extends Error {}` as part of `Error Handling (`try / catch / finally`) & Custom Errors`."
      },
      {
        "line": "try {",
        "explanation": "Executes or declares `try {` as part of `Error Handling (`try / catch / finally`) & Custom Errors`."
      },
      {
        "line": "throw new ValidationError('Score must be <= 100');",
        "explanation": "Executes or declares `throw new ValidationError('Score must be <= 100');` as part of `Error Handling (`try / catch / finally`) & Custom Errors`."
      },
      {
        "line": "} catch (err) {",
        "explanation": "Executes or declares `} catch (err) {` as part of `Error Handling (`try / catch / finally`) & Custom Errors`."
      },
      {
        "line": "console.log(err instanceof ValidationError, err.message);",
        "explanation": "Executes or declares `console.log(err instanceof ValidationError, err.mess` as part of `Error Handling (`try / catch / finally`) & Custom Errors`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Error Handling (`try / catch / finally`) & Custom Errors`."
      }
    ],
    "whenAndWhere": [
      "Use Error Handling (`try / catch / finally`) & Custom Errors when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Error Handling (`try / catch / finally`) & Custom Errors for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Error Handling (`try / catch / finally`) & Custom Errors` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "class VError extends Error {} try { throw new VError('Invalid mark'); } catch(e) { document.getElementById('out').textContent = e.message; }",
      "description": "Modify the code tabs to observe how `Error Handling (`try / catch / finally`) & Custom Errors` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Error Handling (`try / catch / finally`) & Custom Errors",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Error Handling (`try / catch / finally`) & Custom Errors",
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
        "wrongCode": "try { risky(); } catch (e) {} // silent swallowing!",
        "whyItFails": "Silently hides failures making debugging impossible.",
        "correctedCode": "Handle recovery explicitly or log context safely without leaking user secrets."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Error Handling (`try / catch / finally`) & Custom Errors -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Error Handling (`try / catch / finally`) & Custom Errors inside the starter workspace.",
          "hints": [
            "Recall the core role of Error Handling (`try / catch / finally`) & Custom Errors: `try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling.",
            "Check the syntax key tokens: Error Handling (`try / catch / finally`) & Custom Errors.",
            "Begin with: class ValidationError extends Error {}",
            "Full working snippet:\nclass ValidationError extends Error {}\ntry {\n  throw new ValidationError('Score must be <= 100');\n} catch (err) {\n  console.log(err instanceof ValidationError, err.message);\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Error Handling (`try / catch / finally`) & Custom Errors."
          },
          "solutionSnippet": "class ValidationError extends Error {}\ntry {\n  throw new ValidationError('Score must be <= 100');\n} catch (err) {\n  console.log(err instanceof ValidationError, err.message);\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Error Handling (`try / catch / finally`) & Custom Errors and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Error Handling (`try / catch / finally`) & Custom Errors."
          },
          "solutionSnippet": "class VError extends Error {} try { throw new VError('Invalid mark'); } catch(e) { document.getElementById('out').textContent = e.message; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Error Handling (`try / catch / finally`) & Custom Errors` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Error Handling (`try / catch / finally`) & Custom Errors` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Error Handling (`try / catch / finally`) & Custom Errors."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Error Handling (`try / catch / finally`) & Custom Errors."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "class VError extends Error {} try { throw new VError('Invalid mark'); } catch(e) { document.getElementById('out').textContent = e.message; }"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Error Handling (`try / catch / finally`) & Custom Errors and state its primary syntax or role.",
          "modelAnswer": "`try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling."
        },
        {
          "marks": 5,
          "question": "Explain why Error Handling (`try / catch / finally`) & Custom Errors exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Never `return` inside `finally`—it silently swallows earlier errors and return values! Example: `class ValidationError extends Error {}`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Error Handling (`try / catch / finally`) & Custom Errors` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Error Handling (`try / catch / finally`) & Custom Errors in one sentence?",
          "answer": "`try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling."
        },
        {
          "question": "What common bug happens with Error Handling (`try / catch / finally`) & Custom Errors and how do you fix it?",
          "answer": "Silently hides failures making debugging impossible."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling.",
        "Why: Never `return` inside `finally`—it silently swallows earlier errors and return values!",
        "Watch out: Silently hides failures making debugging impossible."
      ],
      "keySyntax": [
        "class ValidationError extends Error {}",
        "try {",
        "throw new ValidationError('Score must be <= 100');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Error Handling (`try / catch / finally`) & Custom Errors.",
          "answer": "`try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling."
        },
        {
          "prompt": "Fix this mistake: `try { risky(); } catch (e) {} // silent swallowing!`",
          "answer": "Handle recovery explicitly or log context safely without leaking user secrets."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Error Handling (`try / catch / finally`) & Custom Errors`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministi",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `try/catch` intercepts thrown errors synchronously or in `await` continuations; `finally` runs cleanup deterministically; custom classes extend `Error` for structured handling. (Never `return` inside `finally`—it silently swallows earlier errors and return values!)"
    }
  },
  {
    "id": "m19-l06",
    "moduleId": "m19",
    "order": 6,
    "title": "Regular Expressions (`RegExp`), Iterators & Generators",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l05"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "regular"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Bounded regexes validate structured patterns (`^[A-Z]{3}-[0-9]{3}$`), while Generators (`function*`) pause and yield lazy sequences on demand.",
    "definition": "Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`.",
    "whyItExists": "Security warning: avoid nested ambiguous quantifiers `(a+)+` which cause catastrophic ReDoS backtracking on near-miss inputs!",
    "syntax": {
      "code": "const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;\nconst m = idRe.exec('CSE-106');\nfunction* seq() { yield 1; yield 2; yield 3; }\nconsole.log(m?.groups, [...seq()]);",
      "language": "javascript",
      "highlights": [
        "Regular Expressions (`RegExp`), Iterators & Generators"
      ]
    },
    "lineByLine": [
      {
        "line": "const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;",
        "explanation": "Executes or declares `const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u` as part of `Regular Expressions (`RegExp`), Iterators & Generators`."
      },
      {
        "line": "const m = idRe.exec('CSE-106');",
        "explanation": "Executes or declares `const m = idRe.exec('CSE-106');` as part of `Regular Expressions (`RegExp`), Iterators & Generators`."
      },
      {
        "line": "function* seq() { yield 1; yield 2; yield 3; }",
        "explanation": "Executes or declares `function* seq() { yield 1; yield 2; yield 3; }` as part of `Regular Expressions (`RegExp`), Iterators & Generators`."
      },
      {
        "line": "console.log(m?.groups, [...seq()]);",
        "explanation": "Executes or declares `console.log(m?.groups, [...seq()]);` as part of `Regular Expressions (`RegExp`), Iterators & Generators`."
      }
    ],
    "whenAndWhere": [
      "Use Regular Expressions (`RegExp`), Iterators & Generators when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Regular Expressions (`RegExp`), Iterators & Generators for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Regular Expressions (`RegExp`), Iterators & Generators` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const m = /^(?<d>[A-Z]{3})-(?<n>[0-9]{3})$/.exec('CSE-106'); document.getElementById('out').textContent = `${m.groups.d} #${m.groups.n}`;",
      "description": "Modify the code tabs to observe how `Regular Expressions (`RegExp`), Iterators & Generators` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Regular Expressions (`RegExp`), Iterators & Generators",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Regular Expressions (`RegExp`), Iterators & Generators",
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
        "wrongCode": "const badRe = /(a+)+$/; // vulnerable to exponential backtracking!",
        "whyItFails": "Crafted near-miss strings freeze the Node/browser thread.",
        "correctedCode": "Bound lengths and simplify character groups cleanly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Regular Expressions (`RegExp`), Iterators & Generators -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Regular Expressions (`RegExp`), Iterators & Generators inside the starter workspace.",
          "hints": [
            "Recall the core role of Regular Expressions (`RegExp`), Iterators & Generators: Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`.",
            "Check the syntax key tokens: Regular Expressions (`RegExp`), Iterators & Generators.",
            "Begin with: const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;",
            "Full working snippet:\nconst idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;\nconst m = idRe.exec('CSE-106');\nfunction* seq() { yield 1; yield 2; yield 3; }\nconsole.log(m?.groups, [...seq()]);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Regular Expressions (`RegExp`), Iterators & Generators."
          },
          "solutionSnippet": "const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;\nconst m = idRe.exec('CSE-106');\nfunction* seq() { yield 1; yield 2; yield 3; }\nconsole.log(m?.groups, [...seq()]);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Regular Expressions (`RegExp`), Iterators & Generators and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Regular Expressions (`RegExp`), Iterators & Generators."
          },
          "solutionSnippet": "const m = /^(?<d>[A-Z]{3})-(?<n>[0-9]{3})$/.exec('CSE-106'); document.getElementById('out').textContent = `${m.groups.d} #${m.groups.n}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Regular Expressions (`RegExp`), Iterators & Generators` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Regular Expressions (`RegExp`), Iterators & Generators` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Regular Expressions (`RegExp`), Iterators & Generators."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Regular Expressions (`RegExp`), Iterators & Generators."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const m = /^(?<d>[A-Z]{3})-(?<n>[0-9]{3})$/.exec('CSE-106'); document.getElementById('out').textContent = `${m.groups.d} #${m.groups.n}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Regular Expressions (`RegExp`), Iterators & Generators and state its primary syntax or role.",
          "modelAnswer": "Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`."
        },
        {
          "marks": 5,
          "question": "Explain why Regular Expressions (`RegExp`), Iterators & Generators exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Security warning: avoid nested ambiguous quantifiers `(a+)+` which cause catastrophic ReDoS backtracking on near-miss inputs! Example: `const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Regular Expressions (`RegExp`), Iterators & Generators` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Regular Expressions (`RegExp`), Iterators & Generators in one sentence?",
          "answer": "Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`."
        },
        {
          "question": "What common bug happens with Regular Expressions (`RegExp`), Iterators & Generators and how do you fix it?",
          "answer": "Crafted near-miss strings freeze the Node/browser thread."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`.",
        "Why: Security warning: avoid nested ambiguous quantifiers `(a+)+` which cause catastrophic ReDoS backtracking on near-miss inputs!",
        "Watch out: Crafted near-miss strings freeze the Node/browser thread."
      ],
      "keySyntax": [
        "const idRe = /^(?<dept>[A-Z]{3})-(?<num>[0-9]{3})$/u;",
        "const m = idRe.exec('CSE-106');",
        "function* seq() { yield 1; yield 2; yield 3; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Regular Expressions (`RegExp`), Iterators & Generators.",
          "answer": "Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`."
        },
        {
          "prompt": "Fix this mistake: `const badRe = /(a+)+$/; // vulnerable to exponential backtracking!`",
          "answer": "Bound lengths and simplify character groups cleanly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Regular Expressions (`RegExp`), Iterators & Generators`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Regular expressions match character patterns using anchors (`^`, `$`), classes (`[A-Z]`), quantifiers (`{3}`), and Unicode flag `u`; generators expose `[Symbol.iterator]` yielding `{ value, done }`. (Security warning: avoid nested ambiguous quantifiers `(a+)+` which cause catastrophic ReDoS backtracking on near-miss inputs!)"
    }
  },
  {
    "id": "m19-l07",
    "moduleId": "m19",
    "order": 7,
    "title": "Asynchronous Execution: Event Loop, Task Queue & Microtasks",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l06"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "asynchronous"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Predict why `Promise.resolve().then(...)` ALWAYS runs BEFORE `setTimeout(..., 0)`!",
    "definition": "After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting.",
    "whyItExists": "Endless recursive microtasks starve browser painting and timers indefinitely!",
    "syntax": {
      "code": "const trace = [];\ntrace.push('1: Sync start');\nsetTimeout(() => trace.push('4: Timer task'), 0);\nPromise.resolve().then(() => trace.push('3: Promise microtask'));\ntrace.push('2: Sync end');\nsetTimeout(() => console.log(trace), 20);",
      "language": "javascript",
      "highlights": [
        "Asynchronous Execution: Event Loop, Task Queue & Microtasks"
      ]
    },
    "lineByLine": [
      {
        "line": "const trace = [];",
        "explanation": "Executes or declares `const trace = [];` as part of `Asynchronous Execution: Event Loop, Task Queue & Microtasks`."
      },
      {
        "line": "trace.push('1: Sync start');",
        "explanation": "Executes or declares `trace.push('1: Sync start');` as part of `Asynchronous Execution: Event Loop, Task Queue & Microtasks`."
      },
      {
        "line": "setTimeout(() => trace.push('4: Timer task'), 0);",
        "explanation": "Executes or declares `setTimeout(() => trace.push('4: Timer task'), 0);` as part of `Asynchronous Execution: Event Loop, Task Queue & Microtasks`."
      },
      {
        "line": "Promise.resolve().then(() => trace.push('3: Promise microtask'));",
        "explanation": "Executes or declares `Promise.resolve().then(() => trace.push('3: Promise ` as part of `Asynchronous Execution: Event Loop, Task Queue & Microtasks`."
      },
      {
        "line": "trace.push('2: Sync end');",
        "explanation": "Executes or declares `trace.push('2: Sync end');` as part of `Asynchronous Execution: Event Loop, Task Queue & Microtasks`."
      },
      {
        "line": "setTimeout(() => console.log(trace), 20);",
        "explanation": "Executes or declares `setTimeout(() => console.log(trace), 20);` as part of `Asynchronous Execution: Event Loop, Task Queue & Microtasks`."
      }
    ],
    "whenAndWhere": [
      "Use Asynchronous Execution: Event Loop, Task Queue & Microtasks when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Asynchronous Execution: Event Loop, Task Queue & Microtasks for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Asynchronous Execution: Event Loop, Task Queue & Microtasks` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\">Running event loop trace...</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const t=[]; t.push('A'); setTimeout(()=>{t.push('timer'); document.getElementById('out').textContent = t.join(' -> ');},0); Promise.resolve().then(()=>t.push('microtask')); t.push('B');",
      "description": "Modify the code tabs to observe how `Asynchronous Execution: Event Loop, Task Queue & Microtasks` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Asynchronous Execution: Event Loop, Task Queue & Microtasks",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Asynchronous Execution: Event Loop, Task Queue & Microtasks",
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
        "wrongCode": "// Assuming setTimeout(fn, 0) executes immediately or before resolved Promises",
        "whyItFails": "Timer callbacks sit in the macrotask queue until stack AND microtask queue empty.",
        "correctedCode": "Remember: Sync Stack -> Microtasks -> Paint/Next Macrotask."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Asynchronous Execution: Event Loop, Task Queue & Microtasks -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Asynchronous Execution: Event Loop, Task Queue & Microtasks inside the starter workspace.",
          "hints": [
            "Recall the core role of Asynchronous Execution: Event Loop, Task Queue & Microtasks: After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting.",
            "Check the syntax key tokens: Asynchronous Execution: Event Loop, Task Queue & Microtasks.",
            "Begin with: const trace = [];",
            "Full working snippet:\nconst trace = [];\ntrace.push('1: Sync start');\nsetTimeout(() => trace.push('4: Timer task'), 0);\nPromise.resolve().then(() => trace.push('3: Promise microtask'));\ntrace.push('2: Sync end');\nsetTimeout(() => console.log(trace), 20);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Asynchronous Execution: Event Loop, Task Queue & Microtasks."
          },
          "solutionSnippet": "const trace = [];\ntrace.push('1: Sync start');\nsetTimeout(() => trace.push('4: Timer task'), 0);\nPromise.resolve().then(() => trace.push('3: Promise microtask'));\ntrace.push('2: Sync end');\nsetTimeout(() => console.log(trace), 20);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Asynchronous Execution: Event Loop, Task Queue & Microtasks and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\">Running event loop trace...</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Asynchronous Execution: Event Loop, Task Queue & Microtasks."
          },
          "solutionSnippet": "const t=[]; t.push('A'); setTimeout(()=>{t.push('timer'); document.getElementById('out').textContent = t.join(' -> ');},0); Promise.resolve().then(()=>t.push('microtask')); t.push('B');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Asynchronous Execution: Event Loop, Task Queue & Microtasks` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Asynchronous Execution: Event Loop, Task Queue & Microtasks` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Asynchronous Execution: Event Loop, Task Queue & Microtasks."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Asynchronous Execution: Event Loop, Task Queue & Microtasks."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\">Running event loop trace...</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const t=[]; t.push('A'); setTimeout(()=>{t.push('timer'); document.getElementById('out').textContent = t.join(' -> ');},0); Promise.resolve().then(()=>t.push('microtask')); t.push('B');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Asynchronous Execution: Event Loop, Task Queue & Microtasks and state its primary syntax or role.",
          "modelAnswer": "After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting."
        },
        {
          "marks": 5,
          "question": "Explain why Asynchronous Execution: Event Loop, Task Queue & Microtasks exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Endless recursive microtasks starve browser painting and timers indefinitely! Example: `const trace = [];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Asynchronous Execution: Event Loop, Task Queue & Microtasks` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Asynchronous Execution: Event Loop, Task Queue & Microtasks in one sentence?",
          "answer": "After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting."
        },
        {
          "question": "What common bug happens with Asynchronous Execution: Event Loop, Task Queue & Microtasks and how do you fix it?",
          "answer": "Timer callbacks sit in the macrotask queue until stack AND microtask queue empty."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting.",
        "Why: Endless recursive microtasks starve browser painting and timers indefinitely!",
        "Watch out: Timer callbacks sit in the macrotask queue until stack AND microtask queue empty."
      ],
      "keySyntax": [
        "const trace = [];",
        "trace.push('1: Sync start');",
        "setTimeout(() => trace.push('4: Timer task'), 0);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Asynchronous Execution: Event Loop, Task Queue & Microtasks.",
          "answer": "After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting."
        },
        {
          "prompt": "Fix this mistake: `// Assuming setTimeout(fn, 0) executes immediately or before resolved Promises`",
          "answer": "Remember: Sync Stack -> Microtasks -> Paint/Next Macrotask."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Asynchronous Execution: Event Loop, Task Queue & Microtasks`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueM"
      ],
      "correctIndex": 3,
      "explanation": "Correct: After each synchronous Call Stack finishes, the Event Loop drains ALL queued Microtasks (Promise callbacks, `queueMicrotask`) completely before picking one Macrotask (`setTimeout`, DOM click) and painting. (Endless recursive microtasks starve browser painting and timers indefinitely!)"
    },
    "labId": "lab-event-loop"
  },
  {
    "id": "m19-l08",
    "moduleId": "m19",
    "order": 8,
    "title": "Promises & Chaining (Pending, Fulfilled, Rejected)",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l07"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "promises"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "A Promise wraps an eventual asynchronous outcome that settles at most once and always fires `.then`/`.catch` asynchronously.",
    "definition": "Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly.",
    "whyItExists": "Forgetting `.catch()` triggers `unhandledrejection` errors in browsers and Node.",
    "syntax": {
      "code": "const wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));\nwait(10, 'Resolved cleanly').then(v => console.log(v));",
      "language": "javascript",
      "highlights": [
        "Promises & Chaining (Pending, Fulfilled, Rejected)"
      ]
    },
    "lineByLine": [
      {
        "line": "const wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));",
        "explanation": "Executes or declares `const wait = (ms, val) => new Promise(res => setTime` as part of `Promises & Chaining (Pending, Fulfilled, Rejected)`."
      },
      {
        "line": "wait(10, 'Resolved cleanly').then(v => console.log(v));",
        "explanation": "Executes or declares `wait(10, 'Resolved cleanly').then(v => console.log(v` as part of `Promises & Chaining (Pending, Fulfilled, Rejected)`."
      }
    ],
    "whenAndWhere": [
      "Use Promises & Chaining (Pending, Fulfilled, Rejected) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Promises & Chaining (Pending, Fulfilled, Rejected) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Promises & Chaining (Pending, Fulfilled, Rejected)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "Promise.resolve('Settled once!').then(v => { document.getElementById('out').textContent = v; });",
      "description": "Modify the code tabs to observe how `Promises & Chaining (Pending, Fulfilled, Rejected)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Promises & Chaining (Pending, Fulfilled, Rejected)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Promises & Chaining (Pending, Fulfilled, Rejected)",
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
        "wrongCode": "new Promise((res) => { /* never calls res() or rej() */ });",
        "whyItFails": "Promise hangs pending forever, leaking awaiting handlers.",
        "correctedCode": "Always settle on both success and failure (or supply timeout/AbortSignal)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Promises & Chaining (Pending, Fulfilled, Rejected) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Promises & Chaining (Pending, Fulfilled, Rejected) inside the starter workspace.",
          "hints": [
            "Recall the core role of Promises & Chaining (Pending, Fulfilled, Rejected): Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly.",
            "Check the syntax key tokens: Promises & Chaining (Pending, Fulfilled, Rejected).",
            "Begin with: const wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));",
            "Full working snippet:\nconst wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));\nwait(10, 'Resolved cleanly').then(v => console.log(v));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Promises & Chaining (Pending, Fulfilled, Rejected)."
          },
          "solutionSnippet": "const wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));\nwait(10, 'Resolved cleanly').then(v => console.log(v));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Promises & Chaining (Pending, Fulfilled, Rejected) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\">Waiting...</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Promises & Chaining (Pending, Fulfilled, Rejected)."
          },
          "solutionSnippet": "Promise.resolve('Settled once!').then(v => { document.getElementById('out').textContent = v; });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Promises & Chaining (Pending, Fulfilled, Rejected)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Promises & Chaining (Pending, Fulfilled, Rejected)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Promises & Chaining (Pending, Fulfilled, Rejected)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Promises & Chaining (Pending, Fulfilled, Rejected)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\">Waiting...</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "Promise.resolve('Settled once!').then(v => { document.getElementById('out').textContent = v; });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Promises & Chaining (Pending, Fulfilled, Rejected) and state its primary syntax or role.",
          "modelAnswer": "Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Promises & Chaining (Pending, Fulfilled, Rejected) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Forgetting `.catch()` triggers `unhandledrejection` errors in browsers and Node. Example: `const wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Promises & Chaining (Pending, Fulfilled, Rejected)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Promises & Chaining (Pending, Fulfilled, Rejected) in one sentence?",
          "answer": "Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly."
        },
        {
          "question": "What common bug happens with Promises & Chaining (Pending, Fulfilled, Rejected) and how do you fix it?",
          "answer": "Promise hangs pending forever, leaking awaiting handlers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly.",
        "Why: Forgetting `.catch()` triggers `unhandledrejection` errors in browsers and Node.",
        "Watch out: Promise hangs pending forever, leaking awaiting handlers."
      ],
      "keySyntax": [
        "const wait = (ms, val) => new Promise(res => setTimeout(() => res(val), ms));",
        "wait(10, 'Resolved cleanly').then(v => console.log(v));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Promises & Chaining (Pending, Fulfilled, Rejected).",
          "answer": "Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly."
        },
        {
          "prompt": "Fix this mistake: `new Promise((res) => { /* never calls res() or rej() */ });`",
          "answer": "Always settle on both success and failure (or supply timeout/AbortSignal)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Promises & Chaining (Pending, Fulfilled, Rejected)`?",
      "options": [
        "Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Promises transition monotonically from `pending` to `fulfilled` or `rejected`; `.then()`, `.catch()`, and `.finally()` compose values and handle rejections cleanly. (Forgetting `.catch()` triggers `unhandledrejection` errors in browsers and Node.)"
    },
    "labId": "lab-promises"
  },
  {
    "id": "m19-l09",
    "moduleId": "m19",
    "order": 9,
    "title": "`async` / `await` & Sequential vs Parallel Pitfalls",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l08"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "`async`"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`async/await` lets asynchronous promise chains read like linear synchronous steps while never blocking the main thread.",
    "definition": "`async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run.",
    "whyItExists": "`array.forEach(async item => ...)` does NOT wait for promises—use `for...of` (serial) or `Promise.all(array.map(...))` (parallel)!",
    "syntax": {
      "code": "async function load() {\n  const val = await Promise.resolve('Loaded cleanly');\n  console.log(val);\n}\nvoid load();",
      "language": "javascript",
      "highlights": [
        "`async` / `await` & Sequential vs Parallel Pitfalls"
      ]
    },
    "lineByLine": [
      {
        "line": "async function load() {",
        "explanation": "Executes or declares `async function load() {` as part of ``async` / `await` & Sequential vs Parallel Pitfalls`."
      },
      {
        "line": "const val = await Promise.resolve('Loaded cleanly');",
        "explanation": "Executes or declares `const val = await Promise.resolve('Loaded cleanly');` as part of ``async` / `await` & Sequential vs Parallel Pitfalls`."
      },
      {
        "line": "console.log(val);",
        "explanation": "Executes or declares `console.log(val);` as part of ``async` / `await` & Sequential vs Parallel Pitfalls`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of ``async` / `await` & Sequential vs Parallel Pitfalls`."
      },
      {
        "line": "void load();",
        "explanation": "Executes or declares `void load();` as part of ``async` / `await` & Sequential vs Parallel Pitfalls`."
      }
    ],
    "whenAndWhere": [
      "Use `async` / `await` & Sequential vs Parallel Pitfalls when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `async` / `await` & Sequential vs Parallel Pitfalls for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``async` / `await` & Sequential vs Parallel Pitfalls` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "(async()=>{ const v = await Promise.resolve('Async/Await Done'); document.getElementById('out').textContent = v; })();",
      "description": "Modify the code tabs to observe how ``async` / `await` & Sequential vs Parallel Pitfalls` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`async` / `await` & Sequential vs Parallel Pitfalls",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `async` / `await` & Sequential vs Parallel Pitfalls",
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
        "wrongCode": "items.forEach(async item => await save(item)); console.log('All saved!');",
        "whyItFails": "`forEach` ignores returned Promises and logs 'All saved!' before saves complete.",
        "correctedCode": "await Promise.all(items.map(item => save(item)));"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `async` / `await` & Sequential vs Parallel Pitfalls -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `async` / `await` & Sequential vs Parallel Pitfalls inside the starter workspace.",
          "hints": [
            "Recall the core role of `async` / `await` & Sequential vs Parallel Pitfalls: `async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run.",
            "Check the syntax key tokens: `async` / `await` & Sequential vs Parallel Pitfalls.",
            "Begin with: async function load() {",
            "Full working snippet:\nasync function load() {\n  const val = await Promise.resolve('Loaded cleanly');\n  console.log(val);\n}\nvoid load();"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `async` / `await` & Sequential vs Parallel Pitfalls."
          },
          "solutionSnippet": "async function load() {\n  const val = await Promise.resolve('Loaded cleanly');\n  console.log(val);\n}\nvoid load();"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `async` / `await` & Sequential vs Parallel Pitfalls and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `async` / `await` & Sequential vs Parallel Pitfalls."
          },
          "solutionSnippet": "(async()=>{ const v = await Promise.resolve('Async/Await Done'); document.getElementById('out').textContent = v; })();"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``async` / `await` & Sequential vs Parallel Pitfalls` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``async` / `await` & Sequential vs Parallel Pitfalls` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `async` / `await` & Sequential vs Parallel Pitfalls."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `async` / `await` & Sequential vs Parallel Pitfalls."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "(async()=>{ const v = await Promise.resolve('Async/Await Done'); document.getElementById('out').textContent = v; })();"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `async` / `await` & Sequential vs Parallel Pitfalls and state its primary syntax or role.",
          "modelAnswer": "`async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run."
        },
        {
          "marks": 5,
          "question": "Explain why `async` / `await` & Sequential vs Parallel Pitfalls exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`array.forEach(async item => ...)` does NOT wait for promises—use `for...of` (serial) or `Promise.all(array.map(...))` (parallel)! Example: `async function load() {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``async` / `await` & Sequential vs Parallel Pitfalls` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `async` / `await` & Sequential vs Parallel Pitfalls in one sentence?",
          "answer": "`async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run."
        },
        {
          "question": "What common bug happens with `async` / `await` & Sequential vs Parallel Pitfalls and how do you fix it?",
          "answer": "`forEach` ignores returned Promises and logs 'All saved!' before saves complete."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run.",
        "Why: `array.forEach(async item => ...)` does NOT wait for promises—use `for...of` (serial) or `Promise.all(array.map(...))` (parallel)!",
        "Watch out: `forEach` ignores returned Promises and logs 'All saved!' before saves complete."
      ],
      "keySyntax": [
        "async function load() {",
        "const val = await Promise.resolve('Loaded cleanly');",
        "console.log(val);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `async` / `await` & Sequential vs Parallel Pitfalls.",
          "answer": "`async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run."
        },
        {
          "prompt": "Fix this mistake: `items.forEach(async item => await save(item)); console.log('All saved!');`",
          "answer": "await Promise.all(items.map(item => save(item)));"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``async` / `await` & Sequential vs Parallel Pitfalls`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while le",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `async function` always returns a Promise; `await` pauses only that function's continuation via microtasks while letting other UI events run. (`array.forEach(async item => ...)` does NOT wait for promises—use `for...of` (serial) or `Promise.all(array.map(...))` (parallel)!)"
    }
  },
  {
    "id": "m19-l10",
    "moduleId": "m19",
    "order": 10,
    "title": "Promise Combinators (`all`, `allSettled`, `race`, `any`)",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l09"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "promise"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Choose the exact combinator matching whether all requests must succeed (`all`), every status should report (`allSettled`), or first response wins (`race`/`any`).",
    "definition": "`Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled.",
    "whyItExists": "`Promise.all` does NOT cancel remaining fetches on failure—pass `AbortController` when cancellation is needed.",
    "syntax": {
      "code": "Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])\n  .then(res => console.log(res.map(x => x.status)));",
      "language": "javascript",
      "highlights": [
        "Promise Combinators (`all`, `allSettled`, `race`, `any`)"
      ]
    },
    "lineByLine": [
      {
        "line": "Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])",
        "explanation": "Executes or declares `Promise.allSettled([Promise.resolve('OK'), Promise.r` as part of `Promise Combinators (`all`, `allSettled`, `race`, `any`)`."
      },
      {
        "line": ".then(res => console.log(res.map(x => x.status)));",
        "explanation": "Executes or declares `.then(res => console.log(res.map(x => x.status)));` as part of `Promise Combinators (`all`, `allSettled`, `race`, `any`)`."
      }
    ],
    "whenAndWhere": [
      "Use Promise Combinators (`all`, `allSettled`, `race`, `any`) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Promise Combinators (`all`, `allSettled`, `race`, `any`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Promise Combinators (`all`, `allSettled`, `race`, `any`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "Promise.allSettled([Promise.resolve(1), Promise.reject('e')]).then(r=>{ document.getElementById('out').textContent = r.map(x=>x.status).join(', '); });",
      "description": "Modify the code tabs to observe how `Promise Combinators (`all`, `allSettled`, `race`, `any`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Promise Combinators (`all`, `allSettled`, `race`, `any`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Promise Combinators (`all`, `allSettled`, `race`, `any`)",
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
        "wrongCode": "/* Awaiting 3 independent fetches sequentially with 3 consecutive awaits */",
        "whyItFails": "Triples total wait latency unnecessarily.",
        "correctedCode": "Start independent fetches concurrently with `await Promise.all([...])`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Promise Combinators (`all`, `allSettled`, `race`, `any`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Promise Combinators (`all`, `allSettled`, `race`, `any`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Promise Combinators (`all`, `allSettled`, `race`, `any`): `Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled.",
            "Check the syntax key tokens: Promise Combinators (`all`, `allSettled`, `race`, `any`).",
            "Begin with: Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])",
            "Full working snippet:\nPromise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])\n  .then(res => console.log(res.map(x => x.status)));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Promise Combinators (`all`, `allSettled`, `race`, `any`)."
          },
          "solutionSnippet": "Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])\n  .then(res => console.log(res.map(x => x.status)));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Promise Combinators (`all`, `allSettled`, `race`, `any`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Promise Combinators (`all`, `allSettled`, `race`, `any`)."
          },
          "solutionSnippet": "Promise.allSettled([Promise.resolve(1), Promise.reject('e')]).then(r=>{ document.getElementById('out').textContent = r.map(x=>x.status).join(', '); });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Promise Combinators (`all`, `allSettled`, `race`, `any`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Promise Combinators (`all`, `allSettled`, `race`, `any`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Promise Combinators (`all`, `allSettled`, `race`, `any`)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Promise Combinators (`all`, `allSettled`, `race`, `any`)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "Promise.allSettled([Promise.resolve(1), Promise.reject('e')]).then(r=>{ document.getElementById('out').textContent = r.map(x=>x.status).join(', '); });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Promise Combinators (`all`, `allSettled`, `race`, `any`) and state its primary syntax or role.",
          "modelAnswer": "`Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled."
        },
        {
          "marks": 5,
          "question": "Explain why Promise Combinators (`all`, `allSettled`, `race`, `any`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`Promise.all` does NOT cancel remaining fetches on failure—pass `AbortController` when cancellation is needed. Example: `Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Promise Combinators (`all`, `allSettled`, `race`, `any`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Promise Combinators (`all`, `allSettled`, `race`, `any`) in one sentence?",
          "answer": "`Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled."
        },
        {
          "question": "What common bug happens with Promise Combinators (`all`, `allSettled`, `race`, `any`) and how do you fix it?",
          "answer": "Triples total wait latency unnecessarily."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled.",
        "Why: `Promise.all` does NOT cancel remaining fetches on failure—pass `AbortController` when cancellation is needed.",
        "Watch out: Triples total wait latency unnecessarily."
      ],
      "keySyntax": [
        "Promise.allSettled([Promise.resolve('OK'), Promise.reject(new Error('Fail'))])",
        ".then(res => console.log(res.map(x => x.status)));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Promise Combinators (`all`, `allSettled`, `race`, `any`).",
          "answer": "`Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled."
        },
        {
          "prompt": "Fix this mistake: `/* Awaiting 3 independent fetches sequentially with 3 consecutive awaits */`",
          "answer": "Start independent fetches concurrently with `await Promise.all([...])`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Promise Combinators (`all`, `allSettled`, `race`, `any`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `Promise.all` fails fast on first rejection; `Promise.allSettled` returns `{ status, value|reason }` for every item; `Promise.race` takes first settled; `Promise.any` takes first fulfilled. (`Promise.all` does NOT cancel remaining fetches on failure—pass `AbortController` when cancellation is needed.)"
    },
    "labId": "lab-promises"
  },
  {
    "id": "m19-l11",
    "moduleId": "m19",
    "order": 11,
    "title": "Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l10"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "typed"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Binary file hashing, WebSockets, and Canvas manipulate raw memory buffers cleanly via `ArrayBuffer` views.",
    "definition": "`ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes.",
    "whyItExists": "Distinguish byte count vs JS string UTF-16 `.length` when enforcing upload/packet limits.",
    "syntax": {
      "code": "const bytes = new TextEncoder().encode('Web ✓');\nconsole.log('UTF-8 byte length:', bytes.length, new TextDecoder().decode(bytes));",
      "language": "javascript",
      "highlights": [
        "Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder"
      ]
    },
    "lineByLine": [
      {
        "line": "const bytes = new TextEncoder().encode('Web ✓');",
        "explanation": "Executes or declares `const bytes = new TextEncoder().encode('Web ✓');` as part of `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder`."
      },
      {
        "line": "console.log('UTF-8 byte length:', bytes.length, new TextDecoder().decode(bytes));",
        "explanation": "Executes or declares `console.log('UTF-8 byte length:', bytes.length, new ` as part of `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder`."
      }
    ],
    "whenAndWhere": [
      "Use Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const b = new TextEncoder().encode('Web ✓'); document.getElementById('out').textContent = 'Bytes: ' + b.length + ' vs Chars: ' + 'Web ✓'.length;",
      "description": "Modify the code tabs to observe how `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder",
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
        "wrongCode": "const kb = payload.length; // counting UTF-16 units as exact UTF-8 byte count",
        "whyItFails": "Multibyte emojis or Devanagari text expand 3–4 bytes per char in UTF-8.",
        "correctedCode": "Measure UTF-8 bytes via `new TextEncoder().encode(str).length`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder inside the starter workspace.",
          "hints": [
            "Recall the core role of Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder: `ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes.",
            "Check the syntax key tokens: Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder.",
            "Begin with: const bytes = new TextEncoder().encode('Web ✓');",
            "Full working snippet:\nconst bytes = new TextEncoder().encode('Web ✓');\nconsole.log('UTF-8 byte length:', bytes.length, new TextDecoder().decode(bytes));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder."
          },
          "solutionSnippet": "const bytes = new TextEncoder().encode('Web ✓');\nconsole.log('UTF-8 byte length:', bytes.length, new TextDecoder().decode(bytes));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder."
          },
          "solutionSnippet": "const b = new TextEncoder().encode('Web ✓'); document.getElementById('out').textContent = 'Bytes: ' + b.length + ' vs Chars: ' + 'Web ✓'.length;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const b = new TextEncoder().encode('Web ✓'); document.getElementById('out').textContent = 'Bytes: ' + b.length + ' vs Chars: ' + 'Web ✓'.length;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder and state its primary syntax or role.",
          "modelAnswer": "`ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes."
        },
        {
          "marks": 5,
          "question": "Explain why Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Distinguish byte count vs JS string UTF-16 `.length` when enforcing upload/packet limits. Example: `const bytes = new TextEncoder().encode('Web ✓');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder in one sentence?",
          "answer": "`ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes."
        },
        {
          "question": "What common bug happens with Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder and how do you fix it?",
          "answer": "Multibyte emojis or Devanagari text expand 3–4 bytes per char in UTF-8."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes.",
        "Why: Distinguish byte count vs JS string UTF-16 `.length` when enforcing upload/packet limits.",
        "Watch out: Multibyte emojis or Devanagari text expand 3–4 bytes per char in UTF-8."
      ],
      "keySyntax": [
        "const bytes = new TextEncoder().encode('Web ✓');",
        "console.log('UTF-8 byte length:', bytes.length, new TextDecoder().decode(bytes));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder.",
          "answer": "`ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes."
        },
        {
          "prompt": "Fix this mistake: `const kb = payload.length; // counting UTF-16 units as exact UTF-8 byte count`",
          "answer": "Measure UTF-8 bytes via `new TextEncoder().encode(str).length`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `ArrayBuffer` allocates fixed bytes viewed through `Uint8Array` or `DataView` (explicit endianness); `TextEncoder`/`TextDecoder` convert strings cleanly to/from UTF-8 bytes. (Distinguish byte count vs JS string UTF-16 `.length` when enforcing upload/packet limits.)"
    }
  },
  {
    "id": "m19-l12",
    "moduleId": "m19",
    "order": 12,
    "title": "Functional Purity & Side-Effect Isolation",
    "subject": "javascript",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m19-l11"
    ],
    "bookRef": {
      "chapters": [
        39,
        40,
        41,
        42
      ],
      "pages": "296-309"
    },
    "tags": [
      "javascript",
      "functional"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Pure functions return the exact same output for identical inputs with zero hidden mutations—making code effortless to test.",
    "definition": "Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest.",
    "whyItExists": "Architecture foundation behind WebCraft Academy's own engines!",
    "syntax": {
      "code": "const gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;\nconsole.log(gradeExam(24, 30), '%');",
      "language": "javascript",
      "highlights": [
        "Functional Purity & Side-Effect Isolation"
      ]
    },
    "lineByLine": [
      {
        "line": "const gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;",
        "explanation": "Executes or declares `const gradeExam = (earned, total) => total > 0 ? Mat` as part of `Functional Purity & Side-Effect Isolation`."
      },
      {
        "line": "console.log(gradeExam(24, 30), '%');",
        "explanation": "Executes or declares `console.log(gradeExam(24, 30), '%');` as part of `Functional Purity & Side-Effect Isolation`."
      }
    ],
    "whenAndWhere": [
      "Use Functional Purity & Side-Effect Isolation when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Functional Purity & Side-Effect Isolation for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Functional Purity & Side-Effect Isolation` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const g = (e,t)=>t>0?Math.round(e/t*100):0; document.getElementById('out').textContent = 'Score: ' + g(24,30) + '%';",
      "description": "Modify the code tabs to observe how `Functional Purity & Side-Effect Isolation` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Functional Purity & Side-Effect Isolation",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Functional Purity & Side-Effect Isolation",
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
        "wrongCode": "function calcAndRender() { globalTotal += 1; document.body.innerHTML = globalTotal; }",
        "whyItFails": "Tightly couples global mutation with DOM side effects—impossible to unit test cleanly.",
        "correctedCode": "Keep math pure and return values; let thin UI callers update DOM via `textContent`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Functional Purity & Side-Effect Isolation -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Functional Purity & Side-Effect Isolation inside the starter workspace.",
          "hints": [
            "Recall the core role of Functional Purity & Side-Effect Isolation: Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest.",
            "Check the syntax key tokens: Functional Purity & Side-Effect Isolation.",
            "Begin with: const gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;",
            "Full working snippet:\nconst gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;\nconsole.log(gradeExam(24, 30), '%');"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Functional Purity & Side-Effect Isolation."
          },
          "solutionSnippet": "const gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;\nconsole.log(gradeExam(24, 30), '%');"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Functional Purity & Side-Effect Isolation and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Functional Purity & Side-Effect Isolation."
          },
          "solutionSnippet": "const g = (e,t)=>t>0?Math.round(e/t*100):0; document.getElementById('out').textContent = 'Score: ' + g(24,30) + '%';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Functional Purity & Side-Effect Isolation` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Functional Purity & Side-Effect Isolation` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Functional Purity & Side-Effect Isolation."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Functional Purity & Side-Effect Isolation."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const g = (e,t)=>t>0?Math.round(e/t*100):0; document.getElementById('out').textContent = 'Score: ' + g(24,30) + '%';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Functional Purity & Side-Effect Isolation and state its primary syntax or role.",
          "modelAnswer": "Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest."
        },
        {
          "marks": 5,
          "question": "Explain why Functional Purity & Side-Effect Isolation exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Architecture foundation behind WebCraft Academy's own engines! Example: `const gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Functional Purity & Side-Effect Isolation` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Functional Purity & Side-Effect Isolation in one sentence?",
          "answer": "Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest."
        },
        {
          "question": "What common bug happens with Functional Purity & Side-Effect Isolation and how do you fix it?",
          "answer": "Tightly couples global mutation with DOM side effects—impossible to unit test cleanly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest.",
        "Why: Architecture foundation behind WebCraft Academy's own engines!",
        "Watch out: Tightly couples global mutation with DOM side effects—impossible to unit test cleanly."
      ],
      "keySyntax": [
        "const gradeExam = (earned, total) => total > 0 ? Math.round((earned / total) * 100) : 0;",
        "console.log(gradeExam(24, 30), '%');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Functional Purity & Side-Effect Isolation.",
          "answer": "Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest."
        },
        {
          "prompt": "Fix this mistake: `function calcAndRender() { globalTotal += 1; document.body.innerHTML = globalTotal; }`",
          "answer": "Keep math pure and return values; let thin UI callers update DOM via `textContent`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Functional Purity & Side-Effect Isolation`?",
      "options": [
        "Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules pr",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Separating pure domain calculations (grading, spaced repetition, layout math) from DOM/network I/O keeps modules predictable and testable under Vitest. (Architecture foundation behind WebCraft Academy's own engines!)"
    }
  }
];
