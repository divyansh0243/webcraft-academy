import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m21-l01",
    "moduleId": "m21",
    "order": 1,
    "title": "`addEventListener`, Listener Options & Cleanup",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "`addeventlistener`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Attach multiple non-conflicting interaction handlers safely using `addEventListener` paired with `{ once, passive, signal }` options.",
    "definition": "`target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks.",
    "whyItExists": "Unlike `onclick = ...` which overwrites previous handlers, `addEventListener` composes cleanly and respects CSP.",
    "syntax": {
      "code": "const btn = document.getElementById('act');\nbtn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });",
      "language": "javascript",
      "highlights": [
        "`addEventListener`, Listener Options & Cleanup"
      ]
    },
    "lineByLine": [
      {
        "line": "const btn = document.getElementById('act');",
        "explanation": "Executes or declares `const btn = document.getElementById('act');` as part of ``addEventListener`, Listener Options & Cleanup`."
      },
      {
        "line": "btn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });",
        "explanation": "Executes or declares `btn.addEventListener('click', () => { document.getEl` as part of ``addEventListener`, Listener Options & Cleanup`."
      }
    ],
    "whenAndWhere": [
      "Use `addEventListener`, Listener Options & Cleanup when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `addEventListener`, Listener Options & Cleanup for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``addEventListener`, Listener Options & Cleanup` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button id=\"act\">Click Once</button><p id=\"res\">Waiting</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const btn = document.getElementById('act');\nbtn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });",
      "description": "Modify the code tabs to observe how ``addEventListener`, Listener Options & Cleanup` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`addEventListener`, Listener Options & Cleanup",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `addEventListener`, Listener Options & Cleanup",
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
        "wrongCode": "<button onclick=\"doWork()\">Click</button>",
        "whyItFails": "Inline `on*` attributes violate strict CSP policies without `'unsafe-inline'`.",
        "correctedCode": "Attach handlers in JS with `addEventListener`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `addEventListener`, Listener Options & Cleanup -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `addEventListener`, Listener Options & Cleanup inside the starter workspace.",
          "hints": [
            "Recall the core role of `addEventListener`, Listener Options & Cleanup: `target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks.",
            "Check the syntax key tokens: `addEventListener`, Listener Options & Cleanup.",
            "Begin with: const btn = document.getElementById('act');",
            "Full working snippet:\nconst btn = document.getElementById('act');\nbtn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#act",
            "description": "Rendered output includes a valid target element for `addEventListener`, Listener Options & Cleanup."
          },
          "solutionSnippet": "const btn = document.getElementById('act');\nbtn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `addEventListener`, Listener Options & Cleanup and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button id=\"act\">Click Once</button><p id=\"res\">Waiting</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#act",
            "description": "Structure or style constraint verified for `addEventListener`, Listener Options & Cleanup."
          },
          "solutionSnippet": "const btn = document.getElementById('act');\nbtn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``addEventListener`, Listener Options & Cleanup` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``addEventListener`, Listener Options & Cleanup` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#act",
          "description": "Rendered output includes a valid target element for `addEventListener`, Listener Options & Cleanup."
        },
        {
          "kind": "dom-exists",
          "selector": "#act",
          "description": "Structure or style constraint verified for `addEventListener`, Listener Options & Cleanup."
        }
      ],
      "sampleSolution": {
        "html": "<button id=\"act\">Click Once</button><p id=\"res\">Waiting</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const btn = document.getElementById('act');\nbtn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `addEventListener`, Listener Options & Cleanup and state its primary syntax or role.",
          "modelAnswer": "`target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks."
        },
        {
          "marks": 5,
          "question": "Explain why `addEventListener`, Listener Options & Cleanup exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Unlike `onclick = ...` which overwrites previous handlers, `addEventListener` composes cleanly and respects CSP. Example: `const btn = document.getElementById('act');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``addEventListener`, Listener Options & Cleanup` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `addEventListener`, Listener Options & Cleanup in one sentence?",
          "answer": "`target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks."
        },
        {
          "question": "What common bug happens with `addEventListener`, Listener Options & Cleanup and how do you fix it?",
          "answer": "Inline `on*` attributes violate strict CSP policies without `'unsafe-inline'`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks.",
        "Why: Unlike `onclick = ...` which overwrites previous handlers, `addEventListener` composes cleanly and respects CSP.",
        "Watch out: Inline `on*` attributes violate strict CSP policies without `'unsafe-inline'`."
      ],
      "keySyntax": [
        "const btn = document.getElementById('act');",
        "btn.addEventListener('click', () => { document.getElementById('res').textContent = 'Clicked via addEventListener!'; }, { once: true });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `addEventListener`, Listener Options & Cleanup.",
          "answer": "`target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks."
        },
        {
          "prompt": "Fix this mistake: `<button onclick=\"doWork()\">Click</button>`",
          "answer": "Attach handlers in JS with `addEventListener`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``addEventListener`, Listener Options & Cleanup`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `target.addEventListener(type, listener, options)` registers handlers cleanly; passing an `AbortController` `signal` or matching `{ capture }` flag removes listeners without memory leaks. (Unlike `onclick = ...` which overwrites previous handlers, `addEventListener` composes cleanly and respects CSP.)"
    }
  },
  {
    "id": "m21-l02",
    "moduleId": "m21",
    "order": 2,
    "title": "Mouse, Keyboard, `input`, `change` & `submit` Events",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l01"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "mouse,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Pick the exact event timing your UI needs: `input` fires on every keystroke, `change` on commit, `submit` on form submission.",
    "definition": "`input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`).",
    "whyItExists": "Listening only for `keydown` misses paste, autofill, and mobile voice typing—prefer `input`!",
    "syntax": {
      "code": "const inp = document.getElementById('q');\ninp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });",
      "language": "javascript",
      "highlights": [
        "Mouse, Keyboard, `input`, `change` & `submit` Events"
      ]
    },
    "lineByLine": [
      {
        "line": "const inp = document.getElementById('q');",
        "explanation": "Executes or declares `const inp = document.getElementById('q');` as part of `Mouse, Keyboard, `input`, `change` & `submit` Events`."
      },
      {
        "line": "inp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });",
        "explanation": "Executes or declares `inp.addEventListener('input', (e) => { document.getE` as part of `Mouse, Keyboard, `input`, `change` & `submit` Events`."
      }
    ],
    "whenAndWhere": [
      "Use Mouse, Keyboard, `input`, `change` & `submit` Events when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Mouse, Keyboard, `input`, `change` & `submit` Events for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Mouse, Keyboard, `input`, `change` & `submit` Events` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<input id=\"q\" placeholder=\"Type live...\"><span id=\"cnt\"> 0 chars</span>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const inp = document.getElementById('q');\ninp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });",
      "description": "Modify the code tabs to observe how `Mouse, Keyboard, `input`, `change` & `submit` Events` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Mouse, Keyboard, `input`, `change` & `submit` Events",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Mouse, Keyboard, `input`, `change` & `submit` Events",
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
        "wrongCode": "inp.addEventListener('keydown', () => readValue()); // reads value BEFORE character inserts!",
        "whyItFails": "`keydown` fires before the input text updates; missed on mouse paste.",
        "correctedCode": "Listen to `'input'` events for live field tracking."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Mouse, Keyboard, `input`, `change` & `submit` Events -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Mouse, Keyboard, `input`, `change` & `submit` Events inside the starter workspace.",
          "hints": [
            "Recall the core role of Mouse, Keyboard, `input`, `change` & `submit` Events: `input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`).",
            "Check the syntax key tokens: Mouse, Keyboard, `input`, `change` & `submit` Events.",
            "Begin with: const inp = document.getElementById('q');",
            "Full working snippet:\nconst inp = document.getElementById('q');\ninp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#q",
            "description": "Rendered output includes a valid target element for Mouse, Keyboard, `input`, `change` & `submit` Events."
          },
          "solutionSnippet": "const inp = document.getElementById('q');\ninp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Mouse, Keyboard, `input`, `change` & `submit` Events and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<input id=\"q\" placeholder=\"Type live...\"><span id=\"cnt\"> 0 chars</span>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#q",
            "description": "Structure or style constraint verified for Mouse, Keyboard, `input`, `change` & `submit` Events."
          },
          "solutionSnippet": "const inp = document.getElementById('q');\ninp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Mouse, Keyboard, `input`, `change` & `submit` Events` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Mouse, Keyboard, `input`, `change` & `submit` Events` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#q",
          "description": "Rendered output includes a valid target element for Mouse, Keyboard, `input`, `change` & `submit` Events."
        },
        {
          "kind": "dom-exists",
          "selector": "#q",
          "description": "Structure or style constraint verified for Mouse, Keyboard, `input`, `change` & `submit` Events."
        }
      ],
      "sampleSolution": {
        "html": "<input id=\"q\" placeholder=\"Type live...\"><span id=\"cnt\"> 0 chars</span>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const inp = document.getElementById('q');\ninp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Mouse, Keyboard, `input`, `change` & `submit` Events and state its primary syntax or role.",
          "modelAnswer": "`input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`)."
        },
        {
          "marks": 5,
          "question": "Explain why Mouse, Keyboard, `input`, `change` & `submit` Events exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Listening only for `keydown` misses paste, autofill, and mobile voice typing—prefer `input`! Example: `const inp = document.getElementById('q');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Mouse, Keyboard, `input`, `change` & `submit` Events` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Mouse, Keyboard, `input`, `change` & `submit` Events in one sentence?",
          "answer": "`input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`)."
        },
        {
          "question": "What common bug happens with Mouse, Keyboard, `input`, `change` & `submit` Events and how do you fix it?",
          "answer": "`keydown` fires before the input text updates; missed on mouse paste."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`).",
        "Why: Listening only for `keydown` misses paste, autofill, and mobile voice typing—prefer `input`!",
        "Watch out: `keydown` fires before the input text updates; missed on mouse paste."
      ],
      "keySyntax": [
        "const inp = document.getElementById('q');",
        "inp.addEventListener('input', (e) => { document.getElementById('cnt').textContent = e.currentTarget.value.length + ' chars'; });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Mouse, Keyboard, `input`, `change` & `submit` Events.",
          "answer": "`input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`)."
        },
        {
          "prompt": "Fix this mistake: `inp.addEventListener('keydown', () => readValue()); // reads value BEFORE character inserts!`",
          "answer": "Listen to `'input'` events for live field tracking."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Mouse, Keyboard, `input`, `change` & `submit` Events`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` b",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `input` updates live counters/previews continuously; `change` fires when focus leaves or selects change; `submit` belongs to the `<form>` element; `keydown` reads `e.key` (`Escape`, `Enter`). (Listening only for `keydown` misses paste, autofill, and mobile voice typing—prefer `input`!)"
    }
  },
  {
    "id": "m21-l03",
    "moduleId": "m21",
    "order": 3,
    "title": "Event Bubbling, Capturing & `target` vs `currentTarget`",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l02"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "event"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A button click doesn't start at the button—it travels down from `document` (Capture), hits the button (Target), and bubbles back up (Bubble)!",
    "definition": "`event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`).",
    "whyItExists": "Clicking an `<i>` icon inside a `<button>` makes `e.target` the `<i>` while `e.currentTarget` stays `<button>`!",
    "syntax": {
      "code": "document.getElementById('outer').addEventListener('click', (e) => {\n  document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;\n});",
      "language": "javascript",
      "highlights": [
        "Event Bubbling, Capturing & `target` vs `currentTarget`"
      ]
    },
    "lineByLine": [
      {
        "line": "document.getElementById('outer').addEventListener('click', (e) => {",
        "explanation": "Executes or declares `document.getElementById('outer').addEventListener('c` as part of `Event Bubbling, Capturing & `target` vs `currentTarget``."
      },
      {
        "line": "document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;",
        "explanation": "Executes or declares `document.getElementById('out').textContent = `target` as part of `Event Bubbling, Capturing & `target` vs `currentTarget``."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `Event Bubbling, Capturing & `target` vs `currentTarget``."
      }
    ],
    "whenAndWhere": [
      "Use Event Bubbling, Capturing & `target` vs `currentTarget` when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Event Bubbling, Capturing & `target` vs `currentTarget` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Event Bubbling, Capturing & `target` vs `currentTarget`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div id=\"outer\" style=\"padding:12px;border:1px solid #2451e6\"><button><span>Inner Span</span></button></div><p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('outer').addEventListener('click', (e) => {\n  document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;\n});",
      "description": "Modify the code tabs to observe how `Event Bubbling, Capturing & `target` vs `currentTarget`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Event Bubbling, Capturing & `target` vs `currentTarget`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Event Bubbling, Capturing & `target` vs `currentTarget`",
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
        "wrongCode": "parent.addEventListener('focus', ...); // expects focus event to bubble up",
        "whyItFails": "`focus` and `blur` do NOT bubble.",
        "correctedCode": "Use `focusin` and `focusout` when delegating focus events."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Event Bubbling, Capturing & `target` vs `currentTarget` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Event Bubbling, Capturing & `target` vs `currentTarget` inside the starter workspace.",
          "hints": [
            "Recall the core role of Event Bubbling, Capturing & `target` vs `currentTarget`: `event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`).",
            "Check the syntax key tokens: Event Bubbling, Capturing & `target` vs `currentTarget`.",
            "Begin with: document.getElementById('outer').addEventListener('click', (e) => {",
            "Full working snippet:\ndocument.getElementById('outer').addEventListener('click', (e) => {\n  document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#outer",
            "description": "Rendered output includes a valid target element for Event Bubbling, Capturing & `target` vs `currentTarget`."
          },
          "solutionSnippet": "document.getElementById('outer').addEventListener('click', (e) => {\n  document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Event Bubbling, Capturing & `target` vs `currentTarget` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div id=\"outer\" style=\"padding:12px;border:1px solid #2451e6\"><button><span>Inner Span</span></button></div><p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#outer",
            "description": "Structure or style constraint verified for Event Bubbling, Capturing & `target` vs `currentTarget`."
          },
          "solutionSnippet": "document.getElementById('outer').addEventListener('click', (e) => {\n  document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Event Bubbling, Capturing & `target` vs `currentTarget`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Event Bubbling, Capturing & `target` vs `currentTarget`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#outer",
          "description": "Rendered output includes a valid target element for Event Bubbling, Capturing & `target` vs `currentTarget`."
        },
        {
          "kind": "dom-exists",
          "selector": "#outer",
          "description": "Structure or style constraint verified for Event Bubbling, Capturing & `target` vs `currentTarget`."
        }
      ],
      "sampleSolution": {
        "html": "<div id=\"outer\" style=\"padding:12px;border:1px solid #2451e6\"><button><span>Inner Span</span></button></div><p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('outer').addEventListener('click', (e) => {\n  document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Event Bubbling, Capturing & `target` vs `currentTarget` and state its primary syntax or role.",
          "modelAnswer": "`event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`)."
        },
        {
          "marks": 5,
          "question": "Explain why Event Bubbling, Capturing & `target` vs `currentTarget` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Clicking an `<i>` icon inside a `<button>` makes `e.target` the `<i>` while `e.currentTarget` stays `<button>`! Example: `document.getElementById('outer').addEventListener('click', (e) => {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Event Bubbling, Capturing & `target` vs `currentTarget`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Event Bubbling, Capturing & `target` vs `currentTarget` in one sentence?",
          "answer": "`event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`)."
        },
        {
          "question": "What common bug happens with Event Bubbling, Capturing & `target` vs `currentTarget` and how do you fix it?",
          "answer": "`focus` and `blur` do NOT bubble."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`).",
        "Why: Clicking an `<i>` icon inside a `<button>` makes `e.target` the `<i>` while `e.currentTarget` stays `<button>`!",
        "Watch out: `focus` and `blur` do NOT bubble."
      ],
      "keySyntax": [
        "document.getElementById('outer').addEventListener('click', (e) => {",
        "document.getElementById('out').textContent = `target=${e.target.tagName}, current=${e.currentTarget.id}`;",
        "});"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Event Bubbling, Capturing & `target` vs `currentTarget`.",
          "answer": "`event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`)."
        },
        {
          "prompt": "Fix this mistake: `parent.addEventListener('focus', ...); // expects focus event to bubble up`",
          "answer": "Use `focusin` and `focusout` when delegating focus events."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Event Bubbling, Capturing & `target` vs `currentTarget``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is "
      ],
      "correctIndex": 3,
      "explanation": "Correct: `event.target` is the deepest origin clicked element, while `event.currentTarget` is the element whose listener is currently running; most events bubble upward (`focus`/`blur` don't—use `focusin`/`focusout`). (Clicking an `<i>` icon inside a `<button>` makes `e.target` the `<i>` while `e.currentTarget` stays `<button>`!)"
    },
    "labId": "lab-event-bubbling"
  },
  {
    "id": "m21-l04",
    "moduleId": "m21",
    "order": 4,
    "title": "Event Delegation with `closest()`",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l03"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "event"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Attaching 500 individual click listeners onto 500 list buttons wastes memory and misses dynamically added rows—delegate ONE handler to the parent!",
    "definition": "Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`.",
    "whyItExists": "Works automatically for rows created in the future via JavaScript.",
    "syntax": {
      "code": "const list = document.getElementById('tasks');\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn || !list.contains(btn)) return;\n  btn.closest('li').style.textDecoration = 'line-through';\n});",
      "language": "javascript",
      "highlights": [
        "Event Delegation with `closest()`"
      ]
    },
    "lineByLine": [
      {
        "line": "const list = document.getElementById('tasks');",
        "explanation": "Executes or declares `const list = document.getElementById('tasks');` as part of `Event Delegation with `closest()``."
      },
      {
        "line": "list.addEventListener('click', (e) => {",
        "explanation": "Executes or declares `list.addEventListener('click', (e) => {` as part of `Event Delegation with `closest()``."
      },
      {
        "line": "const btn = e.target.closest('button');",
        "explanation": "Executes or declares `const btn = e.target.closest('button');` as part of `Event Delegation with `closest()``."
      },
      {
        "line": "if (!btn || !list.contains(btn)) return;",
        "explanation": "Executes or declares `if (!btn || !list.contains(btn)) return;` as part of `Event Delegation with `closest()``."
      },
      {
        "line": "btn.closest('li').style.textDecoration = 'line-through';",
        "explanation": "Executes or declares `btn.closest('li').style.textDecoration = 'line-throu` as part of `Event Delegation with `closest()``."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `Event Delegation with `closest()``."
      }
    ],
    "whenAndWhere": [
      "Use Event Delegation with `closest()` when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Event Delegation with `closest()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Event Delegation with `closest()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul id=\"tasks\"><li>Revise HTML <button type=\"button\">Done</button></li><li>CSS Grid <button type=\"button\">Done</button></li></ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const list = document.getElementById('tasks');\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn || !list.contains(btn)) return;\n  btn.closest('li').style.textDecoration = 'line-through';\n});",
      "description": "Modify the code tabs to observe how `Event Delegation with `closest()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Event Delegation with `closest()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Event Delegation with `closest()`",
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
        "wrongCode": "document.querySelectorAll('li button').forEach(...) // misses future added rows!",
        "whyItFails": "Newly appended `<li>` buttons get zero click handlers.",
        "correctedCode": "Delegate on stable parent `#tasks` using `e.target.closest('button')`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Event Delegation with `closest()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Event Delegation with `closest()` inside the starter workspace.",
          "hints": [
            "Recall the core role of Event Delegation with `closest()`: Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`.",
            "Check the syntax key tokens: Event Delegation with `closest()`.",
            "Begin with: const list = document.getElementById('tasks');",
            "Full working snippet:\nconst list = document.getElementById('tasks');\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn || !list.contains(btn)) return;\n  btn.closest('li').style.textDecoration = 'line-through';\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#tasks",
            "description": "Rendered output includes a valid target element for Event Delegation with `closest()`."
          },
          "solutionSnippet": "const list = document.getElementById('tasks');\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn || !list.contains(btn)) return;\n  btn.closest('li').style.textDecoration = 'line-through';\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Event Delegation with `closest()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul id=\"tasks\"><li>Revise HTML <button type=\"button\">Done</button></li><li>CSS Grid <button type=\"button\">Done</button></li></ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#tasks",
            "description": "Structure or style constraint verified for Event Delegation with `closest()`."
          },
          "solutionSnippet": "const list = document.getElementById('tasks');\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn || !list.contains(btn)) return;\n  btn.closest('li').style.textDecoration = 'line-through';\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Event Delegation with `closest()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Event Delegation with `closest()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#tasks",
          "description": "Rendered output includes a valid target element for Event Delegation with `closest()`."
        },
        {
          "kind": "dom-exists",
          "selector": "#tasks",
          "description": "Structure or style constraint verified for Event Delegation with `closest()`."
        }
      ],
      "sampleSolution": {
        "html": "<ul id=\"tasks\"><li>Revise HTML <button type=\"button\">Done</button></li><li>CSS Grid <button type=\"button\">Done</button></li></ul>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const list = document.getElementById('tasks');\nlist.addEventListener('click', (e) => {\n  const btn = e.target.closest('button');\n  if (!btn || !list.contains(btn)) return;\n  btn.closest('li').style.textDecoration = 'line-through';\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Event Delegation with `closest()` and state its primary syntax or role.",
          "modelAnswer": "Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`."
        },
        {
          "marks": 5,
          "question": "Explain why Event Delegation with `closest()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Works automatically for rows created in the future via JavaScript. Example: `const list = document.getElementById('tasks');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Event Delegation with `closest()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Event Delegation with `closest()` in one sentence?",
          "answer": "Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`."
        },
        {
          "question": "What common bug happens with Event Delegation with `closest()` and how do you fix it?",
          "answer": "Newly appended `<li>` buttons get zero click handlers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`.",
        "Why: Works automatically for rows created in the future via JavaScript.",
        "Watch out: Newly appended `<li>` buttons get zero click handlers."
      ],
      "keySyntax": [
        "const list = document.getElementById('tasks');",
        "list.addEventListener('click', (e) => {",
        "const btn = e.target.closest('button');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Event Delegation with `closest()`.",
          "answer": "Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`."
        },
        {
          "prompt": "Fix this mistake: `document.querySelectorAll('li button').forEach(...) // misses future added rows!`",
          "answer": "Delegate on stable parent `#tasks` using `e.target.closest('button')`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Event Delegation with `closest()``?",
      "options": [
        "Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls v",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Event delegation registers a single bubbling listener on a stable container (`#tasks`), locating clicked controls via `e.target.closest('button')` and confirming `container.contains(btn)`. (Works automatically for rows created in the future via JavaScript.)"
    },
    "labId": "lab-event-bubbling"
  },
  {
    "id": "m21-l05",
    "moduleId": "m21",
    "order": 5,
    "title": "`preventDefault()`, `stopPropagation()` & Custom Events",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l04"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "`preventdefault()`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`preventDefault()` stops native form reloads or link jumps, whereas `stopPropagation()` cuts off parent listeners.",
    "definition": "`e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events.",
    "whyItExists": "Excessive `stopPropagation()` breaks analytics, document click-away dropdown closing, and delegated menus!",
    "syntax": {
      "code": "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';\n});",
      "language": "javascript",
      "highlights": [
        "`preventDefault()`, `stopPropagation()` & Custom Events"
      ]
    },
    "lineByLine": [
      {
        "line": "document.getElementById('f').addEventListener('submit', (e) => {",
        "explanation": "Executes or declares `document.getElementById('f').addEventListener('submi` as part of ``preventDefault()`, `stopPropagation()` & Custom Events`."
      },
      {
        "line": "e.preventDefault();",
        "explanation": "Executes or declares `e.preventDefault();` as part of ``preventDefault()`, `stopPropagation()` & Custom Events`."
      },
      {
        "line": "document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';",
        "explanation": "Executes or declares `document.getElementById('msg').textContent = 'Handle` as part of ``preventDefault()`, `stopPropagation()` & Custom Events`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of ``preventDefault()`, `stopPropagation()` & Custom Events`."
      }
    ],
    "whenAndWhere": [
      "Use `preventDefault()`, `stopPropagation()` & Custom Events when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `preventDefault()`, `stopPropagation()` & Custom Events for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``preventDefault()`, `stopPropagation()` & Custom Events` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form id=\"f\"><button type=\"submit\">Save Without Reload</button></form><p id=\"msg\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';\n});",
      "description": "Modify the code tabs to observe how ``preventDefault()`, `stopPropagation()` & Custom Events` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`preventDefault()`, `stopPropagation()` & Custom Events",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `preventDefault()`, `stopPropagation()` & Custom Events",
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
        "wrongCode": "e.preventDefault(); // on a wheel/touchstart passive listener",
        "whyItFails": "Passive listeners cannot cancel default scrolling.",
        "correctedCode": "Inspect `e.cancelable` and call `preventDefault()` on submit/navigation."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `preventDefault()`, `stopPropagation()` & Custom Events -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `preventDefault()`, `stopPropagation()` & Custom Events inside the starter workspace.",
          "hints": [
            "Recall the core role of `preventDefault()`, `stopPropagation()` & Custom Events: `e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events.",
            "Check the syntax key tokens: `preventDefault()`, `stopPropagation()` & Custom Events.",
            "Begin with: document.getElementById('f').addEventListener('submit', (e) => {",
            "Full working snippet:\ndocument.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#f",
            "description": "Rendered output includes a valid target element for `preventDefault()`, `stopPropagation()` & Custom Events."
          },
          "solutionSnippet": "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `preventDefault()`, `stopPropagation()` & Custom Events and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form id=\"f\"><button type=\"submit\">Save Without Reload</button></form><p id=\"msg\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#f",
            "description": "Structure or style constraint verified for `preventDefault()`, `stopPropagation()` & Custom Events."
          },
          "solutionSnippet": "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``preventDefault()`, `stopPropagation()` & Custom Events` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``preventDefault()`, `stopPropagation()` & Custom Events` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#f",
          "description": "Rendered output includes a valid target element for `preventDefault()`, `stopPropagation()` & Custom Events."
        },
        {
          "kind": "dom-exists",
          "selector": "#f",
          "description": "Structure or style constraint verified for `preventDefault()`, `stopPropagation()` & Custom Events."
        }
      ],
      "sampleSolution": {
        "html": "<form id=\"f\"><button type=\"submit\">Save Without Reload</button></form><p id=\"msg\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('f').addEventListener('submit', (e) => {\n  e.preventDefault();\n  document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `preventDefault()`, `stopPropagation()` & Custom Events and state its primary syntax or role.",
          "modelAnswer": "`e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events."
        },
        {
          "marks": 5,
          "question": "Explain why `preventDefault()`, `stopPropagation()` & Custom Events exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Excessive `stopPropagation()` breaks analytics, document click-away dropdown closing, and delegated menus! Example: `document.getElementById('f').addEventListener('submit', (e) => {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``preventDefault()`, `stopPropagation()` & Custom Events` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `preventDefault()`, `stopPropagation()` & Custom Events in one sentence?",
          "answer": "`e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events."
        },
        {
          "question": "What common bug happens with `preventDefault()`, `stopPropagation()` & Custom Events and how do you fix it?",
          "answer": "Passive listeners cannot cancel default scrolling."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events.",
        "Why: Excessive `stopPropagation()` breaks analytics, document click-away dropdown closing, and delegated menus!",
        "Watch out: Passive listeners cannot cancel default scrolling."
      ],
      "keySyntax": [
        "document.getElementById('f').addEventListener('submit', (e) => {",
        "e.preventDefault();",
        "document.getElementById('msg').textContent = 'Handled SPA submission cleanly!';"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `preventDefault()`, `stopPropagation()` & Custom Events.",
          "answer": "`e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events."
        },
        {
          "prompt": "Fix this mistake: `e.preventDefault(); // on a wheel/touchstart passive listener`",
          "answer": "Inspect `e.cancelable` and call `preventDefault()` on submit/navigation."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``preventDefault()`, `stopPropagation()` & Custom Events`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts pa",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `e.preventDefault()` cancels cancelable browser actions (like form page navigation); `e.stopPropagation()` halts parent bubbling; `new CustomEvent('topic:saved', { detail })` broadcasts clean decoupled events. (Excessive `stopPropagation()` breaks analytics, document click-away dropdown closing, and delegated menus!)"
    }
  },
  {
    "id": "m21-l06",
    "moduleId": "m21",
    "order": 6,
    "title": "Dynamic Form Validation & Accessible Error UX",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l05"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "dynamic"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Build real-time password-match and whitespace checks using the Constraint Validation API paired with `role=\"status\"` updates.",
    "definition": "Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`.",
    "whyItExists": "Never forget to clear custom validity back to `\"\"` when corrected—otherwise the form stays locked invalid forever!",
    "syntax": {
      "code": "const f = document.getElementById('sf');\nf.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const score = Number(new FormData(f).get('score'));\n  document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';\n});",
      "language": "javascript",
      "highlights": [
        "Dynamic Form Validation & Accessible Error UX"
      ]
    },
    "lineByLine": [
      {
        "line": "const f = document.getElementById('sf');",
        "explanation": "Executes or declares `const f = document.getElementById('sf');` as part of `Dynamic Form Validation & Accessible Error UX`."
      },
      {
        "line": "f.addEventListener('submit', (e) => {",
        "explanation": "Executes or declares `f.addEventListener('submit', (e) => {` as part of `Dynamic Form Validation & Accessible Error UX`."
      },
      {
        "line": "e.preventDefault();",
        "explanation": "Executes or declares `e.preventDefault();` as part of `Dynamic Form Validation & Accessible Error UX`."
      },
      {
        "line": "const score = Number(new FormData(f).get('score'));",
        "explanation": "Executes or declares `const score = Number(new FormData(f).get('score'));` as part of `Dynamic Form Validation & Accessible Error UX`."
      },
      {
        "line": "document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';",
        "explanation": "Executes or declares `document.getElementById('st').textContent = score >=` as part of `Dynamic Form Validation & Accessible Error UX`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `Dynamic Form Validation & Accessible Error UX`."
      }
    ],
    "whenAndWhere": [
      "Use Dynamic Form Validation & Accessible Error UX when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Dynamic Form Validation & Accessible Error UX for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Dynamic Form Validation & Accessible Error UX` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form id=\"sf\"><input name=\"score\" type=\"number\" min=\"0\" max=\"100\" value=\"85\" required><button>Validate</button></form><p id=\"st\" role=\"status\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const f = document.getElementById('sf');\nf.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const score = Number(new FormData(f).get('score'));\n  document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';\n});",
      "description": "Modify the code tabs to observe how `Dynamic Form Validation & Accessible Error UX` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Dynamic Form Validation & Accessible Error UX",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Dynamic Form Validation & Accessible Error UX",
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
        "wrongCode": "pw.setCustomValidity('Mismatch'); // never reset to '' when user types!",
        "whyItFails": "Input stays permanently blocked from submitting even after passwords match.",
        "correctedCode": "Update `setCustomValidity(match ? '' : 'Mismatch')` on every `'input'`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Dynamic Form Validation & Accessible Error UX -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Dynamic Form Validation & Accessible Error UX inside the starter workspace.",
          "hints": [
            "Recall the core role of Dynamic Form Validation & Accessible Error UX: Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`.",
            "Check the syntax key tokens: Dynamic Form Validation & Accessible Error UX.",
            "Begin with: const f = document.getElementById('sf');",
            "Full working snippet:\nconst f = document.getElementById('sf');\nf.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const score = Number(new FormData(f).get('score'));\n  document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#st",
            "description": "Rendered output includes a valid target element for Dynamic Form Validation & Accessible Error UX."
          },
          "solutionSnippet": "const f = document.getElementById('sf');\nf.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const score = Number(new FormData(f).get('score'));\n  document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Dynamic Form Validation & Accessible Error UX and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form id=\"sf\"><input name=\"score\" type=\"number\" min=\"0\" max=\"100\" value=\"85\" required><button>Validate</button></form><p id=\"st\" role=\"status\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#st",
            "description": "Structure or style constraint verified for Dynamic Form Validation & Accessible Error UX."
          },
          "solutionSnippet": "const f = document.getElementById('sf');\nf.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const score = Number(new FormData(f).get('score'));\n  document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Dynamic Form Validation & Accessible Error UX` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Dynamic Form Validation & Accessible Error UX` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#st",
          "description": "Rendered output includes a valid target element for Dynamic Form Validation & Accessible Error UX."
        },
        {
          "kind": "dom-exists",
          "selector": "#st",
          "description": "Structure or style constraint verified for Dynamic Form Validation & Accessible Error UX."
        }
      ],
      "sampleSolution": {
        "html": "<form id=\"sf\"><input name=\"score\" type=\"number\" min=\"0\" max=\"100\" value=\"85\" required><button>Validate</button></form><p id=\"st\" role=\"status\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const f = document.getElementById('sf');\nf.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const score = Number(new FormData(f).get('score'));\n  document.getElementById('st').textContent = score >= 50 ? `Saved ${score}` : 'Need >= 50';\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Dynamic Form Validation & Accessible Error UX and state its primary syntax or role.",
          "modelAnswer": "Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`."
        },
        {
          "marks": 5,
          "question": "Explain why Dynamic Form Validation & Accessible Error UX exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Never forget to clear custom validity back to `\"\"` when corrected—otherwise the form stays locked invalid forever! Example: `const f = document.getElementById('sf');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Dynamic Form Validation & Accessible Error UX` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Dynamic Form Validation & Accessible Error UX in one sentence?",
          "answer": "Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`."
        },
        {
          "question": "What common bug happens with Dynamic Form Validation & Accessible Error UX and how do you fix it?",
          "answer": "Input stays permanently blocked from submitting even after passwords match."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`.",
        "Why: Never forget to clear custom validity back to `\"\"` when corrected—otherwise the form stays locked invalid forever!",
        "Watch out: Input stays permanently blocked from submitting even after passwords match."
      ],
      "keySyntax": [
        "const f = document.getElementById('sf');",
        "f.addEventListener('submit', (e) => {",
        "e.preventDefault();"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Dynamic Form Validation & Accessible Error UX.",
          "answer": "Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`."
        },
        {
          "prompt": "Fix this mistake: `pw.setCustomValidity('Mismatch'); // never reset to '' when user types!`",
          "answer": "Update `setCustomValidity(match ? '' : 'Mismatch')` on every `'input'`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Dynamic Form Validation & Accessible Error UX`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-inva",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Use `setCustomValidity(msg)` to integrate custom checks (matching passwords, trimmed names) into native `:user-invalid` styling and `reportValidity()`, clearing with `setCustomValidity('')`. (Never forget to clear custom validity back to `\"\"` when corrected—otherwise the form stays locked invalid forever!)"
    }
  },
  {
    "id": "m21-l07",
    "moduleId": "m21",
    "order": 7,
    "title": "Accessible Interaction: Native Buttons vs Div Clicks",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l06"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "accessible"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Using `<div onclick=\"...\">` forces mouse clicks only, shutting out blind keyboard `Tab` + `Enter`/`Space` users completely.",
    "definition": "Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically.",
    "whyItExists": "If you ever must build a custom widget, support Arrow keys, Esc, `tabindex`, and ARIA states.",
    "syntax": {
      "code": "<button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>\n<p id=\"tip\" hidden>Native buttons support Space & Enter automatically!</p>",
      "language": "javascript",
      "highlights": [
        "Accessible Interaction: Native Buttons vs Div Clicks"
      ]
    },
    "lineByLine": [
      {
        "line": "<button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>",
        "explanation": "Executes or declares `<button type=\"button\" id=\"vis\" aria-pressed=\"false\">` as part of `Accessible Interaction: Native Buttons vs Div Clicks`."
      },
      {
        "line": "<p id=\"tip\" hidden>Native buttons support Space & Enter automatically!</p>",
        "explanation": "Executes or declares `<p id=\"tip\" hidden>Native buttons support Space & En` as part of `Accessible Interaction: Native Buttons vs Div Clicks`."
      }
    ],
    "whenAndWhere": [
      "Use Accessible Interaction: Native Buttons vs Div Clicks when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Accessible Interaction: Native Buttons vs Div Clicks for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Accessible Interaction: Native Buttons vs Div Clicks` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"demo\">\n  <h2>Accessible Interaction: Native Buttons vs Div Clicks</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const b=document.getElementById('vis'); b.addEventListener('click', ()=>{ const on=b.getAttribute('aria-pressed')==='true'; b.setAttribute('aria-pressed', String(!on)); document.getElementById('tip').hidden = on; });",
      "description": "Modify the code tabs to observe how `Accessible Interaction: Native Buttons vs Div Clicks` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Accessible Interaction: Native Buttons vs Div Clicks",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Accessible Interaction: Native Buttons vs Div Clicks",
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
        "wrongCode": "<div class=\"btn\" onclick=\"toggle()\">Menu</div>",
        "whyItFails": "Skipped by Tab key and unactivatable via Enter/Space.",
        "correctedCode": "Use `<button type=\"button\" aria-expanded=\"false\">Menu</button>`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Accessible Interaction: Native Buttons vs Div Clicks -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Accessible Interaction: Native Buttons vs Div Clicks inside the starter workspace.",
          "hints": [
            "Recall the core role of Accessible Interaction: Native Buttons vs Div Clicks: Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically.",
            "Check the syntax key tokens: Accessible Interaction: Native Buttons vs Div Clicks.",
            "Begin with: <button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>",
            "Full working snippet:\n<button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>\n<p id=\"tip\" hidden>Native buttons support Space & Enter automatically!</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button[aria-pressed]",
            "description": "Rendered output includes a valid target element for Accessible Interaction: Native Buttons vs Div Clicks."
          },
          "solutionSnippet": "<button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>\n<p id=\"tip\" hidden>Native buttons support Space & Enter automatically!</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Accessible Interaction: Native Buttons vs Div Clicks and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"demo\">\n  <h2>Accessible Interaction: Native Buttons vs Div Clicks</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button[aria-pressed]",
            "description": "Structure or style constraint verified for Accessible Interaction: Native Buttons vs Div Clicks."
          },
          "solutionSnippet": "const b=document.getElementById('vis'); b.addEventListener('click', ()=>{ const on=b.getAttribute('aria-pressed')==='true'; b.setAttribute('aria-pressed', String(!on)); document.getElementById('tip').hidden = on; });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Accessible Interaction: Native Buttons vs Div Clicks` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Accessible Interaction: Native Buttons vs Div Clicks` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button[aria-pressed]",
          "description": "Rendered output includes a valid target element for Accessible Interaction: Native Buttons vs Div Clicks."
        },
        {
          "kind": "dom-exists",
          "selector": "button[aria-pressed]",
          "description": "Structure or style constraint verified for Accessible Interaction: Native Buttons vs Div Clicks."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"demo\">\n  <h2>Accessible Interaction: Native Buttons vs Div Clicks</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const b=document.getElementById('vis'); b.addEventListener('click', ()=>{ const on=b.getAttribute('aria-pressed')==='true'; b.setAttribute('aria-pressed', String(!on)); document.getElementById('tip').hidden = on; });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Accessible Interaction: Native Buttons vs Div Clicks and state its primary syntax or role.",
          "modelAnswer": "Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically."
        },
        {
          "marks": 5,
          "question": "Explain why Accessible Interaction: Native Buttons vs Div Clicks exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "If you ever must build a custom widget, support Arrow keys, Esc, `tabindex`, and ARIA states. Example: `<button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Accessible Interaction: Native Buttons vs Div Clicks` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Accessible Interaction: Native Buttons vs Div Clicks in one sentence?",
          "answer": "Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically."
        },
        {
          "question": "What common bug happens with Accessible Interaction: Native Buttons vs Div Clicks and how do you fix it?",
          "answer": "Skipped by Tab key and unactivatable via Enter/Space."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically.",
        "Why: If you ever must build a custom widget, support Arrow keys, Esc, `tabindex`, and ARIA states.",
        "Watch out: Skipped by Tab key and unactivatable via Enter/Space."
      ],
      "keySyntax": [
        "<button type=\"button\" id=\"vis\" aria-pressed=\"false\">Show Secret Tip</button>",
        "<p id=\"tip\" hidden>Native buttons support Space & Enter automatically!</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Accessible Interaction: Native Buttons vs Div Clicks.",
          "answer": "Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"btn\" onclick=\"toggle()\">Menu</div>`",
          "answer": "Use `<button type=\"button\" aria-expanded=\"false\">Menu</button>`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Accessible Interaction: Native Buttons vs Div Clicks`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader rol"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Native `<button type=\"button\">` and `<a href>` supply built-in focus, Space/Enter activation, and screen-reader roles automatically. (If you ever must build a custom widget, support Arrow keys, Esc, `tabindex`, and ARIA states.)"
    }
  },
  {
    "id": "m21-l08",
    "moduleId": "m21",
    "order": 8,
    "title": "Debouncing & Throttling High-Frequency Events",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l07"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "debouncing"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Typing quickly or resizing windows can fire hundreds of handlers per second—debounce waits until pauses; throttle caps execution rate.",
    "definition": "Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers).",
    "whyItExists": "Debounced autosaves protect Firestore write quotas cleanly without dropping drafts!",
    "syntax": {
      "code": "function debounce(fn, ms) {\n  let id;\n  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };\n}\nconsole.log('Debounce utility ready');",
      "language": "javascript",
      "highlights": [
        "Debouncing & Throttling High-Frequency Events"
      ]
    },
    "lineByLine": [
      {
        "line": "function debounce(fn, ms) {",
        "explanation": "Executes or declares `function debounce(fn, ms) {` as part of `Debouncing & Throttling High-Frequency Events`."
      },
      {
        "line": "let id;",
        "explanation": "Executes or declares `let id;` as part of `Debouncing & Throttling High-Frequency Events`."
      },
      {
        "line": "return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };",
        "explanation": "Executes or declares `return (...args) => { clearTimeout(id); id = setTime` as part of `Debouncing & Throttling High-Frequency Events`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Debouncing & Throttling High-Frequency Events`."
      },
      {
        "line": "console.log('Debounce utility ready');",
        "explanation": "Executes or declares `console.log('Debounce utility ready');` as part of `Debouncing & Throttling High-Frequency Events`."
      }
    ],
    "whenAndWhere": [
      "Use Debouncing & Throttling High-Frequency Events when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Debouncing & Throttling High-Frequency Events for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Debouncing & Throttling High-Frequency Events` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<input id=\"srch\" placeholder=\"Debounced 300ms\"><p id=\"d-out\">Idle</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "let t; document.getElementById('srch').addEventListener('input', e => { clearTimeout(t); const v=e.target.value; t=setTimeout(()=>{ document.getElementById('d-out').textContent='Searched: '+v; },300); });",
      "description": "Modify the code tabs to observe how `Debouncing & Throttling High-Frequency Events` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Debouncing & Throttling High-Frequency Events",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Debouncing & Throttling High-Frequency Events",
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
        "wrongCode": "input.addEventListener('input', () => fetch('/api/search?q=' + val));",
        "whyItFails": "Floods APIs/DBs with 15 redundant requests while typing one word.",
        "correctedCode": "Wrap search/autosave callbacks in a 250–500ms `debounce`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Debouncing & Throttling High-Frequency Events -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Debouncing & Throttling High-Frequency Events inside the starter workspace.",
          "hints": [
            "Recall the core role of Debouncing & Throttling High-Frequency Events: Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers).",
            "Check the syntax key tokens: Debouncing & Throttling High-Frequency Events.",
            "Begin with: function debounce(fn, ms) {",
            "Full working snippet:\nfunction debounce(fn, ms) {\n  let id;\n  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };\n}\nconsole.log('Debounce utility ready');"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#d-out",
            "description": "Rendered output includes a valid target element for Debouncing & Throttling High-Frequency Events."
          },
          "solutionSnippet": "function debounce(fn, ms) {\n  let id;\n  return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };\n}\nconsole.log('Debounce utility ready');"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Debouncing & Throttling High-Frequency Events and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<input id=\"srch\" placeholder=\"Debounced 300ms\"><p id=\"d-out\">Idle</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#d-out",
            "description": "Structure or style constraint verified for Debouncing & Throttling High-Frequency Events."
          },
          "solutionSnippet": "let t; document.getElementById('srch').addEventListener('input', e => { clearTimeout(t); const v=e.target.value; t=setTimeout(()=>{ document.getElementById('d-out').textContent='Searched: '+v; },300); });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Debouncing & Throttling High-Frequency Events` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Debouncing & Throttling High-Frequency Events` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#d-out",
          "description": "Rendered output includes a valid target element for Debouncing & Throttling High-Frequency Events."
        },
        {
          "kind": "dom-exists",
          "selector": "#d-out",
          "description": "Structure or style constraint verified for Debouncing & Throttling High-Frequency Events."
        }
      ],
      "sampleSolution": {
        "html": "<input id=\"srch\" placeholder=\"Debounced 300ms\"><p id=\"d-out\">Idle</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "let t; document.getElementById('srch').addEventListener('input', e => { clearTimeout(t); const v=e.target.value; t=setTimeout(()=>{ document.getElementById('d-out').textContent='Searched: '+v; },300); });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Debouncing & Throttling High-Frequency Events and state its primary syntax or role.",
          "modelAnswer": "Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers)."
        },
        {
          "marks": 5,
          "question": "Explain why Debouncing & Throttling High-Frequency Events exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Debounced autosaves protect Firestore write quotas cleanly without dropping drafts! Example: `function debounce(fn, ms) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Debouncing & Throttling High-Frequency Events` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Debouncing & Throttling High-Frequency Events in one sentence?",
          "answer": "Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers)."
        },
        {
          "question": "What common bug happens with Debouncing & Throttling High-Frequency Events and how do you fix it?",
          "answer": "Floods APIs/DBs with 15 redundant requests while typing one word."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers).",
        "Why: Debounced autosaves protect Firestore write quotas cleanly without dropping drafts!",
        "Watch out: Floods APIs/DBs with 15 redundant requests while typing one word."
      ],
      "keySyntax": [
        "function debounce(fn, ms) {",
        "let id;",
        "return (...args) => { clearTimeout(id); id = setTimeout(() => fn(...args), ms); };"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Debouncing & Throttling High-Frequency Events.",
          "answer": "Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers)."
        },
        {
          "prompt": "Fix this mistake: `input.addEventListener('input', () => fetch('/api/search?q=' + val));`",
          "answer": "Wrap search/autosave callbacks in a 250–500ms `debounce`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Debouncing & Throttling High-Frequency Events`?",
      "options": [
        "Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); thro",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Debouncing resets a timer on every call until quiet for `delay` ms (ideal for search inputs & cloud autosave); throttling invokes at most once per `interval` ms (scroll/resize handlers). (Debounced autosaves protect Firestore write quotas cleanly without dropping drafts!)"
    }
  },
  {
    "id": "m21-l09",
    "moduleId": "m21",
    "order": 9,
    "title": "Interactive Mini App: Password Toggle & Calculator",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m21-l08"
    ],
    "bookRef": {
      "chapters": [
        44,
        64
      ],
      "pages": "315-318"
    },
    "tags": [
      "browser",
      "interactive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combine accessible ARIA button states, delegated digit buttons, and safe event handling cleanly.",
    "definition": "Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`.",
    "whyItExists": "Direct preparation for Module 21 projects.",
    "syntax": {
      "code": "<label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>\n<button type=\"button\" id=\"eye\" aria-pressed=\"false\">Show</button>",
      "language": "javascript",
      "highlights": [
        "Interactive Mini App: Password Toggle & Calculator"
      ]
    },
    "lineByLine": [
      {
        "line": "<label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>",
        "explanation": "Executes or declares `<label>Pass <input id=\"pw\" type=\"password\" value=\"se` as part of `Interactive Mini App: Password Toggle & Calculator`."
      },
      {
        "line": "<button type=\"button\" id=\"eye\" aria-pressed=\"false\">Show</button>",
        "explanation": "Executes or declares `<button type=\"button\" id=\"eye\" aria-pressed=\"false\">` as part of `Interactive Mini App: Password Toggle & Calculator`."
      }
    ],
    "whenAndWhere": [
      "Use Interactive Mini App: Password Toggle & Calculator when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Interactive Mini App: Password Toggle & Calculator for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Interactive Mini App: Password Toggle & Calculator` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"demo\">\n  <h2>Interactive Mini App: Password Toggle & Calculator</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const p=document.getElementById('pw'), e=document.getElementById('eye'); e.addEventListener('click', ()=>{ const show = p.type==='password'; p.type = show ? 'text' : 'password'; e.textContent = show ? 'Hide' : 'Show'; e.setAttribute('aria-pressed', String(show)); });",
      "description": "Modify the code tabs to observe how `Interactive Mini App: Password Toggle & Calculator` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Interactive Mini App: Password Toggle & Calculator",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Interactive Mini App: Password Toggle & Calculator",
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
        "wrongCode": "<button id=\"eye\">Show</button> <!-- inside a form without type='button'! -->",
        "whyItFails": "Defaults to `type='submit'`, submitting the form whenever clicked.",
        "correctedCode": "Always put `type=\"button\"` on toggle buttons inside forms."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Interactive Mini App: Password Toggle & Calculator -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Interactive Mini App: Password Toggle & Calculator inside the starter workspace.",
          "hints": [
            "Recall the core role of Interactive Mini App: Password Toggle & Calculator: Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`.",
            "Check the syntax key tokens: Interactive Mini App: Password Toggle & Calculator.",
            "Begin with: <label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>",
            "Full working snippet:\n<label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>\n<button type=\"button\" id=\"eye\" aria-pressed=\"false\">Show</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#eye[aria-pressed]",
            "description": "Rendered output includes a valid target element for Interactive Mini App: Password Toggle & Calculator."
          },
          "solutionSnippet": "<label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>\n<button type=\"button\" id=\"eye\" aria-pressed=\"false\">Show</button>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Interactive Mini App: Password Toggle & Calculator and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"demo\">\n  <h2>Interactive Mini App: Password Toggle & Calculator</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#eye[aria-pressed]",
            "description": "Structure or style constraint verified for Interactive Mini App: Password Toggle & Calculator."
          },
          "solutionSnippet": "const p=document.getElementById('pw'), e=document.getElementById('eye'); e.addEventListener('click', ()=>{ const show = p.type==='password'; p.type = show ? 'text' : 'password'; e.textContent = show ? 'Hide' : 'Show'; e.setAttribute('aria-pressed', String(show)); });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Interactive Mini App: Password Toggle & Calculator` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Interactive Mini App: Password Toggle & Calculator` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#eye[aria-pressed]",
          "description": "Rendered output includes a valid target element for Interactive Mini App: Password Toggle & Calculator."
        },
        {
          "kind": "dom-exists",
          "selector": "#eye[aria-pressed]",
          "description": "Structure or style constraint verified for Interactive Mini App: Password Toggle & Calculator."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"demo\">\n  <h2>Interactive Mini App: Password Toggle & Calculator</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const p=document.getElementById('pw'), e=document.getElementById('eye'); e.addEventListener('click', ()=>{ const show = p.type==='password'; p.type = show ? 'text' : 'password'; e.textContent = show ? 'Hide' : 'Show'; e.setAttribute('aria-pressed', String(show)); });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Interactive Mini App: Password Toggle & Calculator and state its primary syntax or role.",
          "modelAnswer": "Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`."
        },
        {
          "marks": 5,
          "question": "Explain why Interactive Mini App: Password Toggle & Calculator exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Direct preparation for Module 21 projects. Example: `<label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Interactive Mini App: Password Toggle & Calculator` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Interactive Mini App: Password Toggle & Calculator in one sentence?",
          "answer": "Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`."
        },
        {
          "question": "What common bug happens with Interactive Mini App: Password Toggle & Calculator and how do you fix it?",
          "answer": "Defaults to `type='submit'`, submitting the form whenever clicked."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`.",
        "Why: Direct preparation for Module 21 projects.",
        "Watch out: Defaults to `type='submit'`, submitting the form whenever clicked."
      ],
      "keySyntax": [
        "<label>Pass <input id=\"pw\" type=\"password\" value=\"secret123\"></label>",
        "<button type=\"button\" id=\"eye\" aria-pressed=\"false\">Show</button>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Interactive Mini App: Password Toggle & Calculator.",
          "answer": "Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`."
        },
        {
          "prompt": "Fix this mistake: `<button id=\"eye\">Show</button> <!-- inside a form without type='button'! -->`",
          "answer": "Always put `type=\"button\"` on toggle buttons inside forms."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Interactive Mini App: Password Toggle & Calculator`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Real widgets wire form/delegation events to pure state transforms, rendering text strictly with `textContent`. (Direct preparation for Module 21 projects.)"
    }
  }
];
