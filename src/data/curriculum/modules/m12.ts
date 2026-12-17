import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m12-l01",
    "moduleId": "m12",
    "order": 1,
    "title": "Flex Containers, Items & Main vs Cross Axes",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "flex"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Flexbox arranges direct children along one primary dimension—a row or a column—distributing spare space effortlessly.",
    "definition": "Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis.",
    "whyItExists": "Switching to `flex-direction: column` swaps axes so `justify-content` aligns vertically and `align-items` horizontally.",
    "syntax": {
      "code": ".flex-row {\n  display: flex;\n  gap: 10px;\n  padding: 10px;\n  background: #f1f5f9;\n}",
      "language": "css",
      "highlights": [
        "Flex Containers, Items & Main vs Cross Axes"
      ]
    },
    "lineByLine": [
      {
        "line": ".flex-row {",
        "explanation": "Executes or declares `.flex-row {` as part of `Flex Containers, Items & Main vs Cross Axes`."
      },
      {
        "line": "display: flex;",
        "explanation": "Executes or declares `display: flex;` as part of `Flex Containers, Items & Main vs Cross Axes`."
      },
      {
        "line": "gap: 10px;",
        "explanation": "Executes or declares `gap: 10px;` as part of `Flex Containers, Items & Main vs Cross Axes`."
      },
      {
        "line": "padding: 10px;",
        "explanation": "Executes or declares `padding: 10px;` as part of `Flex Containers, Items & Main vs Cross Axes`."
      },
      {
        "line": "background: #f1f5f9;",
        "explanation": "Executes or declares `background: #f1f5f9;` as part of `Flex Containers, Items & Main vs Cross Axes`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Flex Containers, Items & Main vs Cross Axes`."
      }
    ],
    "whenAndWhere": [
      "Use Flex Containers, Items & Main vs Cross Axes when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Flex Containers, Items & Main vs Cross Axes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Flex Containers, Items & Main vs Cross Axes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"flex-row\"><div>One</div><div>Two</div><div>Three</div></div>",
      "css": ".flex-row { display: flex; gap: 10px; background: #f1f5f9; padding: 10px; } .flex-row div { background: #2451e6; color: #fff; padding: 10px 16px; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Flex Containers, Items & Main vs Cross Axes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Flex Containers, Items & Main vs Cross Axes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Flex Containers, Items & Main vs Cross Axes",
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
        "wrongCode": "/* Expecting justify-content: center to center vertically when flex-direction is row */",
        "whyItFails": "`justify-content` always follows the active Main Axis (`row` = horizontal).",
        "correctedCode": "Use `align-items: center` for cross-axis vertical centering in a row."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Flex Containers, Items & Main vs Cross Axes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Flex Containers, Items & Main vs Cross Axes inside the starter workspace.",
          "hints": [
            "Recall the core role of Flex Containers, Items & Main vs Cross Axes: Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis.",
            "Check the syntax key tokens: Flex Containers, Items & Main vs Cross Axes.",
            "Begin with: .flex-row {",
            "Full working snippet:\n.flex-row {\n  display: flex;\n  gap: 10px;\n  padding: 10px;\n  background: #f1f5f9;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".flex-row",
            "description": "Rendered output includes a valid target element for Flex Containers, Items & Main vs Cross Axes."
          },
          "solutionSnippet": ".flex-row {\n  display: flex;\n  gap: 10px;\n  padding: 10px;\n  background: #f1f5f9;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Flex Containers, Items & Main vs Cross Axes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"flex-row\"><div>One</div><div>Two</div><div>Three</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".flex-row",
            "description": "Structure or style constraint verified for Flex Containers, Items & Main vs Cross Axes."
          },
          "solutionSnippet": ".flex-row { display: flex; gap: 10px; background: #f1f5f9; padding: 10px; } .flex-row div { background: #2451e6; color: #fff; padding: 10px 16px; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Flex Containers, Items & Main vs Cross Axes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Flex Containers, Items & Main vs Cross Axes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".flex-row",
          "description": "Rendered output includes a valid target element for Flex Containers, Items & Main vs Cross Axes."
        },
        {
          "kind": "dom-exists",
          "selector": ".flex-row",
          "description": "Structure or style constraint verified for Flex Containers, Items & Main vs Cross Axes."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"flex-row\"><div>One</div><div>Two</div><div>Three</div></div>",
        "css": ".flex-row { display: flex; gap: 10px; background: #f1f5f9; padding: 10px; } .flex-row div { background: #2451e6; color: #fff; padding: 10px 16px; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Flex Containers, Items & Main vs Cross Axes and state its primary syntax or role.",
          "modelAnswer": "Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis."
        },
        {
          "marks": 5,
          "question": "Explain why Flex Containers, Items & Main vs Cross Axes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Switching to `flex-direction: column` swaps axes so `justify-content` aligns vertically and `align-items` horizontally. Example: `.flex-row {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Flex Containers, Items & Main vs Cross Axes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Flex Containers, Items & Main vs Cross Axes in one sentence?",
          "answer": "Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis."
        },
        {
          "question": "What common bug happens with Flex Containers, Items & Main vs Cross Axes and how do you fix it?",
          "answer": "`justify-content` always follows the active Main Axis (`row` = horizontal)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis.",
        "Why: Switching to `flex-direction: column` swaps axes so `justify-content` aligns vertically and `align-items` horizontally.",
        "Watch out: `justify-content` always follows the active Main Axis (`row` = horizontal)."
      ],
      "keySyntax": [
        ".flex-row {",
        "display: flex;",
        "gap: 10px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Flex Containers, Items & Main vs Cross Axes.",
          "answer": "Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis."
        },
        {
          "prompt": "Fix this mistake: `/* Expecting justify-content: center to center vertically when flex-direction is row */`",
          "answer": "Use `align-items: center` for cross-axis vertical centering in a row."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Flex Containers, Items & Main vs Cross Axes`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|col",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Setting `display: flex` turns direct children into flex items flowing along the Main Axis (`flex-direction: row|column`), perpendicular to the Cross Axis. (Switching to `flex-direction: column` swaps axes so `justify-content` aligns vertically and `align-items` horizontally.)"
    },
    "labId": "lab-flexbox"
  },
  {
    "id": "m12-l02",
    "moduleId": "m12",
    "order": 2,
    "title": "`flex-direction`, `flex-wrap` & `flex-flow`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l01"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "`flex-direction`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "By default flex items squeeze onto a single line (`nowrap`) until shrinking stops—`flex-wrap: wrap` lets items wrap onto clean rows.",
    "definition": "`flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands.",
    "whyItExists": "Note `*-reverse` flips visual order only without reordering keyboard Tab or screen-reader flow.",
    "syntax": {
      "code": ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }",
      "language": "css",
      "highlights": [
        "`flex-direction`, `flex-wrap` & `flex-flow`"
      ]
    },
    "lineByLine": [
      {
        "line": ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }",
        "explanation": "Executes or declares `.tag-wrap { display: flex; flex-flow: row wrap; gap:` as part of ``flex-direction`, `flex-wrap` & `flex-flow``."
      }
    ],
    "whenAndWhere": [
      "Use `flex-direction`, `flex-wrap` & `flex-flow` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `flex-direction`, `flex-wrap` & `flex-flow` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``flex-direction`, `flex-wrap` & `flex-flow`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"tag-wrap\"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>DOM</span><span>Fetch</span></div>",
      "css": ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; max-width: 240px; } .tag-wrap span { background: #ebf0fe; padding: 6px 12px; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``flex-direction`, `flex-wrap` & `flex-flow`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`flex-direction`, `flex-wrap` & `flex-flow`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `flex-direction`, `flex-wrap` & `flex-flow`",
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
        "wrongCode": ".btn-row { display: flex; flex-direction: row-reverse; }",
        "whyItFails": "Reverses visual order relative to keyboard Tab navigation.",
        "correctedCode": "Reorder HTML elements in logical reading sequence instead."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `flex-direction`, `flex-wrap` & `flex-flow` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `flex-direction`, `flex-wrap` & `flex-flow` inside the starter workspace.",
          "hints": [
            "Recall the core role of `flex-direction`, `flex-wrap` & `flex-flow`: `flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands.",
            "Check the syntax key tokens: `flex-direction`, `flex-wrap` & `flex-flow`.",
            "Begin with: .tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }",
            "Full working snippet:\n.tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag-wrap",
            "description": "Rendered output includes a valid target element for `flex-direction`, `flex-wrap` & `flex-flow`."
          },
          "solutionSnippet": ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `flex-direction`, `flex-wrap` & `flex-flow` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"tag-wrap\"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>DOM</span><span>Fetch</span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag-wrap",
            "description": "Structure or style constraint verified for `flex-direction`, `flex-wrap` & `flex-flow`."
          },
          "solutionSnippet": ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; max-width: 240px; } .tag-wrap span { background: #ebf0fe; padding: 6px 12px; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``flex-direction`, `flex-wrap` & `flex-flow`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``flex-direction`, `flex-wrap` & `flex-flow`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".tag-wrap",
          "description": "Rendered output includes a valid target element for `flex-direction`, `flex-wrap` & `flex-flow`."
        },
        {
          "kind": "dom-exists",
          "selector": ".tag-wrap",
          "description": "Structure or style constraint verified for `flex-direction`, `flex-wrap` & `flex-flow`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"tag-wrap\"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>DOM</span><span>Fetch</span></div>",
        "css": ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; max-width: 240px; } .tag-wrap span { background: #ebf0fe; padding: 6px 12px; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `flex-direction`, `flex-wrap` & `flex-flow` and state its primary syntax or role.",
          "modelAnswer": "`flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands."
        },
        {
          "marks": 5,
          "question": "Explain why `flex-direction`, `flex-wrap` & `flex-flow` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Note `*-reverse` flips visual order only without reordering keyboard Tab or screen-reader flow. Example: `.tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``flex-direction`, `flex-wrap` & `flex-flow`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `flex-direction`, `flex-wrap` & `flex-flow` in one sentence?",
          "answer": "`flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands."
        },
        {
          "question": "What common bug happens with `flex-direction`, `flex-wrap` & `flex-flow` and how do you fix it?",
          "answer": "Reverses visual order relative to keyboard Tab navigation."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands.",
        "Why: Note `*-reverse` flips visual order only without reordering keyboard Tab or screen-reader flow.",
        "Watch out: Reverses visual order relative to keyboard Tab navigation."
      ],
      "keySyntax": [
        ".tag-wrap { display: flex; flex-flow: row wrap; gap: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `flex-direction`, `flex-wrap` & `flex-flow`.",
          "answer": "`flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands."
        },
        {
          "prompt": "Fix this mistake: `.btn-row { display: flex; flex-direction: row-reverse; }`",
          "answer": "Reorder HTML elements in logical reading sequence instead."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``flex-direction`, `flex-wrap` & `flex-flow``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `flex-direction` sets `row`, `column`, or `*-reverse`; `flex-wrap` enables multi-line wrapping (`wrap`); `flex-flow` combines both shorthands. (Note `*-reverse` flips visual order only without reordering keyboard Tab or screen-reader flow.)"
    },
    "labId": "lab-flexbox"
  },
  {
    "id": "m12-l03",
    "moduleId": "m12",
    "order": 3,
    "title": "Main-Axis Alignment (`justify-content` & `gap`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l02"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "main-axis"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`justify-content` distributes leftover space along the Main Axis (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).",
    "definition": "`justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins.",
    "whyItExists": "Replacing margin hacks with `gap` eliminates `:last-child { margin-right: 0 }` workarounds.",
    "syntax": {
      "code": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f1f5f9;\n  padding: 10px 14px;\n}",
      "language": "css",
      "highlights": [
        "Main-Axis Alignment (`justify-content` & `gap`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".bar {",
        "explanation": "Executes or declares `.bar {` as part of `Main-Axis Alignment (`justify-content` & `gap`)`."
      },
      {
        "line": "display: flex;",
        "explanation": "Executes or declares `display: flex;` as part of `Main-Axis Alignment (`justify-content` & `gap`)`."
      },
      {
        "line": "justify-content: space-between;",
        "explanation": "Executes or declares `justify-content: space-between;` as part of `Main-Axis Alignment (`justify-content` & `gap`)`."
      },
      {
        "line": "align-items: center;",
        "explanation": "Executes or declares `align-items: center;` as part of `Main-Axis Alignment (`justify-content` & `gap`)`."
      },
      {
        "line": "gap: 12px;",
        "explanation": "Executes or declares `gap: 12px;` as part of `Main-Axis Alignment (`justify-content` & `gap`)`."
      },
      {
        "line": "background: #f1f5f9;",
        "explanation": "Executes or declares `background: #f1f5f9;` as part of `Main-Axis Alignment (`justify-content` & `gap`)`."
      }
    ],
    "whenAndWhere": [
      "Use Main-Axis Alignment (`justify-content` & `gap`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Main-Axis Alignment (`justify-content` & `gap`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Main-Axis Alignment (`justify-content` & `gap`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"bar\"><strong>Brand</strong><div>Links</div><button>Action</button></div>",
      "css": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f1f5f9;\n  padding: 10px 14px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Main-Axis Alignment (`justify-content` & `gap`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Main-Axis Alignment (`justify-content` & `gap`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Main-Axis Alignment (`justify-content` & `gap`)",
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
        "wrongCode": ".item { margin-right: 16px; } /* extra trailing gap at edge */",
        "whyItFails": "Creates uneven right spacing when items wrap onto multiple lines.",
        "correctedCode": "Use `gap: 16px` on the flex container."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Main-Axis Alignment (`justify-content` & `gap`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Main-Axis Alignment (`justify-content` & `gap`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Main-Axis Alignment (`justify-content` & `gap`): `justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins.",
            "Check the syntax key tokens: Main-Axis Alignment (`justify-content` & `gap`).",
            "Begin with: .bar {",
            "Full working snippet:\n.bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f1f5f9;\n  padding: 10px 14px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".bar",
            "description": "Rendered output includes a valid target element for Main-Axis Alignment (`justify-content` & `gap`)."
          },
          "solutionSnippet": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f1f5f9;\n  padding: 10px 14px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Main-Axis Alignment (`justify-content` & `gap`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"bar\"><strong>Brand</strong><div>Links</div><button>Action</button></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".bar",
            "description": "Structure or style constraint verified for Main-Axis Alignment (`justify-content` & `gap`)."
          },
          "solutionSnippet": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f1f5f9;\n  padding: 10px 14px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Main-Axis Alignment (`justify-content` & `gap`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Main-Axis Alignment (`justify-content` & `gap`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".bar",
          "description": "Rendered output includes a valid target element for Main-Axis Alignment (`justify-content` & `gap`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".bar",
          "description": "Structure or style constraint verified for Main-Axis Alignment (`justify-content` & `gap`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"bar\"><strong>Brand</strong><div>Links</div><button>Action</button></div>",
        "css": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  background: #f1f5f9;\n  padding: 10px 14px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Main-Axis Alignment (`justify-content` & `gap`) and state its primary syntax or role.",
          "modelAnswer": "`justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins."
        },
        {
          "marks": 5,
          "question": "Explain why Main-Axis Alignment (`justify-content` & `gap`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Replacing margin hacks with `gap` eliminates `:last-child { margin-right: 0 }` workarounds. Example: `.bar {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Main-Axis Alignment (`justify-content` & `gap`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Main-Axis Alignment (`justify-content` & `gap`) in one sentence?",
          "answer": "`justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins."
        },
        {
          "question": "What common bug happens with Main-Axis Alignment (`justify-content` & `gap`) and how do you fix it?",
          "answer": "Creates uneven right spacing when items wrap onto multiple lines."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins.",
        "Why: Replacing margin hacks with `gap` eliminates `:last-child { margin-right: 0 }` workarounds.",
        "Watch out: Creates uneven right spacing when items wrap onto multiple lines."
      ],
      "keySyntax": [
        ".bar {",
        "display: flex;",
        "justify-content: space-between;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Main-Axis Alignment (`justify-content` & `gap`).",
          "answer": "`justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins."
        },
        {
          "prompt": "Fix this mistake: `.item { margin-right: 16px; } /* extra trailing gap at edge */`",
          "answer": "Use `gap: 16px` on the flex container."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Main-Axis Alignment (`justify-content` & `gap`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without out"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `justify-content` aligns items on the main axis while `gap` inserts gutters strictly between flex items without outer-edge margins. (Replacing margin hacks with `gap` eliminates `:last-child { margin-right: 0 }` workarounds.)"
    },
    "labId": "lab-flexbox"
  },
  {
    "id": "m12-l04",
    "moduleId": "m12",
    "order": 4,
    "title": "Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l03"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "cross-axis"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Align items vertically within a row using `align-items` (`stretch`, `flex-start`, `center`, `flex-end`, `baseline`), or pack wrapped lines with `align-content`.",
    "definition": "`align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child.",
    "whyItExists": "`align-items: baseline` aligns mixed font sizes neatly along their text baseline!",
    "syntax": {
      "code": ".cards { display: flex; align-items: stretch; gap: 10px; }\n.cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }",
      "language": "css",
      "highlights": [
        "Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".cards { display: flex; align-items: stretch; gap: 10px; }",
        "explanation": "Executes or declares `.cards { display: flex; align-items: stretch; gap: 1` as part of `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)`."
      },
      {
        "line": ".cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }",
        "explanation": "Executes or declares `.cards > div { flex: 1; padding: 12px; background: #` as part of `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)`."
      }
    ],
    "whenAndWhere": [
      "Use Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"cards\"><div>Short</div><div>Tall card with multiple wrapped lines of content</div></div>",
      "css": ".cards { display: flex; align-items: stretch; gap: 10px; }\n.cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)",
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
        "wrongCode": ".container { display: flex; align-content: center; } /* single-line flex! */",
        "whyItFails": "`align-content` only applies when `flex-wrap: wrap` wraps into 2+ lines.",
        "correctedCode": "Use `align-items: center` for single-line cross-axis alignment."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Cross-Axis Alignment (`align-items`, `align-content`, `align-self`): `align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child.",
            "Check the syntax key tokens: Cross-Axis Alignment (`align-items`, `align-content`, `align-self`).",
            "Begin with: .cards { display: flex; align-items: stretch; gap: 10px; }",
            "Full working snippet:\n.cards { display: flex; align-items: stretch; gap: 10px; }\n.cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".cards",
            "description": "Rendered output includes a valid target element for Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)."
          },
          "solutionSnippet": ".cards { display: flex; align-items: stretch; gap: 10px; }\n.cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"cards\"><div>Short</div><div>Tall card with multiple wrapped lines of content</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".cards",
            "description": "Structure or style constraint verified for Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)."
          },
          "solutionSnippet": ".cards { display: flex; align-items: stretch; gap: 10px; }\n.cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".cards",
          "description": "Rendered output includes a valid target element for Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".cards",
          "description": "Structure or style constraint verified for Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"cards\"><div>Short</div><div>Tall card with multiple wrapped lines of content</div></div>",
        "css": ".cards { display: flex; align-items: stretch; gap: 10px; }\n.cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) and state its primary syntax or role.",
          "modelAnswer": "`align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child."
        },
        {
          "marks": 5,
          "question": "Explain why Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`align-items: baseline` aligns mixed font sizes neatly along their text baseline! Example: `.cards { display: flex; align-items: stretch; gap: 10px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) in one sentence?",
          "answer": "`align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child."
        },
        {
          "question": "What common bug happens with Cross-Axis Alignment (`align-items`, `align-content`, `align-self`) and how do you fix it?",
          "answer": "`align-content` only applies when `flex-wrap: wrap` wraps into 2+ lines."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child.",
        "Why: `align-items: baseline` aligns mixed font sizes neatly along their text baseline!",
        "Watch out: `align-content` only applies when `flex-wrap: wrap` wraps into 2+ lines."
      ],
      "keySyntax": [
        ".cards { display: flex; align-items: stretch; gap: 10px; }",
        ".cards > div { flex: 1; padding: 12px; background: #ebf0fe; border-radius: 6px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Cross-Axis Alignment (`align-items`, `align-content`, `align-self`).",
          "answer": "`align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child."
        },
        {
          "prompt": "Fix this mistake: `.container { display: flex; align-content: center; } /* single-line flex! */`",
          "answer": "Use `align-items: center` for single-line cross-axis alignment."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)`?",
      "options": [
        "`align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrap",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `align-items` aligns items per flex line (defaults to `stretch` equal heights); `align-content` packs multiple wrapped lines vertically; `align-self` overrides alignment for one child. (`align-items: baseline` aligns mixed font sizes neatly along their text baseline!)"
    }
  },
  {
    "id": "m12-l05",
    "moduleId": "m12",
    "order": 5,
    "title": "`flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l04"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "`flex-grow`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Three item properties govern how every child starts (`flex-basis`), expands into free space (`flex-grow`), or yields when crowded (`flex-shrink`).",
    "definition": "Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`.",
    "whyItExists": "Container 600px with three `100px` basis items (`grow: 1, 2, 1`): 300px free shares as `75, 150, 75` -> `175px, 250px, 175px`.",
    "syntax": {
      "code": ".grow-row { display: flex; gap: 6px; }\n.g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }\n.g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }",
      "language": "css",
      "highlights": [
        "`flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math"
      ]
    },
    "lineByLine": [
      {
        "line": ".grow-row { display: flex; gap: 6px; }",
        "explanation": "Executes or declares `.grow-row { display: flex; gap: 6px; }` as part of ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math`."
      },
      {
        "line": ".g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }",
        "explanation": "Executes or declares `.g1 { flex: 1 1 80px; background: #2451e6; color: #f` as part of ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math`."
      },
      {
        "line": ".g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }",
        "explanation": "Executes or declares `.g2 { flex: 2 1 80px; background: #0f766e; color: #f` as part of ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math`."
      }
    ],
    "whenAndWhere": [
      "Use `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"grow-row\"><div class=\"g1\">1x</div><div class=\"g2\">2x</div><div class=\"g1\">1x</div></div>",
      "css": ".grow-row { display: flex; gap: 6px; }\n.g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }\n.g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math",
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
        "wrongCode": "/* Expecting flex-grow: 1 items with uneven long text to stay exact 1:1 width with flex-basis: auto */",
        "whyItFails": "`flex-basis: auto` adds free space on top of differing content sizes.",
        "correctedCode": "Use `flex: 1` (`1 1 0%`) for equal proportional splits."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math inside the starter workspace.",
          "hints": [
            "Recall the core role of `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math: Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`.",
            "Check the syntax key tokens: `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math.",
            "Begin with: .grow-row { display: flex; gap: 6px; }",
            "Full working snippet:\n.grow-row { display: flex; gap: 6px; }\n.g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }\n.g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".grow-row",
            "description": "Rendered output includes a valid target element for `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math."
          },
          "solutionSnippet": ".grow-row { display: flex; gap: 6px; }\n.g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }\n.g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"grow-row\"><div class=\"g1\">1x</div><div class=\"g2\">2x</div><div class=\"g1\">1x</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".grow-row",
            "description": "Structure or style constraint verified for `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math."
          },
          "solutionSnippet": ".grow-row { display: flex; gap: 6px; }\n.g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }\n.g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".grow-row",
          "description": "Rendered output includes a valid target element for `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math."
        },
        {
          "kind": "dom-exists",
          "selector": ".grow-row",
          "description": "Structure or style constraint verified for `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"grow-row\"><div class=\"g1\">1x</div><div class=\"g2\">2x</div><div class=\"g1\">1x</div></div>",
        "css": ".grow-row { display: flex; gap: 6px; }\n.g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }\n.g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math and state its primary syntax or role.",
          "modelAnswer": "Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`."
        },
        {
          "marks": 5,
          "question": "Explain why `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Container 600px with three `100px` basis items (`grow: 1, 2, 1`): 300px free shares as `75, 150, 75` -> `175px, 250px, 175px`. Example: `.grow-row { display: flex; gap: 6px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math in one sentence?",
          "answer": "Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`."
        },
        {
          "question": "What common bug happens with `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math and how do you fix it?",
          "answer": "`flex-basis: auto` adds free space on top of differing content sizes."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`.",
        "Why: Container 600px with three `100px` basis items (`grow: 1, 2, 1`): 300px free shares as `75, 150, 75` -> `175px, 250px, 175px`.",
        "Watch out: `flex-basis: auto` adds free space on top of differing content sizes."
      ],
      "keySyntax": [
        ".grow-row { display: flex; gap: 6px; }",
        ".g1 { flex: 1 1 80px; background: #2451e6; color: #fff; padding: 10px; }",
        ".g2 { flex: 2 1 80px; background: #0f766e; color: #fff; padding: 10px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math.",
          "answer": "Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`."
        },
        {
          "prompt": "Fix this mistake: `/* Expecting flex-grow: 1 items with uneven long text to stay exact 1:1 width with flex-basis: auto */`",
          "answer": "Use `flex: 1` (`1 1 0%`) for equal proportional splits."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks ov",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Step 1 gives items `flex-basis`; Step 2 shares positive free space proportionally by `flex-grow`; Step 3 shrinks overflow proportionally by `flex-shrink × basis`. (Container 600px with three `100px` basis items (`grow: 1, 2, 1`): 300px free shares as `75, 150, 75` -> `175px, 250px, 175px`.)"
    },
    "labId": "lab-flexbox"
  },
  {
    "id": "m12-l06",
    "moduleId": "m12",
    "order": 6,
    "title": "The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l05"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "the"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Always use the `flex` shorthand rather than juggling individual `grow`/`shrink`/`basis` declarations—and remember `min-width: 0`!",
    "definition": "`flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink.",
    "whyItExists": "Without `min-width: 0`, flex items refuse to shrink below their unwrapped word width and push out of the viewport.",
    "syntax": {
      "code": ".search-group { display: flex; gap: 6px; max-width: 320px; }\n.search-group input { flex: 1; min-width: 0; padding: 6px; }\n.search-group button { flex: none; padding: 6px 12px; }",
      "language": "css",
      "highlights": [
        "The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`"
      ]
    },
    "lineByLine": [
      {
        "line": ".search-group { display: flex; gap: 6px; max-width: 320px; }",
        "explanation": "Executes or declares `.search-group { display: flex; gap: 6px; max-width: ` as part of `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0``."
      },
      {
        "line": ".search-group input { flex: 1; min-width: 0; padding: 6px; }",
        "explanation": "Executes or declares `.search-group input { flex: 1; min-width: 0; padding` as part of `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0``."
      },
      {
        "line": ".search-group button { flex: none; padding: 6px 12px; }",
        "explanation": "Executes or declares `.search-group button { flex: none; padding: 6px 12px` as part of `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0``."
      }
    ],
    "whenAndWhere": [
      "Use The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"search-group\"><input placeholder=\"Flexible search input\"><button>Go</button></div>",
      "css": ".search-group { display: flex; gap: 6px; max-width: 320px; }\n.search-group input { flex: 1; min-width: 0; padding: 6px; }\n.search-group button { flex: none; padding: 6px 12px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`",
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
        "wrongCode": ".panel { flex: 1; } /* containing a long <pre> block overflows horizontally */",
        "whyItFails": "Default `min-width: auto` resists shrinking.",
        "correctedCode": ".panel { flex: 1; min-width: 0; overflow-x: auto; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` inside the starter workspace.",
          "hints": [
            "Recall the core role of The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`: `flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink.",
            "Check the syntax key tokens: The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`.",
            "Begin with: .search-group { display: flex; gap: 6px; max-width: 320px; }",
            "Full working snippet:\n.search-group { display: flex; gap: 6px; max-width: 320px; }\n.search-group input { flex: 1; min-width: 0; padding: 6px; }\n.search-group button { flex: none; padding: 6px 12px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".search-group input",
            "description": "Rendered output includes a valid target element for The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`."
          },
          "solutionSnippet": ".search-group { display: flex; gap: 6px; max-width: 320px; }\n.search-group input { flex: 1; min-width: 0; padding: 6px; }\n.search-group button { flex: none; padding: 6px 12px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"search-group\"><input placeholder=\"Flexible search input\"><button>Go</button></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".search-group input",
            "description": "Structure or style constraint verified for The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`."
          },
          "solutionSnippet": ".search-group { display: flex; gap: 6px; max-width: 320px; }\n.search-group input { flex: 1; min-width: 0; padding: 6px; }\n.search-group button { flex: none; padding: 6px 12px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".search-group input",
          "description": "Rendered output includes a valid target element for The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`."
        },
        {
          "kind": "dom-exists",
          "selector": ".search-group input",
          "description": "Structure or style constraint verified for The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"search-group\"><input placeholder=\"Flexible search input\"><button>Go</button></div>",
        "css": ".search-group { display: flex; gap: 6px; max-width: 320px; }\n.search-group input { flex: 1; min-width: 0; padding: 6px; }\n.search-group button { flex: none; padding: 6px 12px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` and state its primary syntax or role.",
          "modelAnswer": "`flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink."
        },
        {
          "marks": 5,
          "question": "Explain why The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Without `min-width: 0`, flex items refuse to shrink below their unwrapped word width and push out of the viewport. Example: `.search-group { display: flex; gap: 6px; max-width: 320px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` in one sentence?",
          "answer": "`flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink."
        },
        {
          "question": "What common bug happens with The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0` and how do you fix it?",
          "answer": "Default `min-width: auto` resists shrinking."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink.",
        "Why: Without `min-width: 0`, flex items refuse to shrink below their unwrapped word width and push out of the viewport.",
        "Watch out: Default `min-width: auto` resists shrinking."
      ],
      "keySyntax": [
        ".search-group { display: flex; gap: 6px; max-width: 320px; }",
        ".search-group input { flex: 1; min-width: 0; padding: 6px; }",
        ".search-group button { flex: none; padding: 6px 12px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`.",
          "answer": "`flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink."
        },
        {
          "prompt": "Fix this mistake: `.panel { flex: 1; } /* containing a long <pre> block overflows horizontally */`",
          "answer": ".panel { flex: 1; min-width: 0; overflow-x: auto; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) c",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `flex: 1` (`1 1 0%`) makes equal columns; `flex: auto` (`1 1 auto`) sizes from content; `flex: none` (`0 0 auto`) creates rigid non-shrinking items; `min-width: 0` allows overflowing `<pre>`/URL children to shrink. (Without `min-width: 0`, flex items refuse to shrink below their unwrapped word width and push out of the viewport.)"
    }
  },
  {
    "id": "m12-l07",
    "moduleId": "m12",
    "order": 7,
    "title": "Auto Margins in Flexbox (`margin-left: auto` Navbar Push)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l06"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "auto"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Inside Flexbox, `margin-inline-start: auto` swallows every pixel of remaining space to push one or more items cleanly to the far end.",
    "definition": "Automatic margins consume available free space along the corresponding axis before `justify-content` runs.",
    "whyItExists": "Separates logo left, primary links middle, and Sign In button right cleanly without extra wrapper divs.",
    "syntax": {
      "code": ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }\n.top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }",
      "language": "css",
      "highlights": [
        "Auto Margins in Flexbox (`margin-left: auto` Navbar Push)"
      ]
    },
    "lineByLine": [
      {
        "line": ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }",
        "explanation": "Executes or declares `.top-nav { display: flex; align-items: center; gap: ` as part of `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)`."
      },
      {
        "line": ".top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }",
        "explanation": "Executes or declares `.top-nav .cta { margin-inline-start: auto; backgroun` as part of `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)`."
      }
    ],
    "whenAndWhere": [
      "Use Auto Margins in Flexbox (`margin-left: auto` Navbar Push) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Auto Margins in Flexbox (`margin-left: auto` Navbar Push) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<nav class=\"top-nav\"><strong>Brand</strong><a href=\"#\">Docs</a><a href=\"#\" class=\"cta\">Sign In</a></nav>",
      "css": ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }\n.top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Auto Margins in Flexbox (`margin-left: auto` Navbar Push)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Auto Margins in Flexbox (`margin-left: auto` Navbar Push)",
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
        "wrongCode": "<div style=\"display:flex\"><div style=\"width:70%\">Brand</div><button>Sign In</button></div>",
        "whyItFails": "Hardcoded 70% width collapses poorly across devices.",
        "correctedCode": "Put `margin-inline-start: auto` on `.cta`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Auto Margins in Flexbox (`margin-left: auto` Navbar Push) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Auto Margins in Flexbox (`margin-left: auto` Navbar Push) inside the starter workspace.",
          "hints": [
            "Recall the core role of Auto Margins in Flexbox (`margin-left: auto` Navbar Push): Automatic margins consume available free space along the corresponding axis before `justify-content` runs.",
            "Check the syntax key tokens: Auto Margins in Flexbox (`margin-left: auto` Navbar Push).",
            "Begin with: .top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }",
            "Full working snippet:\n.top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }\n.top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".top-nav .cta",
            "description": "Rendered output includes a valid target element for Auto Margins in Flexbox (`margin-left: auto` Navbar Push)."
          },
          "solutionSnippet": ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }\n.top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Auto Margins in Flexbox (`margin-left: auto` Navbar Push) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<nav class=\"top-nav\"><strong>Brand</strong><a href=\"#\">Docs</a><a href=\"#\" class=\"cta\">Sign In</a></nav>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".top-nav .cta",
            "description": "Structure or style constraint verified for Auto Margins in Flexbox (`margin-left: auto` Navbar Push)."
          },
          "solutionSnippet": ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }\n.top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".top-nav .cta",
          "description": "Rendered output includes a valid target element for Auto Margins in Flexbox (`margin-left: auto` Navbar Push)."
        },
        {
          "kind": "dom-exists",
          "selector": ".top-nav .cta",
          "description": "Structure or style constraint verified for Auto Margins in Flexbox (`margin-left: auto` Navbar Push)."
        }
      ],
      "sampleSolution": {
        "html": "<nav class=\"top-nav\"><strong>Brand</strong><a href=\"#\">Docs</a><a href=\"#\" class=\"cta\">Sign In</a></nav>",
        "css": ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }\n.top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Auto Margins in Flexbox (`margin-left: auto` Navbar Push) and state its primary syntax or role.",
          "modelAnswer": "Automatic margins consume available free space along the corresponding axis before `justify-content` runs."
        },
        {
          "marks": 5,
          "question": "Explain why Auto Margins in Flexbox (`margin-left: auto` Navbar Push) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Separates logo left, primary links middle, and Sign In button right cleanly without extra wrapper divs. Example: `.top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Auto Margins in Flexbox (`margin-left: auto` Navbar Push) in one sentence?",
          "answer": "Automatic margins consume available free space along the corresponding axis before `justify-content` runs."
        },
        {
          "question": "What common bug happens with Auto Margins in Flexbox (`margin-left: auto` Navbar Push) and how do you fix it?",
          "answer": "Hardcoded 70% width collapses poorly across devices."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Automatic margins consume available free space along the corresponding axis before `justify-content` runs.",
        "Why: Separates logo left, primary links middle, and Sign In button right cleanly without extra wrapper divs.",
        "Watch out: Hardcoded 70% width collapses poorly across devices."
      ],
      "keySyntax": [
        ".top-nav { display: flex; align-items: center; gap: 14px; padding: 10px 14px; border: 1px solid #cbd5e1; }",
        ".top-nav .cta { margin-inline-start: auto; background: #2451e6; color: #fff; padding: 6px 12px; border-radius: 6px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Auto Margins in Flexbox (`margin-left: auto` Navbar Push).",
          "answer": "Automatic margins consume available free space along the corresponding axis before `justify-content` runs."
        },
        {
          "prompt": "Fix this mistake: `<div style=\"display:flex\"><div style=\"width:70%\">Brand</div><button>Sign In</button></div>`",
          "answer": "Put `margin-inline-start: auto` on `.cta`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Auto Margins in Flexbox (`margin-left: auto` Navbar Push)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Automatic margins consume available free space along the corresponding axis before `justify-content` runs."
      ],
      "correctIndex": 3,
      "explanation": "Correct: Automatic margins consume available free space along the corresponding axis before `justify-content` runs. (Separates logo left, primary links middle, and Sign In button right cleanly without extra wrapper divs.)"
    }
  },
  {
    "id": "m12-l08",
    "moduleId": "m12",
    "order": 8,
    "title": "Visual `order` vs DOM Accessibility Order",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l07"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "visual"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "CSS `order` moves flex items visually without altering the DOM or keyboard navigation flow.",
    "definition": "`order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers.",
    "whyItExists": "Confusing Tab jumps break WCAG Focus Order (2.4.3) if `order` scrambles interactive controls.",
    "syntax": {
      "code": ".row { display: flex; gap: 8px; }\n/* Avoid scrambling Tab links; keep DOM logical */",
      "language": "css",
      "highlights": [
        "Visual `order` vs DOM Accessibility Order"
      ]
    },
    "lineByLine": [
      {
        "line": ".row { display: flex; gap: 8px; }",
        "explanation": "Executes or declares `.row { display: flex; gap: 8px; }` as part of `Visual `order` vs DOM Accessibility Order`."
      }
    ],
    "whenAndWhere": [
      "Use Visual `order` vs DOM Accessibility Order when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Visual `order` vs DOM Accessibility Order for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Visual `order` vs DOM Accessibility Order` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"row\"><button>1st</button><button>2nd</button><button>3rd</button></div>",
      "css": ".row { display: flex; gap: 8px; }\n/* Avoid scrambling Tab links; keep DOM logical */",
      "js": "",
      "description": "Modify the code tabs to observe how `Visual `order` vs DOM Accessibility Order` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Visual `order` vs DOM Accessibility Order",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Visual `order` vs DOM Accessibility Order",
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
        "wrongCode": ".first-tab { order: 3; } .third-tab { order: 1; }",
        "whyItFails": "Keyboard user presses Tab expecting left-to-right navigation and jumps backwards.",
        "correctedCode": "Match HTML source order directly to visual reading order."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Visual `order` vs DOM Accessibility Order -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Visual `order` vs DOM Accessibility Order inside the starter workspace.",
          "hints": [
            "Recall the core role of Visual `order` vs DOM Accessibility Order: `order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers.",
            "Check the syntax key tokens: Visual `order` vs DOM Accessibility Order.",
            "Begin with: .row { display: flex; gap: 8px; }",
            "Full working snippet:\n.row { display: flex; gap: 8px; }\n/* Avoid scrambling Tab links; keep DOM logical */"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".row button",
            "description": "Rendered output includes a valid target element for Visual `order` vs DOM Accessibility Order."
          },
          "solutionSnippet": ".row { display: flex; gap: 8px; }\n/* Avoid scrambling Tab links; keep DOM logical */"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Visual `order` vs DOM Accessibility Order and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"row\"><button>1st</button><button>2nd</button><button>3rd</button></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".row button",
            "description": "Structure or style constraint verified for Visual `order` vs DOM Accessibility Order."
          },
          "solutionSnippet": ".row { display: flex; gap: 8px; }\n/* Avoid scrambling Tab links; keep DOM logical */"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Visual `order` vs DOM Accessibility Order` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Visual `order` vs DOM Accessibility Order` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".row button",
          "description": "Rendered output includes a valid target element for Visual `order` vs DOM Accessibility Order."
        },
        {
          "kind": "dom-exists",
          "selector": ".row button",
          "description": "Structure or style constraint verified for Visual `order` vs DOM Accessibility Order."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"row\"><button>1st</button><button>2nd</button><button>3rd</button></div>",
        "css": ".row { display: flex; gap: 8px; }\n/* Avoid scrambling Tab links; keep DOM logical */",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Visual `order` vs DOM Accessibility Order and state its primary syntax or role.",
          "modelAnswer": "`order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers."
        },
        {
          "marks": 5,
          "question": "Explain why Visual `order` vs DOM Accessibility Order exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Confusing Tab jumps break WCAG Focus Order (2.4.3) if `order` scrambles interactive controls. Example: `.row { display: flex; gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Visual `order` vs DOM Accessibility Order` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Visual `order` vs DOM Accessibility Order in one sentence?",
          "answer": "`order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers."
        },
        {
          "question": "What common bug happens with Visual `order` vs DOM Accessibility Order and how do you fix it?",
          "answer": "Keyboard user presses Tab expecting left-to-right navigation and jumps backwards."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers.",
        "Why: Confusing Tab jumps break WCAG Focus Order (2.4.3) if `order` scrambles interactive controls.",
        "Watch out: Keyboard user presses Tab expecting left-to-right navigation and jumps backwards."
      ],
      "keySyntax": [
        ".row { display: flex; gap: 8px; }",
        "/* Avoid scrambling Tab links; keep DOM logical */"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Visual `order` vs DOM Accessibility Order.",
          "answer": "`order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers."
        },
        {
          "prompt": "Fix this mistake: `.first-tab { order: 3; } .third-tab { order: 1; }`",
          "answer": "Match HTML source order directly to visual reading order."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Visual `order` vs DOM Accessibility Order`?",
      "options": [
        "`order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab f",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `order: <integer>` (default 0) sorts flex items visually within a line while preserving HTML source order for Tab focus and screen readers. (Confusing Tab jumps break WCAG Focus Order (2.4.3) if `order` scrambles interactive controls.)"
    }
  },
  {
    "id": "m12-l09",
    "moduleId": "m12",
    "order": 9,
    "title": "Nested Flexbox & Sticky Footer Cards",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l08"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "nested"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combining a column card flex container (`flex-direction: column`) with `flex: 1` on the body anchors card footers identically across rows.",
    "definition": "A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge.",
    "whyItExists": "Every SaaS pricing card and dashboard widget relies on nested Flexbox patterns.",
    "syntax": {
      "code": ".row-cards { display: flex; gap: 12px; }\n.flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.flex-card p { flex: 1; }",
      "language": "css",
      "highlights": [
        "Nested Flexbox & Sticky Footer Cards"
      ]
    },
    "lineByLine": [
      {
        "line": ".row-cards { display: flex; gap: 12px; }",
        "explanation": "Executes or declares `.row-cards { display: flex; gap: 12px; }` as part of `Nested Flexbox & Sticky Footer Cards`."
      },
      {
        "line": ".flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }",
        "explanation": "Executes or declares `.flex-card { flex: 1; display: flex; flex-direction:` as part of `Nested Flexbox & Sticky Footer Cards`."
      },
      {
        "line": ".flex-card p { flex: 1; }",
        "explanation": "Executes or declares `.flex-card p { flex: 1; }` as part of `Nested Flexbox & Sticky Footer Cards`."
      }
    ],
    "whenAndWhere": [
      "Use Nested Flexbox & Sticky Footer Cards when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Nested Flexbox & Sticky Footer Cards for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Nested Flexbox & Sticky Footer Cards` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"row-cards\"><div class=\"flex-card\"><h3>A</h3><p>Short</p><button>Pick</button></div><div class=\"flex-card\"><h3>B</h3><p>Much longer description wrapping across lines.</p><button>Pick</button></div></div>",
      "css": ".row-cards { display: flex; gap: 12px; }\n.flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.flex-card p { flex: 1; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Nested Flexbox & Sticky Footer Cards` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Nested Flexbox & Sticky Footer Cards",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Nested Flexbox & Sticky Footer Cards",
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
        "wrongCode": ".flex-card button { position: absolute; bottom: 12px; }",
        "whyItFails": "Overlaps longer paragraph text on narrow cards.",
        "correctedCode": "Put `flex: 1` on the card body instead of absolute positioning the button."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Nested Flexbox & Sticky Footer Cards -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Nested Flexbox & Sticky Footer Cards inside the starter workspace.",
          "hints": [
            "Recall the core role of Nested Flexbox & Sticky Footer Cards: A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge.",
            "Check the syntax key tokens: Nested Flexbox & Sticky Footer Cards.",
            "Begin with: .row-cards { display: flex; gap: 12px; }",
            "Full working snippet:\n.row-cards { display: flex; gap: 12px; }\n.flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.flex-card p { flex: 1; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".flex-card p",
            "description": "Rendered output includes a valid target element for Nested Flexbox & Sticky Footer Cards."
          },
          "solutionSnippet": ".row-cards { display: flex; gap: 12px; }\n.flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.flex-card p { flex: 1; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Nested Flexbox & Sticky Footer Cards and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"row-cards\"><div class=\"flex-card\"><h3>A</h3><p>Short</p><button>Pick</button></div><div class=\"flex-card\"><h3>B</h3><p>Much longer description wrapping across lines.</p><button>Pick</button></div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".flex-card p",
            "description": "Structure or style constraint verified for Nested Flexbox & Sticky Footer Cards."
          },
          "solutionSnippet": ".row-cards { display: flex; gap: 12px; }\n.flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.flex-card p { flex: 1; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Nested Flexbox & Sticky Footer Cards` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Nested Flexbox & Sticky Footer Cards` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".flex-card p",
          "description": "Rendered output includes a valid target element for Nested Flexbox & Sticky Footer Cards."
        },
        {
          "kind": "dom-exists",
          "selector": ".flex-card p",
          "description": "Structure or style constraint verified for Nested Flexbox & Sticky Footer Cards."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"row-cards\"><div class=\"flex-card\"><h3>A</h3><p>Short</p><button>Pick</button></div><div class=\"flex-card\"><h3>B</h3><p>Much longer description wrapping across lines.</p><button>Pick</button></div></div>",
        "css": ".row-cards { display: flex; gap: 12px; }\n.flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.flex-card p { flex: 1; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Nested Flexbox & Sticky Footer Cards and state its primary syntax or role.",
          "modelAnswer": "A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge."
        },
        {
          "marks": 5,
          "question": "Explain why Nested Flexbox & Sticky Footer Cards exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Every SaaS pricing card and dashboard widget relies on nested Flexbox patterns. Example: `.row-cards { display: flex; gap: 12px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Nested Flexbox & Sticky Footer Cards` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Nested Flexbox & Sticky Footer Cards in one sentence?",
          "answer": "A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge."
        },
        {
          "question": "What common bug happens with Nested Flexbox & Sticky Footer Cards and how do you fix it?",
          "answer": "Overlaps longer paragraph text on narrow cards."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge.",
        "Why: Every SaaS pricing card and dashboard widget relies on nested Flexbox patterns.",
        "Watch out: Overlaps longer paragraph text on narrow cards."
      ],
      "keySyntax": [
        ".row-cards { display: flex; gap: 12px; }",
        ".flex-card { flex: 1; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }",
        ".flex-card p { flex: 1; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Nested Flexbox & Sticky Footer Cards.",
          "answer": "A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge."
        },
        {
          "prompt": "Fix this mistake: `.flex-card button { position: absolute; bottom: 12px; }`",
          "answer": "Put `flex: 1` on the card body instead of absolute positioning the button."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Nested Flexbox & Sticky Footer Cards`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: A parent row of equal-height cards paired with inner column flex (`flex: 1` on `.card-body`) pins buttons smoothly to the bottom edge. (Every SaaS pricing card and dashboard widget relies on nested Flexbox patterns.)"
    }
  },
  {
    "id": "m12-l10",
    "moduleId": "m12",
    "order": 10,
    "title": "Flexbox vs Grid Decisions & Challenges",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m12-l09"
    ],
    "bookRef": {
      "chapters": [
        15
      ],
      "pages": "115-122"
    },
    "tags": [
      "css",
      "flexbox"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Flexbox excels in 1D rows/toolbars driven by content size; Grid excels in 2D row-and-column alignment controlled by the container.",
    "definition": "Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks.",
    "whyItExists": "Using `flex-wrap` for uniform product grids causes the final sparse row cards to stretch wider unevenly—CSS Grid solves that cleanly.",
    "syntax": {
      "code": ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
      "language": "css",
      "highlights": [
        "Flexbox vs Grid Decisions & Challenges"
      ]
    },
    "lineByLine": [
      {
        "line": ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
        "explanation": "Executes or declares `.toolbar { display: flex; flex-wrap: wrap; align-ite` as part of `Flexbox vs Grid Decisions & Challenges`."
      }
    ],
    "whenAndWhere": [
      "Use Flexbox vs Grid Decisions & Challenges when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Flexbox vs Grid Decisions & Challenges for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Flexbox vs Grid Decisions & Challenges` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"toolbar\"><span>Filter:</span><button>All</button><button>HTML</button><button style=\"margin-inline-start:auto\">Apply</button></div>",
      "css": ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Flexbox vs Grid Decisions & Challenges` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Flexbox vs Grid Decisions & Challenges",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Flexbox vs Grid Decisions & Challenges",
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
        "wrongCode": "/* Fighting fixed percentage flex-basis hacks to simulate a 12-column page grid */",
        "whyItFails": "Brittle gap math vs native `display: grid` + `fr` units.",
        "correctedCode": "Use Grid for 2D page/card grids and Flexbox inside 1D components."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Flexbox vs Grid Decisions & Challenges -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Flexbox vs Grid Decisions & Challenges inside the starter workspace.",
          "hints": [
            "Recall the core role of Flexbox vs Grid Decisions & Challenges: Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks.",
            "Check the syntax key tokens: Flexbox vs Grid Decisions & Challenges.",
            "Begin with: .toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
            "Full working snippet:\n.toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".toolbar",
            "description": "Rendered output includes a valid target element for Flexbox vs Grid Decisions & Challenges."
          },
          "solutionSnippet": ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Flexbox vs Grid Decisions & Challenges and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"toolbar\"><span>Filter:</span><button>All</button><button>HTML</button><button style=\"margin-inline-start:auto\">Apply</button></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".toolbar",
            "description": "Structure or style constraint verified for Flexbox vs Grid Decisions & Challenges."
          },
          "solutionSnippet": ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Flexbox vs Grid Decisions & Challenges` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Flexbox vs Grid Decisions & Challenges` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".toolbar",
          "description": "Rendered output includes a valid target element for Flexbox vs Grid Decisions & Challenges."
        },
        {
          "kind": "dom-exists",
          "selector": ".toolbar",
          "description": "Structure or style constraint verified for Flexbox vs Grid Decisions & Challenges."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"toolbar\"><span>Filter:</span><button>All</button><button>HTML</button><button style=\"margin-inline-start:auto\">Apply</button></div>",
        "css": ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Flexbox vs Grid Decisions & Challenges and state its primary syntax or role.",
          "modelAnswer": "Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks."
        },
        {
          "marks": 5,
          "question": "Explain why Flexbox vs Grid Decisions & Challenges exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `flex-wrap` for uniform product grids causes the final sparse row cards to stretch wider unevenly—CSS Grid solves that cleanly. Example: `.toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Flexbox vs Grid Decisions & Challenges` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Flexbox vs Grid Decisions & Challenges in one sentence?",
          "answer": "Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks."
        },
        {
          "question": "What common bug happens with Flexbox vs Grid Decisions & Challenges and how do you fix it?",
          "answer": "Brittle gap math vs native `display: grid` + `fr` units."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks.",
        "Why: Using `flex-wrap` for uniform product grids causes the final sparse row cards to stretch wider unevenly—CSS Grid solves that cleanly.",
        "Watch out: Brittle gap math vs native `display: grid` + `fr` units."
      ],
      "keySyntax": [
        ".toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Flexbox vs Grid Decisions & Challenges.",
          "answer": "Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks."
        },
        {
          "prompt": "Fix this mistake: `/* Fighting fixed percentage flex-basis hacks to simulate a 12-column page grid */`",
          "answer": "Use Grid for 2D page/card grids and Flexbox inside 1D components."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Flexbox vs Grid Decisions & Challenges`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need stri",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Choose Flexbox for 1D content distribution (navbars, tag clusters, media objects); choose Grid when items need strict 2D row-and-column alignment across tracks. (Using `flex-wrap` for uniform product grids causes the final sparse row cards to stretch wider unevenly—CSS Grid solves that cleanly.)"
    }
  }
];
