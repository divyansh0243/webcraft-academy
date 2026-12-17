import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m13-l01",
    "moduleId": "m13",
    "order": 1,
    "title": "Grid Containers, Tracks, Lines & Cells",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "grid"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "CSS Grid places children onto two-dimensional intersecting column and row tracks simultaneously.",
    "definition": "`display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`.",
    "whyItExists": "2D dashboards and card walls require two lines of Grid CSS rather than wrapper rows.",
    "syntax": {
      "code": ".grid-basic {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n}",
      "language": "css",
      "highlights": [
        "Grid Containers, Tracks, Lines & Cells"
      ]
    },
    "lineByLine": [
      {
        "line": ".grid-basic {",
        "explanation": "Executes or declares `.grid-basic {` as part of `Grid Containers, Tracks, Lines & Cells`."
      },
      {
        "line": "display: grid;",
        "explanation": "Executes or declares `display: grid;` as part of `Grid Containers, Tracks, Lines & Cells`."
      },
      {
        "line": "grid-template-columns: repeat(3, minmax(0, 1fr));",
        "explanation": "Executes or declares `grid-template-columns: repeat(3, minmax(0, 1fr));` as part of `Grid Containers, Tracks, Lines & Cells`."
      },
      {
        "line": "gap: 10px;",
        "explanation": "Executes or declares `gap: 10px;` as part of `Grid Containers, Tracks, Lines & Cells`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Grid Containers, Tracks, Lines & Cells`."
      }
    ],
    "whenAndWhere": [
      "Use Grid Containers, Tracks, Lines & Cells when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Grid Containers, Tracks, Lines & Cells for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Grid Containers, Tracks, Lines & Cells` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"grid-basic\"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>",
      "css": ".grid-basic { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; } .grid-basic div { background: #2451e6; color: #fff; padding: 14px; text-align: center; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Grid Containers, Tracks, Lines & Cells` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Grid Containers, Tracks, Lines & Cells",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Grid Containers, Tracks, Lines & Cells",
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
        "wrongCode": "grid-template-columns: repeat(3, 1fr); /* with long unbreakable code word inside one cell */",
        "whyItFails": "`1fr` defaults to `minmax(auto, 1fr)` so long content stretches one column wider.",
        "correctedCode": "Use `repeat(3, minmax(0, 1fr))` for strictly equal columns."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Grid Containers, Tracks, Lines & Cells -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Grid Containers, Tracks, Lines & Cells inside the starter workspace.",
          "hints": [
            "Recall the core role of Grid Containers, Tracks, Lines & Cells: `display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`.",
            "Check the syntax key tokens: Grid Containers, Tracks, Lines & Cells.",
            "Begin with: .grid-basic {",
            "Full working snippet:\n.grid-basic {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".grid-basic",
            "description": "Rendered output includes a valid target element for Grid Containers, Tracks, Lines & Cells."
          },
          "solutionSnippet": ".grid-basic {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Grid Containers, Tracks, Lines & Cells and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"grid-basic\"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".grid-basic",
            "description": "Structure or style constraint verified for Grid Containers, Tracks, Lines & Cells."
          },
          "solutionSnippet": ".grid-basic { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; } .grid-basic div { background: #2451e6; color: #fff; padding: 14px; text-align: center; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Grid Containers, Tracks, Lines & Cells` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Grid Containers, Tracks, Lines & Cells` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".grid-basic",
          "description": "Rendered output includes a valid target element for Grid Containers, Tracks, Lines & Cells."
        },
        {
          "kind": "dom-exists",
          "selector": ".grid-basic",
          "description": "Structure or style constraint verified for Grid Containers, Tracks, Lines & Cells."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"grid-basic\"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>",
        "css": ".grid-basic { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; } .grid-basic div { background: #2451e6; color: #fff; padding: 14px; text-align: center; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Grid Containers, Tracks, Lines & Cells and state its primary syntax or role.",
          "modelAnswer": "`display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`."
        },
        {
          "marks": 5,
          "question": "Explain why Grid Containers, Tracks, Lines & Cells exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "2D dashboards and card walls require two lines of Grid CSS rather than wrapper rows. Example: `.grid-basic {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Grid Containers, Tracks, Lines & Cells` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Grid Containers, Tracks, Lines & Cells in one sentence?",
          "answer": "`display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`."
        },
        {
          "question": "What common bug happens with Grid Containers, Tracks, Lines & Cells and how do you fix it?",
          "answer": "`1fr` defaults to `minmax(auto, 1fr)` so long content stretches one column wider."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`.",
        "Why: 2D dashboards and card walls require two lines of Grid CSS rather than wrapper rows.",
        "Watch out: `1fr` defaults to `minmax(auto, 1fr)` so long content stretches one column wider."
      ],
      "keySyntax": [
        ".grid-basic {",
        "display: grid;",
        "grid-template-columns: repeat(3, minmax(0, 1fr));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Grid Containers, Tracks, Lines & Cells.",
          "answer": "`display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`."
        },
        {
          "prompt": "Fix this mistake: `grid-template-columns: repeat(3, 1fr); /* with long unbreakable code word inside one cell */`",
          "answer": "Use `repeat(3, minmax(0, 1fr))` for strictly equal columns."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Grid Containers, Tracks, Lines & Cells`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) insid",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `display: grid` transforms direct children into grid items arranged between numbered Grid Lines (`1, 2, ...`) inside horizontal/vertical Tracks separated by `gap`. (2D dashboards and card walls require two lines of Grid CSS rather than wrapper rows.)"
    },
    "labId": "lab-css-grid"
  },
  {
    "id": "m13-l02",
    "moduleId": "m13",
    "order": 2,
    "title": "Fractional Units (`fr`), `repeat()` & `minmax()`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l01"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "fractional"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`fr` shares leftover container space proportionally after fixed tracks and gaps subtract.",
    "definition": "`1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly.",
    "whyItExists": "`240px minmax(0, 1fr)` builds a fixed sidebar + flexible content area cleanly in one line.",
    "syntax": {
      "code": ".split-grid {\n  display: grid;\n  grid-template-columns: 140px minmax(0, 1fr);\n  gap: 12px;\n}",
      "language": "css",
      "highlights": [
        "Fractional Units (`fr`), `repeat()` & `minmax()`"
      ]
    },
    "lineByLine": [
      {
        "line": ".split-grid {",
        "explanation": "Executes or declares `.split-grid {` as part of `Fractional Units (`fr`), `repeat()` & `minmax()``."
      },
      {
        "line": "display: grid;",
        "explanation": "Executes or declares `display: grid;` as part of `Fractional Units (`fr`), `repeat()` & `minmax()``."
      },
      {
        "line": "grid-template-columns: 140px minmax(0, 1fr);",
        "explanation": "Executes or declares `grid-template-columns: 140px minmax(0, 1fr);` as part of `Fractional Units (`fr`), `repeat()` & `minmax()``."
      },
      {
        "line": "gap: 12px;",
        "explanation": "Executes or declares `gap: 12px;` as part of `Fractional Units (`fr`), `repeat()` & `minmax()``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Fractional Units (`fr`), `repeat()` & `minmax()``."
      }
    ],
    "whenAndWhere": [
      "Use Fractional Units (`fr`), `repeat()` & `minmax()` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Fractional Units (`fr`), `repeat()` & `minmax()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Fractional Units (`fr`), `repeat()` & `minmax()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"split-grid\"><aside style=\"background:#f1f5f9;padding:10px\">Sidebar 140px</aside><main style=\"background:#ebf0fe;padding:10px\">Fluid 1fr Main</main></div>",
      "css": ".split-grid {\n  display: grid;\n  grid-template-columns: 140px minmax(0, 1fr);\n  gap: 12px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Fractional Units (`fr`), `repeat()` & `minmax()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Fractional Units (`fr`), `repeat()` & `minmax()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Fractional Units (`fr`), `repeat()` & `minmax()`",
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
        "wrongCode": "grid-template-columns: 200px 100%;",
        "whyItFails": "200px + 100% + gap equals > 100%, overflowing right!",
        "correctedCode": "grid-template-columns: 200px minmax(0, 1fr);"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Fractional Units (`fr`), `repeat()` & `minmax()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Fractional Units (`fr`), `repeat()` & `minmax()` inside the starter workspace.",
          "hints": [
            "Recall the core role of Fractional Units (`fr`), `repeat()` & `minmax()`: `1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly.",
            "Check the syntax key tokens: Fractional Units (`fr`), `repeat()` & `minmax()`.",
            "Begin with: .split-grid {",
            "Full working snippet:\n.split-grid {\n  display: grid;\n  grid-template-columns: 140px minmax(0, 1fr);\n  gap: 12px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".split-grid",
            "description": "Rendered output includes a valid target element for Fractional Units (`fr`), `repeat()` & `minmax()`."
          },
          "solutionSnippet": ".split-grid {\n  display: grid;\n  grid-template-columns: 140px minmax(0, 1fr);\n  gap: 12px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Fractional Units (`fr`), `repeat()` & `minmax()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"split-grid\"><aside style=\"background:#f1f5f9;padding:10px\">Sidebar 140px</aside><main style=\"background:#ebf0fe;padding:10px\">Fluid 1fr Main</main></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".split-grid",
            "description": "Structure or style constraint verified for Fractional Units (`fr`), `repeat()` & `minmax()`."
          },
          "solutionSnippet": ".split-grid {\n  display: grid;\n  grid-template-columns: 140px minmax(0, 1fr);\n  gap: 12px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Fractional Units (`fr`), `repeat()` & `minmax()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Fractional Units (`fr`), `repeat()` & `minmax()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".split-grid",
          "description": "Rendered output includes a valid target element for Fractional Units (`fr`), `repeat()` & `minmax()`."
        },
        {
          "kind": "dom-exists",
          "selector": ".split-grid",
          "description": "Structure or style constraint verified for Fractional Units (`fr`), `repeat()` & `minmax()`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"split-grid\"><aside style=\"background:#f1f5f9;padding:10px\">Sidebar 140px</aside><main style=\"background:#ebf0fe;padding:10px\">Fluid 1fr Main</main></div>",
        "css": ".split-grid {\n  display: grid;\n  grid-template-columns: 140px minmax(0, 1fr);\n  gap: 12px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Fractional Units (`fr`), `repeat()` & `minmax()` and state its primary syntax or role.",
          "modelAnswer": "`1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Fractional Units (`fr`), `repeat()` & `minmax()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`240px minmax(0, 1fr)` builds a fixed sidebar + flexible content area cleanly in one line. Example: `.split-grid {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Fractional Units (`fr`), `repeat()` & `minmax()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Fractional Units (`fr`), `repeat()` & `minmax()` in one sentence?",
          "answer": "`1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly."
        },
        {
          "question": "What common bug happens with Fractional Units (`fr`), `repeat()` & `minmax()` and how do you fix it?",
          "answer": "200px + 100% + gap equals > 100%, overflowing right!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly.",
        "Why: `240px minmax(0, 1fr)` builds a fixed sidebar + flexible content area cleanly in one line.",
        "Watch out: 200px + 100% + gap equals > 100%, overflowing right!"
      ],
      "keySyntax": [
        ".split-grid {",
        "display: grid;",
        "grid-template-columns: 140px minmax(0, 1fr);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Fractional Units (`fr`), `repeat()` & `minmax()`.",
          "answer": "`1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly."
        },
        {
          "prompt": "Fix this mistake: `grid-template-columns: 200px 100%;`",
          "answer": "grid-template-columns: 200px minmax(0, 1fr);"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Fractional Units (`fr`), `repeat()` & `minmax()``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(mi",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `1fr` claims one share of remaining space (`minmax(auto, 1fr)`); `repeat(n, track)` repeats definitions; `minmax(min, max)` bounds minimum and maximum track sizes cleanly. (`240px minmax(0, 1fr)` builds a fixed sidebar + flexible content area cleanly in one line.)"
    },
    "labId": "lab-css-grid"
  },
  {
    "id": "m13-l03",
    "moduleId": "m13",
    "order": 3,
    "title": "Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l02"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "responsive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Build self-adapting card grids across phone, tablet, and desktop using a single CSS declaration!",
    "definition": "`repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots).",
    "whyItExists": "Adding `min(100%, 220px)` stops overflow even on screens narrower than 220px.",
    "syntax": {
      "code": ".auto-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));\n  gap: 10px;\n}",
      "language": "css",
      "highlights": [
        "Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries"
      ]
    },
    "lineByLine": [
      {
        "line": ".auto-cards {",
        "explanation": "Executes or declares `.auto-cards {` as part of `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries`."
      },
      {
        "line": "display: grid;",
        "explanation": "Executes or declares `display: grid;` as part of `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries`."
      },
      {
        "line": "grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));",
        "explanation": "Executes or declares `grid-template-columns: repeat(auto-fit, minmax(min(1` as part of `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries`."
      },
      {
        "line": "gap: 10px;",
        "explanation": "Executes or declares `gap: 10px;` as part of `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries`."
      }
    ],
    "whenAndWhere": [
      "Use Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"auto-cards\"><div>Card A</div><div>Card B</div><div>Card C</div></div>",
      "css": ".auto-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 10px; } .auto-cards div { background: #0f766e; color: #fff; padding: 14px; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries",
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
        "wrongCode": "repeat(auto-fit, minmax(380px, 1fr)) /* without min(100%, ...) on 320px phone */",
        "whyItFails": "380px minimum exceeds a 320px viewport width and forces horizontal scroll.",
        "correctedCode": "repeat(auto-fit, minmax(min(100%, 380px), 1fr))"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries inside the starter workspace.",
          "hints": [
            "Recall the core role of Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries: `repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots).",
            "Check the syntax key tokens: Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries.",
            "Begin with: .auto-cards {",
            "Full working snippet:\n.auto-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));\n  gap: 10px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".auto-cards",
            "description": "Rendered output includes a valid target element for Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries."
          },
          "solutionSnippet": ".auto-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));\n  gap: 10px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"auto-cards\"><div>Card A</div><div>Card B</div><div>Card C</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".auto-cards",
            "description": "Structure or style constraint verified for Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries."
          },
          "solutionSnippet": ".auto-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 10px; } .auto-cards div { background: #0f766e; color: #fff; padding: 14px; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".auto-cards",
          "description": "Rendered output includes a valid target element for Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries."
        },
        {
          "kind": "dom-exists",
          "selector": ".auto-cards",
          "description": "Structure or style constraint verified for Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"auto-cards\"><div>Card A</div><div>Card B</div><div>Card C</div></div>",
        "css": ".auto-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 10px; } .auto-cards div { background: #0f766e; color: #fff; padding: 14px; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries and state its primary syntax or role.",
          "modelAnswer": "`repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots)."
        },
        {
          "marks": 5,
          "question": "Explain why Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Adding `min(100%, 220px)` stops overflow even on screens narrower than 220px. Example: `.auto-cards {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries in one sentence?",
          "answer": "`repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots)."
        },
        {
          "question": "What common bug happens with Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries and how do you fix it?",
          "answer": "380px minimum exceeds a 320px viewport width and forces horizontal scroll."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots).",
        "Why: Adding `min(100%, 220px)` stops overflow even on screens narrower than 220px.",
        "Watch out: 380px minimum exceeds a 320px viewport width and forces horizontal scroll."
      ],
      "keySyntax": [
        ".auto-cards {",
        "display: grid;",
        "grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries.",
          "answer": "`repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots)."
        },
        {
          "prompt": "Fix this mistake: `repeat(auto-fit, minmax(380px, 1fr)) /* without min(100%, ...) on 320px phone */`",
          "answer": "repeat(auto-fit, minmax(min(100%, 380px), 1fr))"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill "
      ],
      "correctIndex": 3,
      "explanation": "Correct: `repeat(auto-fit, minmax(min(100%, 220px), 1fr))` spawns as many 220px+ columns as fit and stretches items to fill spare row space (`auto-fit` collapses empty tracks; `auto-fill` keeps empty track slots). (Adding `min(100%, 220px)` stops overflow even on screens narrower than 220px.)"
    },
    "labId": "lab-css-grid"
  },
  {
    "id": "m13-l04",
    "moduleId": "m13",
    "order": 4,
    "title": "Named `grid-template-areas` (ASCII-Art Page Shell)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l03"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "named"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`grid-template-areas` draws your layout visually right inside CSS so responsive rearrangements take 3 lines.",
    "definition": "`grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`.",
    "whyItExists": "Switching from sidebar-left desktop to stacked mobile requires redefining `grid-template-areas` inside one `@media` rule.",
    "syntax": {
      "code": ".shell {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";\n  gap: 6px;\n}\n.hd { grid-area: hd; background: #141413; color: #fff; padding: 8px; }\n.sb { grid-area: sb; background: #ebf0fe; padding: 8px; }\n.mn { grid-area: mn; background: #f1f5f9; padding: 8px; }\n.ft { grid-area: ft; background: #141413; color: #fff; padding: 8px; }",
      "language": "css",
      "highlights": [
        "Named `grid-template-areas` (ASCII-Art Page Shell)"
      ]
    },
    "lineByLine": [
      {
        "line": ".shell {",
        "explanation": "Executes or declares `.shell {` as part of `Named `grid-template-areas` (ASCII-Art Page Shell)`."
      },
      {
        "line": "display: grid;",
        "explanation": "Executes or declares `display: grid;` as part of `Named `grid-template-areas` (ASCII-Art Page Shell)`."
      },
      {
        "line": "grid-template-columns: 120px 1fr;",
        "explanation": "Executes or declares `grid-template-columns: 120px 1fr;` as part of `Named `grid-template-areas` (ASCII-Art Page Shell)`."
      },
      {
        "line": "grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";",
        "explanation": "Executes or declares `grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";` as part of `Named `grid-template-areas` (ASCII-Art Page Shell)`."
      },
      {
        "line": "gap: 6px;",
        "explanation": "Executes or declares `gap: 6px;` as part of `Named `grid-template-areas` (ASCII-Art Page Shell)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Named `grid-template-areas` (ASCII-Art Page Shell)`."
      }
    ],
    "whenAndWhere": [
      "Use Named `grid-template-areas` (ASCII-Art Page Shell) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Named `grid-template-areas` (ASCII-Art Page Shell) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Named `grid-template-areas` (ASCII-Art Page Shell)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"shell\"><div class=\"hd\">Header</div><div class=\"sb\">Nav</div><div class=\"mn\">Main</div><div class=\"ft\">Footer</div></div>",
      "css": ".shell {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";\n  gap: 6px;\n}\n.hd { grid-area: hd; background: #141413; color: #fff; padding: 8px; }\n.sb { grid-area: sb; background: #ebf0fe; padding: 8px; }\n.mn { grid-area: mn; background: #f1f5f9; padding: 8px; }\n.ft { grid-area: ft; background: #141413; color: #fff; padding: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Named `grid-template-areas` (ASCII-Art Page Shell)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Named `grid-template-areas` (ASCII-Art Page Shell)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Named `grid-template-areas` (ASCII-Art Page Shell)",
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
        "wrongCode": "grid-template-areas: \"a b\" \"b a\"; /* non-rectangular L-shape! */",
        "whyItFails": "Grid areas must always form single unbroken rectangles or the entire rule is discarded.",
        "correctedCode": "Keep every named area strictly rectangular (use `.` for empty cells)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Named `grid-template-areas` (ASCII-Art Page Shell) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Named `grid-template-areas` (ASCII-Art Page Shell) inside the starter workspace.",
          "hints": [
            "Recall the core role of Named `grid-template-areas` (ASCII-Art Page Shell): `grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`.",
            "Check the syntax key tokens: Named `grid-template-areas` (ASCII-Art Page Shell).",
            "Begin with: .shell {",
            "Full working snippet:\n.shell {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";\n  gap: 6px;\n}\n.hd { grid-area: hd; background: #141413; color: #fff; padding: 8px; }\n.sb { grid-area: sb; background: #ebf0fe; padding: 8px; }\n.mn { grid-area: mn; background: #f1f5f9; padding: 8px; }\n.ft { grid-area: ft; background: #141413; color: #fff; padding: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".shell .mn",
            "description": "Rendered output includes a valid target element for Named `grid-template-areas` (ASCII-Art Page Shell)."
          },
          "solutionSnippet": ".shell {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";\n  gap: 6px;\n}\n.hd { grid-area: hd; background: #141413; color: #fff; padding: 8px; }\n.sb { grid-area: sb; background: #ebf0fe; padding: 8px; }\n.mn { grid-area: mn; background: #f1f5f9; padding: 8px; }\n.ft { grid-area: ft; background: #141413; color: #fff; padding: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Named `grid-template-areas` (ASCII-Art Page Shell) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"shell\"><div class=\"hd\">Header</div><div class=\"sb\">Nav</div><div class=\"mn\">Main</div><div class=\"ft\">Footer</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".shell .mn",
            "description": "Structure or style constraint verified for Named `grid-template-areas` (ASCII-Art Page Shell)."
          },
          "solutionSnippet": ".shell {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";\n  gap: 6px;\n}\n.hd { grid-area: hd; background: #141413; color: #fff; padding: 8px; }\n.sb { grid-area: sb; background: #ebf0fe; padding: 8px; }\n.mn { grid-area: mn; background: #f1f5f9; padding: 8px; }\n.ft { grid-area: ft; background: #141413; color: #fff; padding: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Named `grid-template-areas` (ASCII-Art Page Shell)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Named `grid-template-areas` (ASCII-Art Page Shell)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".shell .mn",
          "description": "Rendered output includes a valid target element for Named `grid-template-areas` (ASCII-Art Page Shell)."
        },
        {
          "kind": "dom-exists",
          "selector": ".shell .mn",
          "description": "Structure or style constraint verified for Named `grid-template-areas` (ASCII-Art Page Shell)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"shell\"><div class=\"hd\">Header</div><div class=\"sb\">Nav</div><div class=\"mn\">Main</div><div class=\"ft\">Footer</div></div>",
        "css": ".shell {\n  display: grid;\n  grid-template-columns: 120px 1fr;\n  grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\";\n  gap: 6px;\n}\n.hd { grid-area: hd; background: #141413; color: #fff; padding: 8px; }\n.sb { grid-area: sb; background: #ebf0fe; padding: 8px; }\n.mn { grid-area: mn; background: #f1f5f9; padding: 8px; }\n.ft { grid-area: ft; background: #141413; color: #fff; padding: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Named `grid-template-areas` (ASCII-Art Page Shell) and state its primary syntax or role.",
          "modelAnswer": "`grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`."
        },
        {
          "marks": 5,
          "question": "Explain why Named `grid-template-areas` (ASCII-Art Page Shell) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Switching from sidebar-left desktop to stacked mobile requires redefining `grid-template-areas` inside one `@media` rule. Example: `.shell {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Named `grid-template-areas` (ASCII-Art Page Shell)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Named `grid-template-areas` (ASCII-Art Page Shell) in one sentence?",
          "answer": "`grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`."
        },
        {
          "question": "What common bug happens with Named `grid-template-areas` (ASCII-Art Page Shell) and how do you fix it?",
          "answer": "Grid areas must always form single unbroken rectangles or the entire rule is discarded."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`.",
        "Why: Switching from sidebar-left desktop to stacked mobile requires redefining `grid-template-areas` inside one `@media` rule.",
        "Watch out: Grid areas must always form single unbroken rectangles or the entire rule is discarded."
      ],
      "keySyntax": [
        ".shell {",
        "display: grid;",
        "grid-template-columns: 120px 1fr;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Named `grid-template-areas` (ASCII-Art Page Shell).",
          "answer": "`grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`."
        },
        {
          "prompt": "Fix this mistake: `grid-template-areas: \"a b\" \"b a\"; /* non-rectangular L-shape! */`",
          "answer": "Keep every named area strictly rectangular (use `.` for empty cells)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Named `grid-template-areas` (ASCII-Art Page Shell)`?",
      "options": [
        "`grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `grid-template-areas` assigns named rectangular cell regions matched via child `grid-area: name`. (Switching from sidebar-left desktop to stacked mobile requires redefining `grid-template-areas` inside one `@media` rule.)"
    }
  },
  {
    "id": "m13-l05",
    "moduleId": "m13",
    "order": 5,
    "title": "Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l04"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "line-based"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Span a full-bleed hero banner across all columns regardless of column count with `grid-column: 1 / -1`.",
    "definition": "`grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line).",
    "whyItExists": "Overlaying text onto an image cleanly puts both children on `grid-area: 1 / 1` without `position: absolute`!",
    "syntax": {
      "code": ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }\n.col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }\n.cell { background: #e2e8f0; padding: 12px; }",
      "language": "css",
      "highlights": [
        "Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }",
        "explanation": "Executes or declares `.span-grid { display: grid; grid-template-columns: r` as part of `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)`."
      },
      {
        "line": ".hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }",
        "explanation": "Executes or declares `.hero-banner { grid-column: 1 / -1; background: #245` as part of `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)`."
      },
      {
        "line": ".col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }",
        "explanation": "Executes or declares `.col-2 { grid-column: span 2; background: #0f766e; c` as part of `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)`."
      },
      {
        "line": ".cell { background: #e2e8f0; padding: 12px; }",
        "explanation": "Executes or declares `.cell { background: #e2e8f0; padding: 12px; }` as part of `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)`."
      }
    ],
    "whenAndWhere": [
      "Use Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"span-grid\"><div class=\"hero-banner\">Full Width (1 / -1)</div><div class=\"col-2\">Span 2</div><div class=\"cell\">1 Col</div></div>",
      "css": ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }\n.col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }\n.cell { background: #e2e8f0; padding: 12px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)",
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
        "wrongCode": ".full { grid-column: 1 / 4; } /* breaks if media query switches to 4 columns! */",
        "whyItFails": "Hardcoded end line `4` stops short on wider grids.",
        "correctedCode": ".full { grid-column: 1 / -1; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`): `grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line).",
            "Check the syntax key tokens: Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`).",
            "Begin with: .span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }",
            "Full working snippet:\n.span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }\n.col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }\n.cell { background: #e2e8f0; padding: 12px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".hero-banner",
            "description": "Rendered output includes a valid target element for Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)."
          },
          "solutionSnippet": ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }\n.col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }\n.cell { background: #e2e8f0; padding: 12px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"span-grid\"><div class=\"hero-banner\">Full Width (1 / -1)</div><div class=\"col-2\">Span 2</div><div class=\"cell\">1 Col</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".hero-banner",
            "description": "Structure or style constraint verified for Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)."
          },
          "solutionSnippet": ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }\n.col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }\n.cell { background: #e2e8f0; padding: 12px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".hero-banner",
          "description": "Rendered output includes a valid target element for Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".hero-banner",
          "description": "Structure or style constraint verified for Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"span-grid\"><div class=\"hero-banner\">Full Width (1 / -1)</div><div class=\"col-2\">Span 2</div><div class=\"cell\">1 Col</div></div>",
        "css": ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }\n.hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }\n.col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }\n.cell { background: #e2e8f0; padding: 12px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) and state its primary syntax or role.",
          "modelAnswer": "`grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line)."
        },
        {
          "marks": 5,
          "question": "Explain why Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Overlaying text onto an image cleanly puts both children on `grid-area: 1 / 1` without `position: absolute`! Example: `.span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) in one sentence?",
          "answer": "`grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line)."
        },
        {
          "question": "What common bug happens with Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`) and how do you fix it?",
          "answer": "Hardcoded end line `4` stops short on wider grids."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line).",
        "Why: Overlaying text onto an image cleanly puts both children on `grid-area: 1 / 1` without `position: absolute`!",
        "Watch out: Hardcoded end line `4` stops short on wider grids."
      ],
      "keySyntax": [
        ".span-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }",
        ".hero-banner { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 12px; }",
        ".col-2 { grid-column: span 2; background: #0f766e; color: #fff; padding: 12px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`).",
          "answer": "`grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line)."
        },
        {
          "prompt": "Fix this mistake: `.full { grid-column: 1 / 4; } /* breaks if media query switches to 4 columns! */`",
          "answer": ".full { grid-column: 1 / -1; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `grid-column: start / end` (`span 2`, `1 / -1`) places items explicitly across numbered lines (`-1` always denotes the final explicit column/row line). (Overlaying text onto an image cleanly puts both children on `grid-area: 1 / 1` without `position: absolute`!)"
    }
  },
  {
    "id": "m13-l06",
    "moduleId": "m13",
    "order": 6,
    "title": "Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l05"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "implicit"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Extra items overflowing your defined rows/columns automatically generate implicit tracks sized by `grid-auto-rows`.",
    "definition": "`grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks.",
    "whyItExists": "Warning: `dense` changes visual order relative to DOM source order—avoid on interactive forms/links.",
    "syntax": {
      "code": ".dense-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-rows: 44px;\n  grid-auto-flow: dense;\n  gap: 6px;\n}\n.dense-grid div { background: #2451e6; color: #fff; display: grid; place-items: center; }",
      "language": "css",
      "highlights": [
        "Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".dense-grid {",
        "explanation": "Executes or declares `.dense-grid {` as part of `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`."
      },
      {
        "line": "display: grid;",
        "explanation": "Executes or declares `display: grid;` as part of `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`."
      },
      {
        "line": "grid-template-columns: repeat(3, 1fr);",
        "explanation": "Executes or declares `grid-template-columns: repeat(3, 1fr);` as part of `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`."
      },
      {
        "line": "grid-auto-rows: 44px;",
        "explanation": "Executes or declares `grid-auto-rows: 44px;` as part of `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`."
      },
      {
        "line": "grid-auto-flow: dense;",
        "explanation": "Executes or declares `grid-auto-flow: dense;` as part of `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`."
      },
      {
        "line": "gap: 6px;",
        "explanation": "Executes or declares `gap: 6px;` as part of `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`."
      }
    ],
    "whenAndWhere": [
      "Use Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"dense-grid\"><div style=\"grid-column:span 2\">Wide</div><div>1</div><div>2</div></div>",
      "css": ".dense-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-rows: 44px;\n  grid-auto-flow: dense;\n  gap: 6px;\n}\n.dense-grid div { background: #2451e6; color: #fff; display: grid; place-items: center; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)",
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
        "wrongCode": "/* Applying dense packing to keyboard-navigated tab or form items */",
        "whyItFails": "Tab focus skips around out of visual sequence.",
        "correctedCode": "Use `dense` strictly for non-interactive decorative/dashboard mosaics."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`): `grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks.",
            "Check the syntax key tokens: Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`).",
            "Begin with: .dense-grid {",
            "Full working snippet:\n.dense-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-rows: 44px;\n  grid-auto-flow: dense;\n  gap: 6px;\n}\n.dense-grid div { background: #2451e6; color: #fff; display: grid; place-items: center; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".dense-grid",
            "description": "Rendered output includes a valid target element for Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)."
          },
          "solutionSnippet": ".dense-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-rows: 44px;\n  grid-auto-flow: dense;\n  gap: 6px;\n}\n.dense-grid div { background: #2451e6; color: #fff; display: grid; place-items: center; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"dense-grid\"><div style=\"grid-column:span 2\">Wide</div><div>1</div><div>2</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".dense-grid",
            "description": "Structure or style constraint verified for Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)."
          },
          "solutionSnippet": ".dense-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-rows: 44px;\n  grid-auto-flow: dense;\n  gap: 6px;\n}\n.dense-grid div { background: #2451e6; color: #fff; display: grid; place-items: center; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".dense-grid",
          "description": "Rendered output includes a valid target element for Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".dense-grid",
          "description": "Structure or style constraint verified for Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"dense-grid\"><div style=\"grid-column:span 2\">Wide</div><div>1</div><div>2</div></div>",
        "css": ".dense-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-rows: 44px;\n  grid-auto-flow: dense;\n  gap: 6px;\n}\n.dense-grid div { background: #2451e6; color: #fff; display: grid; place-items: center; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) and state its primary syntax or role.",
          "modelAnswer": "`grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks."
        },
        {
          "marks": 5,
          "question": "Explain why Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Warning: `dense` changes visual order relative to DOM source order—avoid on interactive forms/links. Example: `.dense-grid {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) in one sentence?",
          "answer": "`grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks."
        },
        {
          "question": "What common bug happens with Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`) and how do you fix it?",
          "answer": "Tab focus skips around out of visual sequence."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks.",
        "Why: Warning: `dense` changes visual order relative to DOM source order—avoid on interactive forms/links.",
        "Watch out: Tab focus skips around out of visual sequence."
      ],
      "keySyntax": [
        ".dense-grid {",
        "display: grid;",
        "grid-template-columns: repeat(3, 1fr);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`).",
          "answer": "`grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks."
        },
        {
          "prompt": "Fix this mistake: `/* Applying dense packing to keyboard-navigated tab or form items */`",
          "answer": "Use `dense` strictly for non-interactive decorative/dashboard mosaics."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `grid-auto-rows` sizes auto-generated rows; `grid-auto-flow: dense` back-fills smaller items into earlier gaps left by wide `span 2` blocks. (Warning: `dense` changes visual order relative to DOM source order—avoid on interactive forms/links.)"
    }
  },
  {
    "id": "m13-l07",
    "moduleId": "m13",
    "order": 7,
    "title": "Grid Alignment (`place-items`, `place-content`, `*-self`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l06"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "grid"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Grid supports both item-inside-cell alignment (`justify-items`/`align-items`) and whole-track alignment (`justify-content`/`align-content`).",
    "definition": "`place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container.",
    "whyItExists": "`display: grid; place-items: center;` is the cleanest 2-line vertical & horizontal centering in CSS.",
    "syntax": {
      "code": ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }",
      "language": "css",
      "highlights": [
        "Grid Alignment (`place-items`, `place-content`, `*-self`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }",
        "explanation": "Executes or declares `.center-grid { display: grid; place-items: center; m` as part of `Grid Alignment (`place-items`, `place-content`, `*-self`)`."
      }
    ],
    "whenAndWhere": [
      "Use Grid Alignment (`place-items`, `place-content`, `*-self`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Grid Alignment (`place-items`, `place-content`, `*-self`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Grid Alignment (`place-items`, `place-content`, `*-self`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"center-grid\"><span>Perfectly centered inside cell</span></div>",
      "css": ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Grid Alignment (`place-items`, `place-content`, `*-self`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Grid Alignment (`place-items`, `place-content`, `*-self`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Grid Alignment (`place-items`, `place-content`, `*-self`)",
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
        "wrongCode": ".grid { justify-items: center; } /* when trying to center fixed tracks inside a wide container */",
        "whyItFails": "`justify-items` moves items inside cells rather than moving tracks.",
        "correctedCode": "Use `justify-content: center` on the grid container."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Grid Alignment (`place-items`, `place-content`, `*-self`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Grid Alignment (`place-items`, `place-content`, `*-self`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Grid Alignment (`place-items`, `place-content`, `*-self`): `place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container.",
            "Check the syntax key tokens: Grid Alignment (`place-items`, `place-content`, `*-self`).",
            "Begin with: .center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }",
            "Full working snippet:\n.center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".center-grid",
            "description": "Rendered output includes a valid target element for Grid Alignment (`place-items`, `place-content`, `*-self`)."
          },
          "solutionSnippet": ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Grid Alignment (`place-items`, `place-content`, `*-self`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"center-grid\"><span>Perfectly centered inside cell</span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".center-grid",
            "description": "Structure or style constraint verified for Grid Alignment (`place-items`, `place-content`, `*-self`)."
          },
          "solutionSnippet": ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Grid Alignment (`place-items`, `place-content`, `*-self`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Grid Alignment (`place-items`, `place-content`, `*-self`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".center-grid",
          "description": "Rendered output includes a valid target element for Grid Alignment (`place-items`, `place-content`, `*-self`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".center-grid",
          "description": "Structure or style constraint verified for Grid Alignment (`place-items`, `place-content`, `*-self`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"center-grid\"><span>Perfectly centered inside cell</span></div>",
        "css": ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Grid Alignment (`place-items`, `place-content`, `*-self`) and state its primary syntax or role.",
          "modelAnswer": "`place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container."
        },
        {
          "marks": 5,
          "question": "Explain why Grid Alignment (`place-items`, `place-content`, `*-self`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`display: grid; place-items: center;` is the cleanest 2-line vertical & horizontal centering in CSS. Example: `.center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Grid Alignment (`place-items`, `place-content`, `*-self`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Grid Alignment (`place-items`, `place-content`, `*-self`) in one sentence?",
          "answer": "`place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container."
        },
        {
          "question": "What common bug happens with Grid Alignment (`place-items`, `place-content`, `*-self`) and how do you fix it?",
          "answer": "`justify-items` moves items inside cells rather than moving tracks."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container.",
        "Why: `display: grid; place-items: center;` is the cleanest 2-line vertical & horizontal centering in CSS.",
        "Watch out: `justify-items` moves items inside cells rather than moving tracks."
      ],
      "keySyntax": [
        ".center-grid { display: grid; place-items: center; min-height: 110px; background: #ebf0fe; border: 1px dashed #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Grid Alignment (`place-items`, `place-content`, `*-self`).",
          "answer": "`place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container."
        },
        {
          "prompt": "Fix this mistake: `.grid { justify-items: center; } /* when trying to center fixed tracks inside a wide container */`",
          "answer": "Use `justify-content: center` on the grid container."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Grid Alignment (`place-items`, `place-content`, `*-self`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a lar"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `place-items: align justify` centers items inside their own cells; `place-content` aligns whole tracks inside a larger container. (`display: grid; place-items: center;` is the cleanest 2-line vertical & horizontal centering in CSS.)"
    }
  },
  {
    "id": "m13-l08",
    "moduleId": "m13",
    "order": 8,
    "title": "Nested Alignment with CSS `subgrid`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l07"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "nested"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Card grids often misalign when Card A's heading wraps onto 2 lines while Card B's fits on 1—`subgrid` locks child rows cleanly across the whole row!",
    "definition": "`grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly.",
    "whyItExists": "Every sibling card title, body, and action button aligns horizontally effortlessly.",
    "syntax": {
      "code": ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }",
      "language": "css",
      "highlights": [
        "Nested Alignment with CSS `subgrid`"
      ]
    },
    "lineByLine": [
      {
        "line": ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }",
        "explanation": "Executes or declares `.sub-parent { display: grid; grid-template-columns: ` as part of `Nested Alignment with CSS `subgrid``."
      },
      {
        "line": ".sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }",
        "explanation": "Executes or declares `.sub-card { display: grid; grid-row: span 3; grid-te` as part of `Nested Alignment with CSS `subgrid``."
      }
    ],
    "whenAndWhere": [
      "Use Nested Alignment with CSS `subgrid` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Nested Alignment with CSS `subgrid` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Nested Alignment with CSS `subgrid`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"sub-parent\"><div class=\"sub-card\"><strong>Short</strong><p>Body A</p><button>Go</button></div><div class=\"sub-card\"><strong>Two Line<br>Title</strong><p>Body B</p><button>Go</button></div></div>",
      "css": ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Nested Alignment with CSS `subgrid`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Nested Alignment with CSS `subgrid`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Nested Alignment with CSS `subgrid`",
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
        "wrongCode": ".card { display: grid; grid-template-rows: auto 1fr auto; } /* misaligned headings between cards */",
        "whyItFails": "Independent card grids don't share row heights across neighboring cards.",
        "correctedCode": "Use `grid-row: span 3; grid-template-rows: subgrid;` on cards."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Nested Alignment with CSS `subgrid` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Nested Alignment with CSS `subgrid` inside the starter workspace.",
          "hints": [
            "Recall the core role of Nested Alignment with CSS `subgrid`: `grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly.",
            "Check the syntax key tokens: Nested Alignment with CSS `subgrid`.",
            "Begin with: .sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }",
            "Full working snippet:\n.sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".sub-card",
            "description": "Rendered output includes a valid target element for Nested Alignment with CSS `subgrid`."
          },
          "solutionSnippet": ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Nested Alignment with CSS `subgrid` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"sub-parent\"><div class=\"sub-card\"><strong>Short</strong><p>Body A</p><button>Go</button></div><div class=\"sub-card\"><strong>Two Line<br>Title</strong><p>Body B</p><button>Go</button></div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".sub-card",
            "description": "Structure or style constraint verified for Nested Alignment with CSS `subgrid`."
          },
          "solutionSnippet": ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Nested Alignment with CSS `subgrid`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Nested Alignment with CSS `subgrid`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".sub-card",
          "description": "Rendered output includes a valid target element for Nested Alignment with CSS `subgrid`."
        },
        {
          "kind": "dom-exists",
          "selector": ".sub-card",
          "description": "Structure or style constraint verified for Nested Alignment with CSS `subgrid`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"sub-parent\"><div class=\"sub-card\"><strong>Short</strong><p>Body A</p><button>Go</button></div><div class=\"sub-card\"><strong>Two Line<br>Title</strong><p>Body B</p><button>Go</button></div></div>",
        "css": ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }\n.sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Nested Alignment with CSS `subgrid` and state its primary syntax or role.",
          "modelAnswer": "`grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly."
        },
        {
          "marks": 5,
          "question": "Explain why Nested Alignment with CSS `subgrid` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Every sibling card title, body, and action button aligns horizontally effortlessly. Example: `.sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Nested Alignment with CSS `subgrid`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Nested Alignment with CSS `subgrid` in one sentence?",
          "answer": "`grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly."
        },
        {
          "question": "What common bug happens with Nested Alignment with CSS `subgrid` and how do you fix it?",
          "answer": "Independent card grids don't share row heights across neighboring cards."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly.",
        "Why: Every sibling card title, body, and action button aligns horizontally effortlessly.",
        "Watch out: Independent card grids don't share row heights across neighboring cards."
      ],
      "keySyntax": [
        ".sub-parent { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }",
        ".sub-card { display: grid; grid-row: span 3; grid-template-rows: subgrid; border: 1px solid #cbd5e1; padding: 10px; gap: 4px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Nested Alignment with CSS `subgrid`.",
          "answer": "`grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly."
        },
        {
          "prompt": "Fix this mistake: `.card { display: grid; grid-template-rows: auto 1fr auto; } /* misaligned headings between cards */`",
          "answer": "Use `grid-row: span 3; grid-template-rows: subgrid;` on cards."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Nested Alignment with CSS `subgrid``?",
      "options": [
        "`grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent'",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `grid-template-rows: subgrid` allows a nested grid spanning parent tracks (`grid-row: span 3`) to adopt the parent's track sizing directly. (Every sibling card title, body, and action button aligns horizontally effortlessly.)"
    }
  },
  {
    "id": "m13-l09",
    "moduleId": "m13",
    "order": 9,
    "title": "12-Column Grids & Full-Bleed Article Patterns",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l08"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "12-column"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Two pro Grid layouts replace heavyweight frameworks: a 12-column responsive grid and a centered 65ch article with full-bleed breaks.",
    "definition": "`grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge.",
    "whyItExists": "Zero outer container wrappers needed to let wide code blocks or banners break out cleanly.",
    "syntax": {
      "code": ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }\n.article-grid > * { grid-column: 2; margin: 0; }\n.article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }",
      "language": "css",
      "highlights": [
        "12-Column Grids & Full-Bleed Article Patterns"
      ]
    },
    "lineByLine": [
      {
        "line": ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }",
        "explanation": "Executes or declares `.article-grid { display: grid; grid-template-columns` as part of `12-Column Grids & Full-Bleed Article Patterns`."
      },
      {
        "line": ".article-grid > * { grid-column: 2; margin: 0; }",
        "explanation": "Executes or declares `.article-grid > * { grid-column: 2; margin: 0; }` as part of `12-Column Grids & Full-Bleed Article Patterns`."
      },
      {
        "line": ".article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }",
        "explanation": "Executes or declares `.article-grid > .bleed { grid-column: 1 / -1; backgr` as part of `12-Column Grids & Full-Bleed Article Patterns`."
      }
    ],
    "whenAndWhere": [
      "Use 12-Column Grids & Full-Bleed Article Patterns when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing 12-Column Grids & Full-Bleed Article Patterns for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `12-Column Grids & Full-Bleed Article Patterns` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"article-grid\"><p>Centered prose</p><div class=\"bleed\">Full-bleed callout (1 / -1)</div><p>Continues aligned</p></div>",
      "css": ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }\n.article-grid > * { grid-column: 2; margin: 0; }\n.article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `12-Column Grids & Full-Bleed Article Patterns` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "12-Column Grids & Full-Bleed Article Patterns",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built 12-Column Grids & Full-Bleed Article Patterns",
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
        "wrongCode": ".prose { max-width: 65ch; margin: auto; } .full { width: 100vw; margin-left: calc(50% - 50vw); }",
        "whyItFails": "`100vw` triggers horizontal scrollbar bugs on Windows when a vertical scrollbar exists.",
        "correctedCode": "Use `1fr min(65ch, 100% - 2rem) 1fr` Grid columns instead of `100vw` hacks."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: 12-Column Grids & Full-Bleed Article Patterns -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for 12-Column Grids & Full-Bleed Article Patterns inside the starter workspace.",
          "hints": [
            "Recall the core role of 12-Column Grids & Full-Bleed Article Patterns: `grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge.",
            "Check the syntax key tokens: 12-Column Grids & Full-Bleed Article Patterns.",
            "Begin with: .article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }",
            "Full working snippet:\n.article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }\n.article-grid > * { grid-column: 2; margin: 0; }\n.article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".article-grid .bleed",
            "description": "Rendered output includes a valid target element for 12-Column Grids & Full-Bleed Article Patterns."
          },
          "solutionSnippet": ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }\n.article-grid > * { grid-column: 2; margin: 0; }\n.article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for 12-Column Grids & Full-Bleed Article Patterns and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"article-grid\"><p>Centered prose</p><div class=\"bleed\">Full-bleed callout (1 / -1)</div><p>Continues aligned</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".article-grid .bleed",
            "description": "Structure or style constraint verified for 12-Column Grids & Full-Bleed Article Patterns."
          },
          "solutionSnippet": ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }\n.article-grid > * { grid-column: 2; margin: 0; }\n.article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `12-Column Grids & Full-Bleed Article Patterns` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `12-Column Grids & Full-Bleed Article Patterns` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".article-grid .bleed",
          "description": "Rendered output includes a valid target element for 12-Column Grids & Full-Bleed Article Patterns."
        },
        {
          "kind": "dom-exists",
          "selector": ".article-grid .bleed",
          "description": "Structure or style constraint verified for 12-Column Grids & Full-Bleed Article Patterns."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"article-grid\"><p>Centered prose</p><div class=\"bleed\">Full-bleed callout (1 / -1)</div><p>Continues aligned</p></div>",
        "css": ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }\n.article-grid > * { grid-column: 2; margin: 0; }\n.article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define 12-Column Grids & Full-Bleed Article Patterns and state its primary syntax or role.",
          "modelAnswer": "`grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge."
        },
        {
          "marks": 5,
          "question": "Explain why 12-Column Grids & Full-Bleed Article Patterns exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Zero outer container wrappers needed to let wide code blocks or banners break out cleanly. Example: `.article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `12-Column Grids & Full-Bleed Article Patterns` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is 12-Column Grids & Full-Bleed Article Patterns in one sentence?",
          "answer": "`grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge."
        },
        {
          "question": "What common bug happens with 12-Column Grids & Full-Bleed Article Patterns and how do you fix it?",
          "answer": "`100vw` triggers horizontal scrollbar bugs on Windows when a vertical scrollbar exists."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge.",
        "Why: Zero outer container wrappers needed to let wide code blocks or banners break out cleanly.",
        "Watch out: `100vw` triggers horizontal scrollbar bugs on Windows when a vertical scrollbar exists."
      ],
      "keySyntax": [
        ".article-grid { display: grid; grid-template-columns: 1fr min(50ch, 100% - 1rem) 1fr; row-gap: 8px; }",
        ".article-grid > * { grid-column: 2; margin: 0; }",
        ".article-grid > .bleed { grid-column: 1 / -1; background: #2451e6; color: #fff; padding: 10px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of 12-Column Grids & Full-Bleed Article Patterns.",
          "answer": "`grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge."
        },
        {
          "prompt": "Fix this mistake: `.prose { max-width: 65ch; margin: auto; } .full { width: 100vw; margin-left: calc(50% - 50vw); }`",
          "answer": "Use `1fr min(65ch, 100% - 2rem) 1fr` Grid columns instead of `100vw` hacks."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `12-Column Grids & Full-Bleed Article Patterns`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-colu",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `grid-template-columns: 1fr min(65ch, 100% - 2rem) 1fr` centers reading text in column `2` while `.full { grid-column: 1 / -1; }` spans edge-to-edge. (Zero outer container wrappers needed to let wide code blocks or banners break out cleanly.)"
    }
  },
  {
    "id": "m13-l10",
    "moduleId": "m13",
    "order": 10,
    "title": "Grid Layout Verification & Debugging (`columns` vs Masonry)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m13-l09"
    ],
    "bookRef": {
      "chapters": [
        16
      ],
      "pages": "123-130"
    },
    "tags": [
      "css",
      "grid"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Inspect explicit vs implicit tracks with DevTools' Grid overlay badges while keeping emerging Masonry syntax progressive.",
    "definition": "Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly.",
    "whyItExists": "Aligned with textbook Chapter 16.8–16.9 & progressive enhancement principles.",
    "syntax": {
      "code": ".cols { columns: 2 140px; column-gap: 12px; }\n.cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }",
      "language": "css",
      "highlights": [
        "Grid Layout Verification & Debugging (`columns` vs Masonry)"
      ]
    },
    "lineByLine": [
      {
        "line": ".cols { columns: 2 140px; column-gap: 12px; }",
        "explanation": "Executes or declares `.cols { columns: 2 140px; column-gap: 12px; }` as part of `Grid Layout Verification & Debugging (`columns` vs Masonry)`."
      },
      {
        "line": ".cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }",
        "explanation": "Executes or declares `.cols p { break-inside: avoid; background: #f1f5f9; ` as part of `Grid Layout Verification & Debugging (`columns` vs Masonry)`."
      }
    ],
    "whenAndWhere": [
      "Use Grid Layout Verification & Debugging (`columns` vs Masonry) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Grid Layout Verification & Debugging (`columns` vs Masonry) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Grid Layout Verification & Debugging (`columns` vs Masonry)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"cols\"><p>Note 1</p><p>Note 2 (tall block stays unbroken via break-inside: avoid)</p><p>Note 3</p></div>",
      "css": ".cols { columns: 2 140px; column-gap: 12px; }\n.cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Grid Layout Verification & Debugging (`columns` vs Masonry)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Grid Layout Verification & Debugging (`columns` vs Masonry)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Grid Layout Verification & Debugging (`columns` vs Masonry)",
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
        "wrongCode": ".masonry { display: grid-lanes; } /* with zero fallback */",
        "whyItFails": "Experimental Grid Level 3 syntax isn't universally shipped without `@supports` fallback.",
        "correctedCode": "Provide `columns` or standard `display: grid` baseline cleanly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Grid Layout Verification & Debugging (`columns` vs Masonry) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Grid Layout Verification & Debugging (`columns` vs Masonry) inside the starter workspace.",
          "hints": [
            "Recall the core role of Grid Layout Verification & Debugging (`columns` vs Masonry): Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly.",
            "Check the syntax key tokens: Grid Layout Verification & Debugging (`columns` vs Masonry).",
            "Begin with: .cols { columns: 2 140px; column-gap: 12px; }",
            "Full working snippet:\n.cols { columns: 2 140px; column-gap: 12px; }\n.cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".cols",
            "description": "Rendered output includes a valid target element for Grid Layout Verification & Debugging (`columns` vs Masonry)."
          },
          "solutionSnippet": ".cols { columns: 2 140px; column-gap: 12px; }\n.cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Grid Layout Verification & Debugging (`columns` vs Masonry) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"cols\"><p>Note 1</p><p>Note 2 (tall block stays unbroken via break-inside: avoid)</p><p>Note 3</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".cols",
            "description": "Structure or style constraint verified for Grid Layout Verification & Debugging (`columns` vs Masonry)."
          },
          "solutionSnippet": ".cols { columns: 2 140px; column-gap: 12px; }\n.cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Grid Layout Verification & Debugging (`columns` vs Masonry)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Grid Layout Verification & Debugging (`columns` vs Masonry)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".cols",
          "description": "Rendered output includes a valid target element for Grid Layout Verification & Debugging (`columns` vs Masonry)."
        },
        {
          "kind": "dom-exists",
          "selector": ".cols",
          "description": "Structure or style constraint verified for Grid Layout Verification & Debugging (`columns` vs Masonry)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"cols\"><p>Note 1</p><p>Note 2 (tall block stays unbroken via break-inside: avoid)</p><p>Note 3</p></div>",
        "css": ".cols { columns: 2 140px; column-gap: 12px; }\n.cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Grid Layout Verification & Debugging (`columns` vs Masonry) and state its primary syntax or role.",
          "modelAnswer": "Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Grid Layout Verification & Debugging (`columns` vs Masonry) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Aligned with textbook Chapter 16.8–16.9 & progressive enhancement principles. Example: `.cols { columns: 2 140px; column-gap: 12px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Grid Layout Verification & Debugging (`columns` vs Masonry)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Grid Layout Verification & Debugging (`columns` vs Masonry) in one sentence?",
          "answer": "Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly."
        },
        {
          "question": "What common bug happens with Grid Layout Verification & Debugging (`columns` vs Masonry) and how do you fix it?",
          "answer": "Experimental Grid Level 3 syntax isn't universally shipped without `@supports` fallback."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly.",
        "Why: Aligned with textbook Chapter 16.8–16.9 & progressive enhancement principles.",
        "Watch out: Experimental Grid Level 3 syntax isn't universally shipped without `@supports` fallback."
      ],
      "keySyntax": [
        ".cols { columns: 2 140px; column-gap: 12px; }",
        ".cols p { break-inside: avoid; background: #f1f5f9; padding: 8px; margin-bottom: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Grid Layout Verification & Debugging (`columns` vs Masonry).",
          "answer": "Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly."
        },
        {
          "prompt": "Fix this mistake: `.masonry { display: grid-lanes; } /* with zero fallback */`",
          "answer": "Provide `columns` or standard `display: grid` baseline cleanly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Grid Layout Verification & Debugging (`columns` vs Masonry)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Use stable CSS multi-column (`columns: 3 220px`) or dense Grid today; treat emerging `display: grid-lanes` (masonry) behind `@supports` checks cleanly. (Aligned with textbook Chapter 16.8–16.9 & progressive enhancement principles.)"
    },
    "standardClarification": "Chapter 16.8 note: Native CSS Masonry (`grid-lanes`) is emerging; verify support via `@supports`."
  }
];
