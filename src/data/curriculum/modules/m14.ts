import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m14-l01",
    "moduleId": "m14",
    "order": 1,
    "title": "Mobile-First Design & The `<meta name=\"viewport\">` Tag",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "mobile-first"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Without `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`, phones simulate a tiny 980px zoomed-out desktop screen.",
    "definition": "Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward.",
    "whyItExists": "Small devices download and apply simpler CSS rules with zero override clutter.",
    "syntax": {
      "code": ".stack { display: grid; gap: 10px; }\n@media (width >= 420px) {\n  .stack { grid-template-columns: 1fr 1fr; }\n}",
      "language": "css",
      "highlights": [
        "Mobile-First Design & The `<meta name=\"viewport\">` Tag"
      ]
    },
    "lineByLine": [
      {
        "line": ".stack { display: grid; gap: 10px; }",
        "explanation": "Executes or declares `.stack { display: grid; gap: 10px; }` as part of `Mobile-First Design & The `<meta name=\"viewport\">` Tag`."
      },
      {
        "line": "@media (width >= 420px) {",
        "explanation": "Executes or declares `@media (width >= 420px) {` as part of `Mobile-First Design & The `<meta name=\"viewport\">` Tag`."
      },
      {
        "line": ".stack { grid-template-columns: 1fr 1fr; }",
        "explanation": "Executes or declares `.stack { grid-template-columns: 1fr 1fr; }` as part of `Mobile-First Design & The `<meta name=\"viewport\">` Tag`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Mobile-First Design & The `<meta name=\"viewport\">` Tag`."
      }
    ],
    "whenAndWhere": [
      "Use Mobile-First Design & The `<meta name=\"viewport\">` Tag when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Mobile-First Design & The `<meta name=\"viewport\">` Tag for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Mobile-First Design & The `<meta name=\"viewport\">` Tag` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"stack\"><div style=\"background:#ebf0fe;padding:10px\">Block 1</div><div style=\"background:#f1f5f9;padding:10px\">Block 2</div></div>",
      "css": ".stack { display: grid; gap: 10px; }\n@media (width >= 420px) {\n  .stack { grid-template-columns: 1fr 1fr; }\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Mobile-First Design & The `<meta name=\"viewport\">` Tag` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Mobile-First Design & The `<meta name=\"viewport\">` Tag",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Mobile-First Design & The `<meta name=\"viewport\">` Tag",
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
        "wrongCode": "<meta name=\"viewport\" content=\"width=device-width, maximum-scale=1, user-scalable=no\">",
        "whyItFails": "Blocks low-vision users from zooming—an explicit WCAG failure.",
        "correctedCode": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Mobile-First Design & The `<meta name=\"viewport\">` Tag -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Mobile-First Design & The `<meta name=\"viewport\">` Tag inside the starter workspace.",
          "hints": [
            "Recall the core role of Mobile-First Design & The `<meta name=\"viewport\">` Tag: Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward.",
            "Check the syntax key tokens: Mobile-First Design & The `<meta name=\"viewport\">` Tag.",
            "Begin with: .stack { display: grid; gap: 10px; }",
            "Full working snippet:\n.stack { display: grid; gap: 10px; }\n@media (width >= 420px) {\n  .stack { grid-template-columns: 1fr 1fr; }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".stack",
            "description": "Rendered output includes a valid target element for Mobile-First Design & The `<meta name=\"viewport\">` Tag."
          },
          "solutionSnippet": ".stack { display: grid; gap: 10px; }\n@media (width >= 420px) {\n  .stack { grid-template-columns: 1fr 1fr; }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Mobile-First Design & The `<meta name=\"viewport\">` Tag and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"stack\"><div style=\"background:#ebf0fe;padding:10px\">Block 1</div><div style=\"background:#f1f5f9;padding:10px\">Block 2</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".stack",
            "description": "Structure or style constraint verified for Mobile-First Design & The `<meta name=\"viewport\">` Tag."
          },
          "solutionSnippet": ".stack { display: grid; gap: 10px; }\n@media (width >= 420px) {\n  .stack { grid-template-columns: 1fr 1fr; }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Mobile-First Design & The `<meta name=\"viewport\">` Tag` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Mobile-First Design & The `<meta name=\"viewport\">` Tag` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".stack",
          "description": "Rendered output includes a valid target element for Mobile-First Design & The `<meta name=\"viewport\">` Tag."
        },
        {
          "kind": "dom-exists",
          "selector": ".stack",
          "description": "Structure or style constraint verified for Mobile-First Design & The `<meta name=\"viewport\">` Tag."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"stack\"><div style=\"background:#ebf0fe;padding:10px\">Block 1</div><div style=\"background:#f1f5f9;padding:10px\">Block 2</div></div>",
        "css": ".stack { display: grid; gap: 10px; }\n@media (width >= 420px) {\n  .stack { grid-template-columns: 1fr 1fr; }\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Mobile-First Design & The `<meta name=\"viewport\">` Tag and state its primary syntax or role.",
          "modelAnswer": "Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward."
        },
        {
          "marks": 5,
          "question": "Explain why Mobile-First Design & The `<meta name=\"viewport\">` Tag exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Small devices download and apply simpler CSS rules with zero override clutter. Example: `.stack { display: grid; gap: 10px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Mobile-First Design & The `<meta name=\"viewport\">` Tag` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Mobile-First Design & The `<meta name=\"viewport\">` Tag in one sentence?",
          "answer": "Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward."
        },
        {
          "question": "What common bug happens with Mobile-First Design & The `<meta name=\"viewport\">` Tag and how do you fix it?",
          "answer": "Blocks low-vision users from zooming—an explicit WCAG failure."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward.",
        "Why: Small devices download and apply simpler CSS rules with zero override clutter.",
        "Watch out: Blocks low-vision users from zooming—an explicit WCAG failure."
      ],
      "keySyntax": [
        ".stack { display: grid; gap: 10px; }",
        "@media (width >= 420px) {",
        ".stack { grid-template-columns: 1fr 1fr; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Mobile-First Design & The `<meta name=\"viewport\">` Tag.",
          "answer": "Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward."
        },
        {
          "prompt": "Fix this mistake: `<meta name=\"viewport\" content=\"width=device-width, maximum-scale=1, user-scalable=no\">`",
          "answer": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Mobile-First Design & The `<meta name=\"viewport\">` Tag`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-w",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Mobile-first writes single-column base CSS cleanly for narrow phones and layers wider multi-column rules via `min-width` (`width >= 768px`) upward. (Small devices download and apply simpler CSS rules with zero override clutter.)"
    },
    "labId": "lab-responsive-viewport"
  },
  {
    "id": "m14-l02",
    "moduleId": "m14",
    "order": 2,
    "title": "Breakpoints, Content-Driven Media Queries & Range Syntax",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l01"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "breakpoints,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Choose breakpoints where your actual content breaks—not arbitrary phone brand dimensions—using modern readable range syntax.",
    "definition": "Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping.",
    "whyItExists": "Readable inequality comparisons prevent off-by-1px overlap bugs between `max-width` and `min-width`.",
    "syntax": {
      "code": ".adaptive-bar { padding: 10px; background: #f1f5f9; }\n@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }",
      "language": "css",
      "highlights": [
        "Breakpoints, Content-Driven Media Queries & Range Syntax"
      ]
    },
    "lineByLine": [
      {
        "line": ".adaptive-bar { padding: 10px; background: #f1f5f9; }",
        "explanation": "Executes or declares `.adaptive-bar { padding: 10px; background: #f1f5f9; ` as part of `Breakpoints, Content-Driven Media Queries & Range Syntax`."
      },
      {
        "line": "@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }",
        "explanation": "Executes or declares `@media (width >= 360px) { .adaptive-bar { border-lef` as part of `Breakpoints, Content-Driven Media Queries & Range Syntax`."
      }
    ],
    "whenAndWhere": [
      "Use Breakpoints, Content-Driven Media Queries & Range Syntax when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Breakpoints, Content-Driven Media Queries & Range Syntax for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Breakpoints, Content-Driven Media Queries & Range Syntax` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"adaptive-bar\">Resize preview pane to test media query transition!</div>",
      "css": ".adaptive-bar { padding: 10px; background: #f1f5f9; }\n@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }",
      "js": "",
      "description": "Modify the code tabs to observe how `Breakpoints, Content-Driven Media Queries & Range Syntax` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Breakpoints, Content-Driven Media Queries & Range Syntax",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Breakpoints, Content-Driven Media Queries & Range Syntax",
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
        "wrongCode": "@media (max-width: 768px) { ... } @media (min-width: 768px) { ... }",
        "whyItFails": "Both queries match simultaneously at exactly `768px` width.",
        "correctedCode": "Use mutually exclusive ranges: `(width < 768px)` and `(width >= 768px)`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Breakpoints, Content-Driven Media Queries & Range Syntax -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Breakpoints, Content-Driven Media Queries & Range Syntax inside the starter workspace.",
          "hints": [
            "Recall the core role of Breakpoints, Content-Driven Media Queries & Range Syntax: Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping.",
            "Check the syntax key tokens: Breakpoints, Content-Driven Media Queries & Range Syntax.",
            "Begin with: .adaptive-bar { padding: 10px; background: #f1f5f9; }",
            "Full working snippet:\n.adaptive-bar { padding: 10px; background: #f1f5f9; }\n@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".adaptive-bar",
            "description": "Rendered output includes a valid target element for Breakpoints, Content-Driven Media Queries & Range Syntax."
          },
          "solutionSnippet": ".adaptive-bar { padding: 10px; background: #f1f5f9; }\n@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Breakpoints, Content-Driven Media Queries & Range Syntax and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"adaptive-bar\">Resize preview pane to test media query transition!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".adaptive-bar",
            "description": "Structure or style constraint verified for Breakpoints, Content-Driven Media Queries & Range Syntax."
          },
          "solutionSnippet": ".adaptive-bar { padding: 10px; background: #f1f5f9; }\n@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Breakpoints, Content-Driven Media Queries & Range Syntax` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Breakpoints, Content-Driven Media Queries & Range Syntax` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".adaptive-bar",
          "description": "Rendered output includes a valid target element for Breakpoints, Content-Driven Media Queries & Range Syntax."
        },
        {
          "kind": "dom-exists",
          "selector": ".adaptive-bar",
          "description": "Structure or style constraint verified for Breakpoints, Content-Driven Media Queries & Range Syntax."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"adaptive-bar\">Resize preview pane to test media query transition!</div>",
        "css": ".adaptive-bar { padding: 10px; background: #f1f5f9; }\n@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Breakpoints, Content-Driven Media Queries & Range Syntax and state its primary syntax or role.",
          "modelAnswer": "Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping."
        },
        {
          "marks": 5,
          "question": "Explain why Breakpoints, Content-Driven Media Queries & Range Syntax exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Readable inequality comparisons prevent off-by-1px overlap bugs between `max-width` and `min-width`. Example: `.adaptive-bar { padding: 10px; background: #f1f5f9; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Breakpoints, Content-Driven Media Queries & Range Syntax` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Breakpoints, Content-Driven Media Queries & Range Syntax in one sentence?",
          "answer": "Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping."
        },
        {
          "question": "What common bug happens with Breakpoints, Content-Driven Media Queries & Range Syntax and how do you fix it?",
          "answer": "Both queries match simultaneously at exactly `768px` width."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping.",
        "Why: Readable inequality comparisons prevent off-by-1px overlap bugs between `max-width` and `min-width`.",
        "Watch out: Both queries match simultaneously at exactly `768px` width."
      ],
      "keySyntax": [
        ".adaptive-bar { padding: 10px; background: #f1f5f9; }",
        "@media (width >= 360px) { .adaptive-bar { border-left: 4px solid #2451e6; } }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Breakpoints, Content-Driven Media Queries & Range Syntax.",
          "answer": "Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping."
        },
        {
          "prompt": "Fix this mistake: `@media (max-width: 768px) { ... } @media (min-width: 768px) { ... }`",
          "answer": "Use mutually exclusive ranges: `(width < 768px)` and `(width >= 768px)`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Breakpoints, Content-Driven Media Queries & Range Syntax`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`)",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Media Queries Level 4 permits intuitive comparisons (`@media (width >= 768px)`, `@media (600px <= width <= 900px)`) using `em` or `px` thresholds determined by content wrapping. (Readable inequality comparisons prevent off-by-1px overlap bugs between `max-width` and `min-width`.)"
    },
    "labId": "lab-responsive-viewport"
  },
  {
    "id": "m14-l03",
    "moduleId": "m14",
    "order": 3,
    "title": "Container Queries (`container-type: inline-size` & `@container`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l02"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "container"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Media queries ask how wide the whole screen is; Container Queries ask how wide the component's OWN slot is!",
    "definition": "Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars.",
    "whyItExists": "True reusable component portability without knowing page layout beforehand.",
    "syntax": {
      "code": ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }\n.c-inner { display: grid; gap: 8px; }\n@container (width >= 320px) {\n  .c-inner { grid-template-columns: 100px 1fr; align-items: center; }\n}",
      "language": "css",
      "highlights": [
        "Container Queries (`container-type: inline-size` & `@container`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }",
        "explanation": "Executes or declares `.card-host { container-type: inline-size; border: 1p` as part of `Container Queries (`container-type: inline-size` & `@container`)`."
      },
      {
        "line": ".c-inner { display: grid; gap: 8px; }",
        "explanation": "Executes or declares `.c-inner { display: grid; gap: 8px; }` as part of `Container Queries (`container-type: inline-size` & `@container`)`."
      },
      {
        "line": "@container (width >= 320px) {",
        "explanation": "Executes or declares `@container (width >= 320px) {` as part of `Container Queries (`container-type: inline-size` & `@container`)`."
      },
      {
        "line": ".c-inner { grid-template-columns: 100px 1fr; align-items: center; }",
        "explanation": "Executes or declares `.c-inner { grid-template-columns: 100px 1fr; align-i` as part of `Container Queries (`container-type: inline-size` & `@container`)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Container Queries (`container-type: inline-size` & `@container`)`."
      }
    ],
    "whenAndWhere": [
      "Use Container Queries (`container-type: inline-size` & `@container`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Container Queries (`container-type: inline-size` & `@container`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Container Queries (`container-type: inline-size` & `@container`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card-host\"><div class=\"c-inner\"><div style=\"background:#2451e6;color:#fff;padding:12px\">Media</div><div>Switches layout based on container width!</div></div></div>",
      "css": ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }\n.c-inner { display: grid; gap: 8px; }\n@container (width >= 320px) {\n  .c-inner { grid-template-columns: 100px 1fr; align-items: center; }\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Container Queries (`container-type: inline-size` & `@container`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Container Queries (`container-type: inline-size` & `@container`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Container Queries (`container-type: inline-size` & `@container`)",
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
        "wrongCode": ".card-host .c-inner { width: 50cqi; } /* without setting container-type on host */",
        "whyItFails": "`@container` and `cqi` fail unless an ancestor explicitly declares `container-type`.",
        "correctedCode": "Add `container-type: inline-size` (or `container: card / inline-size`) on the wrapper."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Container Queries (`container-type: inline-size` & `@container`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Container Queries (`container-type: inline-size` & `@container`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Container Queries (`container-type: inline-size` & `@container`): Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars.",
            "Check the syntax key tokens: Container Queries (`container-type: inline-size` & `@container`).",
            "Begin with: .card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }",
            "Full working snippet:\n.card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }\n.c-inner { display: grid; gap: 8px; }\n@container (width >= 320px) {\n  .c-inner { grid-template-columns: 100px 1fr; align-items: center; }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card-host",
            "description": "Rendered output includes a valid target element for Container Queries (`container-type: inline-size` & `@container`)."
          },
          "solutionSnippet": ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }\n.c-inner { display: grid; gap: 8px; }\n@container (width >= 320px) {\n  .c-inner { grid-template-columns: 100px 1fr; align-items: center; }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Container Queries (`container-type: inline-size` & `@container`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card-host\"><div class=\"c-inner\"><div style=\"background:#2451e6;color:#fff;padding:12px\">Media</div><div>Switches layout based on container width!</div></div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card-host",
            "description": "Structure or style constraint verified for Container Queries (`container-type: inline-size` & `@container`)."
          },
          "solutionSnippet": ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }\n.c-inner { display: grid; gap: 8px; }\n@container (width >= 320px) {\n  .c-inner { grid-template-columns: 100px 1fr; align-items: center; }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Container Queries (`container-type: inline-size` & `@container`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Container Queries (`container-type: inline-size` & `@container`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".card-host",
          "description": "Rendered output includes a valid target element for Container Queries (`container-type: inline-size` & `@container`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".card-host",
          "description": "Structure or style constraint verified for Container Queries (`container-type: inline-size` & `@container`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card-host\"><div class=\"c-inner\"><div style=\"background:#2451e6;color:#fff;padding:12px\">Media</div><div>Switches layout based on container width!</div></div></div>",
        "css": ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }\n.c-inner { display: grid; gap: 8px; }\n@container (width >= 320px) {\n  .c-inner { grid-template-columns: 100px 1fr; align-items: center; }\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Container Queries (`container-type: inline-size` & `@container`) and state its primary syntax or role.",
          "modelAnswer": "Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars."
        },
        {
          "marks": 5,
          "question": "Explain why Container Queries (`container-type: inline-size` & `@container`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "True reusable component portability without knowing page layout beforehand. Example: `.card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Container Queries (`container-type: inline-size` & `@container`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Container Queries (`container-type: inline-size` & `@container`) in one sentence?",
          "answer": "Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars."
        },
        {
          "question": "What common bug happens with Container Queries (`container-type: inline-size` & `@container`) and how do you fix it?",
          "answer": "`@container` and `cqi` fail unless an ancestor explicitly declares `container-type`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars.",
        "Why: True reusable component portability without knowing page layout beforehand.",
        "Watch out: `@container` and `cqi` fail unless an ancestor explicitly declares `container-type`."
      ],
      "keySyntax": [
        ".card-host { container-type: inline-size; border: 1px dashed #2451e6; padding: 8px; }",
        ".c-inner { display: grid; gap: 8px; }",
        "@container (width >= 320px) {"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Container Queries (`container-type: inline-size` & `@container`).",
          "answer": "Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars."
        },
        {
          "prompt": "Fix this mistake: `.card-host .c-inner { width: 50cqi; } /* without setting container-type on host */`",
          "answer": "Add `container-type: inline-size` (or `container: card / inline-size`) on the wrapper."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Container Queries (`container-type: inline-size` & `@container`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked m"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Declaring `container-type: inline-size` on a wrapper lets `@container (width >= 300px)` morph a card from stacked mobile to side-by-side anywhere it's placed—even inside narrow sidebars. (True reusable component portability without knowing page layout beforehand.)"
    },
    "labId": "lab-container-query"
  },
  {
    "id": "m14-l04",
    "moduleId": "m14",
    "order": 4,
    "title": "Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l03"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "intrinsic"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combining `min()`, `clamp()`, `auto-fit`, and `flex-wrap` eliminates half the breakpoints once required for responsive design.",
    "definition": "Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`).",
    "whyItExists": "Smooth continuous scaling across iPads, laptops, foldables, and phones.",
    "syntax": {
      "code": ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }",
      "language": "css",
      "highlights": [
        "Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing"
      ]
    },
    "lineByLine": [
      {
        "line": ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }",
        "explanation": "Executes or declares `.page-wrap { width: min(100% - 1rem, 680px); margin-` as part of `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing`."
      }
    ],
    "whenAndWhere": [
      "Use Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"page-wrap\">Fluid container centered with min(100% - 1rem, 680px)</div>",
      "css": ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing",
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
        "wrongCode": ".container { width: 1200px; margin: 0 auto; }",
        "whyItFails": "Forces 880px of horizontal scroll on phones.",
        "correctedCode": ".container { width: min(100% - 2rem, 1200px); margin-inline: auto; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing inside the starter workspace.",
          "hints": [
            "Recall the core role of Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing: Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`).",
            "Check the syntax key tokens: Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing.",
            "Begin with: .page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }",
            "Full working snippet:\n.page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".page-wrap",
            "description": "Rendered output includes a valid target element for Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing."
          },
          "solutionSnippet": ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"page-wrap\">Fluid container centered with min(100% - 1rem, 680px)</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".page-wrap",
            "description": "Structure or style constraint verified for Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing."
          },
          "solutionSnippet": ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".page-wrap",
          "description": "Rendered output includes a valid target element for Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing."
        },
        {
          "kind": "dom-exists",
          "selector": ".page-wrap",
          "description": "Structure or style constraint verified for Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"page-wrap\">Fluid container centered with min(100% - 1rem, 680px)</div>",
        "css": ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing and state its primary syntax or role.",
          "modelAnswer": "Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`)."
        },
        {
          "marks": 5,
          "question": "Explain why Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Smooth continuous scaling across iPads, laptops, foldables, and phones. Example: `.page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing in one sentence?",
          "answer": "Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`)."
        },
        {
          "question": "What common bug happens with Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing and how do you fix it?",
          "answer": "Forces 880px of horizontal scroll on phones."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`).",
        "Why: Smooth continuous scaling across iPads, laptops, foldables, and phones.",
        "Watch out: Forces 880px of horizontal scroll on phones."
      ],
      "keySyntax": [
        ".page-wrap { width: min(100% - 1rem, 680px); margin-inline: auto; padding: clamp(0.75rem, 3vw, 2rem); background: #ebf0fe; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing.",
          "answer": "Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`)."
        },
        {
          "prompt": "Fix this mistake: `.container { width: 1200px; margin: 0 auto; }`",
          "answer": ".container { width: min(100% - 2rem, 1200px); margin-inline: auto; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing`?",
      "options": [
        "Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25r",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Intrinsic design replaces rigid breakpoints with elastic primitives (`width: min(100% - 2rem, 70rem)`, `clamp(1.25rem, 3vw, 2.5rem)`, flexible sidebar `flex: 999 1 20rem`). (Smooth continuous scaling across iPads, laptops, foldables, and phones.)"
    }
  },
  {
    "id": "m14-l05",
    "moduleId": "m14",
    "order": 5,
    "title": "Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l04"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "adaptive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Adapt dark/light contrast, animation safety, and pointer hover cleanly to OS accessibility and input preferences.",
    "definition": "Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`).",
    "whyItExists": "Showing hover-only tooltips locks out 100% of phone/tablet touch users (`hover: none`).",
    "syntax": {
      "code": "@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}\n@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }",
      "language": "css",
      "highlights": [
        "Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)"
      ]
    },
    "lineByLine": [
      {
        "line": "@media (prefers-reduced-motion: reduce) {",
        "explanation": "Executes or declares `@media (prefers-reduced-motion: reduce) {` as part of `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)`."
      },
      {
        "line": "* { animation: none !important; transition: none !important; }",
        "explanation": "Executes or declares `* { animation: none !important; transition: none !im` as part of `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)`."
      },
      {
        "line": "@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }",
        "explanation": "Executes or declares `@media (pointer: coarse) { button { min-height: 44px` as part of `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)`."
      }
    ],
    "whenAndWhere": [
      "Use Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button style=\"padding:8px 16px\">Accessible Touch & Motion Button</button>",
      "css": "@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}\n@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }",
      "js": "",
      "description": "Modify the code tabs to observe how `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)",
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
        "wrongCode": ".tip { display: none; } .card:hover .tip { display: block; }",
        "whyItFails": "Touchscreens and keyboard Tab users cannot trigger `:hover` reliably.",
        "correctedCode": "Make essential text visible or toggle via button click (`popover`/`<details>`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`): Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`).",
            "Check the syntax key tokens: Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`).",
            "Begin with: @media (prefers-reduced-motion: reduce) {",
            "Full working snippet:\n@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}\n@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button",
            "description": "Rendered output includes a valid target element for Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)."
          },
          "solutionSnippet": "@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}\n@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button style=\"padding:8px 16px\">Accessible Touch & Motion Button</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button",
            "description": "Structure or style constraint verified for Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)."
          },
          "solutionSnippet": "@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}\n@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button",
          "description": "Rendered output includes a valid target element for Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)."
        },
        {
          "kind": "dom-exists",
          "selector": "button",
          "description": "Structure or style constraint verified for Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)."
        }
      ],
      "sampleSolution": {
        "html": "<button style=\"padding:8px 16px\">Accessible Touch & Motion Button</button>",
        "css": "@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; transition: none !important; }\n}\n@media (pointer: coarse) { button { min-height: 44px; min-width: 44px; } }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) and state its primary syntax or role.",
          "modelAnswer": "Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`)."
        },
        {
          "marks": 5,
          "question": "Explain why Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Showing hover-only tooltips locks out 100% of phone/tablet touch users (`hover: none`). Example: `@media (prefers-reduced-motion: reduce) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) in one sentence?",
          "answer": "Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`)."
        },
        {
          "question": "What common bug happens with Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`) and how do you fix it?",
          "answer": "Touchscreens and keyboard Tab users cannot trigger `:hover` reliably."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`).",
        "Why: Showing hover-only tooltips locks out 100% of phone/tablet touch users (`hover: none`).",
        "Watch out: Touchscreens and keyboard Tab users cannot trigger `:hover` reliably."
      ],
      "keySyntax": [
        "@media (prefers-reduced-motion: reduce) {",
        "* { animation: none !important; transition: none !important; }",
        "}"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`).",
          "answer": "Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`)."
        },
        {
          "prompt": "Fix this mistake: `.tip { display: none; } .card:hover .tip { display: block; }`",
          "answer": "Make essential text visible or toggle via button click (`popover`/`<details>`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: redu",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Preference queries detect dark mode (`prefers-color-scheme`), vestibular sensitivity (`prefers-reduced-motion: reduce`), touch vs mouse (`pointer: coarse`, `hover: hover`), and Windows high contrast (`forced-colors`). (Showing hover-only tooltips locks out 100% of phone/tablet touch users (`hover: none`).)"
    }
  },
  {
    "id": "m14-l06",
    "moduleId": "m14",
    "order": 6,
    "title": "Responsive Navigation & Touch Target Sizing",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l05"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "responsive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "WCAG 2.2 AA requires comfortable tap spacing while mobile nav bars collapse without horizontal overflow.",
    "definition": "Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`).",
    "whyItExists": "Crowded 16px footer links cause repeated mis-taps on phones.",
    "syntax": {
      "code": ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }\n.mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }",
      "language": "css",
      "highlights": [
        "Responsive Navigation & Touch Target Sizing"
      ]
    },
    "lineByLine": [
      {
        "line": ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }",
        "explanation": "Executes or declares `.mobile-nav { display: flex; flex-wrap: wrap; gap: 8` as part of `Responsive Navigation & Touch Target Sizing`."
      },
      {
        "line": ".mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }",
        "explanation": "Executes or declares `.mobile-nav a { min-height: 44px; display: inline-fl` as part of `Responsive Navigation & Touch Target Sizing`."
      }
    ],
    "whenAndWhere": [
      "Use Responsive Navigation & Touch Target Sizing when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Responsive Navigation & Touch Target Sizing for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Responsive Navigation & Touch Target Sizing` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<nav class=\"mobile-nav\"><a href=\"#\">Home</a><a href=\"#\">Roadmap</a><a href=\"#\">Labs</a></nav>",
      "css": ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }\n.mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Responsive Navigation & Touch Target Sizing` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Responsive Navigation & Touch Target Sizing",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Responsive Navigation & Touch Target Sizing",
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
        "wrongCode": "a { font-size: 11px; padding: 0; margin: 2px; }",
        "whyItFails": "Tiny tap target fails WCAG 2.2 AA Target Size.",
        "correctedCode": "Pad interactive targets cleanly (`min-height: 44px`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Responsive Navigation & Touch Target Sizing -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Responsive Navigation & Touch Target Sizing inside the starter workspace.",
          "hints": [
            "Recall the core role of Responsive Navigation & Touch Target Sizing: Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`).",
            "Check the syntax key tokens: Responsive Navigation & Touch Target Sizing.",
            "Begin with: .mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }",
            "Full working snippet:\n.mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }\n.mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".mobile-nav a",
            "description": "Rendered output includes a valid target element for Responsive Navigation & Touch Target Sizing."
          },
          "solutionSnippet": ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }\n.mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Responsive Navigation & Touch Target Sizing and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<nav class=\"mobile-nav\"><a href=\"#\">Home</a><a href=\"#\">Roadmap</a><a href=\"#\">Labs</a></nav>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".mobile-nav a",
            "description": "Structure or style constraint verified for Responsive Navigation & Touch Target Sizing."
          },
          "solutionSnippet": ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }\n.mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Responsive Navigation & Touch Target Sizing` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Responsive Navigation & Touch Target Sizing` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".mobile-nav a",
          "description": "Rendered output includes a valid target element for Responsive Navigation & Touch Target Sizing."
        },
        {
          "kind": "dom-exists",
          "selector": ".mobile-nav a",
          "description": "Structure or style constraint verified for Responsive Navigation & Touch Target Sizing."
        }
      ],
      "sampleSolution": {
        "html": "<nav class=\"mobile-nav\"><a href=\"#\">Home</a><a href=\"#\">Roadmap</a><a href=\"#\">Labs</a></nav>",
        "css": ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }\n.mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Responsive Navigation & Touch Target Sizing and state its primary syntax or role.",
          "modelAnswer": "Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`)."
        },
        {
          "marks": 5,
          "question": "Explain why Responsive Navigation & Touch Target Sizing exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Crowded 16px footer links cause repeated mis-taps on phones. Example: `.mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Responsive Navigation & Touch Target Sizing` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Responsive Navigation & Touch Target Sizing in one sentence?",
          "answer": "Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`)."
        },
        {
          "question": "What common bug happens with Responsive Navigation & Touch Target Sizing and how do you fix it?",
          "answer": "Tiny tap target fails WCAG 2.2 AA Target Size."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`).",
        "Why: Crowded 16px footer links cause repeated mis-taps on phones.",
        "Watch out: Tiny tap target fails WCAG 2.2 AA Target Size."
      ],
      "keySyntax": [
        ".mobile-nav { display: flex; flex-wrap: wrap; gap: 8px; }",
        ".mobile-nav a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 12px; background: #ebf0fe; border-radius: 6px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Responsive Navigation & Touch Target Sizing.",
          "answer": "Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`)."
        },
        {
          "prompt": "Fix this mistake: `a { font-size: 11px; padding: 0; margin: 2px; }`",
          "answer": "Pad interactive targets cleanly (`min-height: 44px`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Responsive Navigation & Touch Target Sizing`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and saf",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Enforce >= `24×24px` (ideally `44–48px`) tap areas via padding, collapsible nav menus with `aria-expanded`, and safe-area padding (`env(safe-area-inset-*)`). (Crowded 16px footer links cause repeated mis-taps on phones.)"
    }
  },
  {
    "id": "m14-l07",
    "moduleId": "m14",
    "order": 7,
    "title": "Dark Mode Implementation (`color-scheme`, `[data-theme]`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l06"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "dark"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Declare `color-scheme: light dark` so native scrollbars and form widgets match your custom property dark theme.",
    "definition": "Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually.",
    "whyItExists": "Persisting manual override cleanly in `localStorage` prevents theme flicker on reload.",
    "syntax": {
      "code": ":root { --surface: #faf9f6; --ink: #141413; }\n.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }\n.box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }",
      "language": "css",
      "highlights": [
        "Dark Mode Implementation (`color-scheme`, `[data-theme]`)"
      ]
    },
    "lineByLine": [
      {
        "line": ":root { --surface: #faf9f6; --ink: #141413; }",
        "explanation": "Executes or declares `:root { --surface: #faf9f6; --ink: #141413; }` as part of `Dark Mode Implementation (`color-scheme`, `[data-theme]`)`."
      },
      {
        "line": ".preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }",
        "explanation": "Executes or declares `.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; ` as part of `Dark Mode Implementation (`color-scheme`, `[data-theme]`)`."
      },
      {
        "line": ".box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }",
        "explanation": "Executes or declares `.box { background: var(--surface); color: var(--ink)` as part of `Dark Mode Implementation (`color-scheme`, `[data-theme]`)`."
      }
    ],
    "whenAndWhere": [
      "Use Dark Mode Implementation (`color-scheme`, `[data-theme]`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Dark Mode Implementation (`color-scheme`, `[data-theme]`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Dark Mode Implementation (`color-scheme`, `[data-theme]`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"box preview-dark\">Deep Graphite Token Override</div>",
      "css": ":root { --surface: #faf9f6; --ink: #141413; }\n.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }\n.box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Dark Mode Implementation (`color-scheme`, `[data-theme]`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Dark Mode Implementation (`color-scheme`, `[data-theme]`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Dark Mode Implementation (`color-scheme`, `[data-theme]`)",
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
        "wrongCode": ":root[data-theme=\"dark\"] { background: #000000; color: #ffffff; }",
        "whyItFails": "Pure `#ffffff` on `#000000` causes harsh halation glare; use soft off-black/off-white.",
        "correctedCode": "Use `#0E0F12` dark surface with `#F3F4F6` ink."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Dark Mode Implementation (`color-scheme`, `[data-theme]`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Dark Mode Implementation (`color-scheme`, `[data-theme]`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Dark Mode Implementation (`color-scheme`, `[data-theme]`): Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually.",
            "Check the syntax key tokens: Dark Mode Implementation (`color-scheme`, `[data-theme]`).",
            "Begin with: :root { --surface: #faf9f6; --ink: #141413; }",
            "Full working snippet:\n:root { --surface: #faf9f6; --ink: #141413; }\n.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }\n.box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".preview-dark",
            "description": "Rendered output includes a valid target element for Dark Mode Implementation (`color-scheme`, `[data-theme]`)."
          },
          "solutionSnippet": ":root { --surface: #faf9f6; --ink: #141413; }\n.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }\n.box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Dark Mode Implementation (`color-scheme`, `[data-theme]`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"box preview-dark\">Deep Graphite Token Override</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".preview-dark",
            "description": "Structure or style constraint verified for Dark Mode Implementation (`color-scheme`, `[data-theme]`)."
          },
          "solutionSnippet": ":root { --surface: #faf9f6; --ink: #141413; }\n.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }\n.box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Dark Mode Implementation (`color-scheme`, `[data-theme]`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Dark Mode Implementation (`color-scheme`, `[data-theme]`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".preview-dark",
          "description": "Rendered output includes a valid target element for Dark Mode Implementation (`color-scheme`, `[data-theme]`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".preview-dark",
          "description": "Structure or style constraint verified for Dark Mode Implementation (`color-scheme`, `[data-theme]`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"box preview-dark\">Deep Graphite Token Override</div>",
        "css": ":root { --surface: #faf9f6; --ink: #141413; }\n.preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }\n.box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Dark Mode Implementation (`color-scheme`, `[data-theme]`) and state its primary syntax or role.",
          "modelAnswer": "Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually."
        },
        {
          "marks": 5,
          "question": "Explain why Dark Mode Implementation (`color-scheme`, `[data-theme]`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Persisting manual override cleanly in `localStorage` prevents theme flicker on reload. Example: `:root { --surface: #faf9f6; --ink: #141413; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Dark Mode Implementation (`color-scheme`, `[data-theme]`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Dark Mode Implementation (`color-scheme`, `[data-theme]`) in one sentence?",
          "answer": "Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually."
        },
        {
          "question": "What common bug happens with Dark Mode Implementation (`color-scheme`, `[data-theme]`) and how do you fix it?",
          "answer": "Pure `#ffffff` on `#000000` causes harsh halation glare; use soft off-black/off-white."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually.",
        "Why: Persisting manual override cleanly in `localStorage` prevents theme flicker on reload.",
        "Watch out: Pure `#ffffff` on `#000000` causes harsh halation glare; use soft off-black/off-white."
      ],
      "keySyntax": [
        ":root { --surface: #faf9f6; --ink: #141413; }",
        ".preview-dark { --surface: #0e0f12; --ink: #f3f4f6; }",
        ".box { background: var(--surface); color: var(--ink); padding: 12px; border: 1px solid #475569; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Dark Mode Implementation (`color-scheme`, `[data-theme]`).",
          "answer": "Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually."
        },
        {
          "prompt": "Fix this mistake: `:root[data-theme=\"dark\"] { background: #000000; color: #ffffff; }`",
          "answer": "Use `#0E0F12` dark surface with `#F3F4F6` ink."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Dark Mode Implementation (`color-scheme`, `[data-theme]`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless u"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Define surface/ink tokens on `:root` for light mode, override under `@media (prefers-color-scheme: dark)` (unless user picks `[data-theme=\"light\"]`), and toggle `[data-theme=\"dark\"]` manually. (Persisting manual override cleanly in `localStorage` prevents theme flicker on reload.)"
    }
  },
  {
    "id": "m14-l08",
    "moduleId": "m14",
    "order": 8,
    "title": "Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l07"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "print"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Printing a webpage shouldn't waste ink on sticky navbars or slice code blocks in half across page breaks.",
    "definition": "`@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks.",
    "whyItExists": "Exam resume projects (Chapter 21.5) require crisp printable formatting.",
    "syntax": {
      "code": "@media print {\n  nav, .no-print { display: none; }\n  pre, figure { break-inside: avoid; }\n  body { background: #fff; color: #000; }\n}",
      "language": "css",
      "highlights": [
        "Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)"
      ]
    },
    "lineByLine": [
      {
        "line": "@media print {",
        "explanation": "Executes or declares `@media print {` as part of `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)`."
      },
      {
        "line": "nav, .no-print { display: none; }",
        "explanation": "Executes or declares `nav, .no-print { display: none; }` as part of `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)`."
      },
      {
        "line": "pre, figure { break-inside: avoid; }",
        "explanation": "Executes or declares `pre, figure { break-inside: avoid; }` as part of `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)`."
      },
      {
        "line": "body { background: #fff; color: #000; }",
        "explanation": "Executes or declares `body { background: #fff; color: #000; }` as part of `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)`."
      }
    ],
    "whenAndWhere": [
      "Use Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"no-print\">Hidden when printed via Ctrl+P</div><p>Printable syllabus block.</p>",
      "css": "@media print {\n  nav, .no-print { display: none; }\n  pre, figure { break-inside: avoid; }\n  body { background: #fff; color: #000; }\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)",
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
        "wrongCode": "* { -webkit-print-color-adjust: exact; background: #0f172a; }",
        "whyItFails": "Printing full dark backgrounds drains ink and harms readability.",
        "correctedCode": "Override print media colors explicitly to clean black text on white."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) inside the starter workspace.",
          "hints": [
            "Recall the core role of Print Stylesheets (`@media print` & Fragmentation · Ch 36.2): `@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks.",
            "Check the syntax key tokens: Print Stylesheets (`@media print` & Fragmentation · Ch 36.2).",
            "Begin with: @media print {",
            "Full working snippet:\n@media print {\n  nav, .no-print { display: none; }\n  pre, figure { break-inside: avoid; }\n  body { background: #fff; color: #000; }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)."
          },
          "solutionSnippet": "@media print {\n  nav, .no-print { display: none; }\n  pre, figure { break-inside: avoid; }\n  body { background: #fff; color: #000; }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"no-print\">Hidden when printed via Ctrl+P</div><p>Printable syllabus block.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)."
          },
          "solutionSnippet": "@media print {\n  nav, .no-print { display: none; }\n  pre, figure { break-inside: avoid; }\n  body { background: #fff; color: #000; }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"no-print\">Hidden when printed via Ctrl+P</div><p>Printable syllabus block.</p>",
        "css": "@media print {\n  nav, .no-print { display: none; }\n  pre, figure { break-inside: avoid; }\n  body { background: #fff; color: #000; }\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) and state its primary syntax or role.",
          "modelAnswer": "`@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks."
        },
        {
          "marks": 5,
          "question": "Explain why Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Exam resume projects (Chapter 21.5) require crisp printable formatting. Example: `@media print {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) in one sentence?",
          "answer": "`@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks."
        },
        {
          "question": "What common bug happens with Print Stylesheets (`@media print` & Fragmentation · Ch 36.2) and how do you fix it?",
          "answer": "Printing full dark backgrounds drains ink and harms readability."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks.",
        "Why: Exam resume projects (Chapter 21.5) require crisp printable formatting.",
        "Watch out: Printing full dark backgrounds drains ink and harms readability."
      ],
      "keySyntax": [
        "@media print {",
        "nav, .no-print { display: none; }",
        "pre, figure { break-inside: avoid; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Print Stylesheets (`@media print` & Fragmentation · Ch 36.2).",
          "answer": "`@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks."
        },
        {
          "prompt": "Fix this mistake: `* { -webkit-print-color-adjust: exact; background: #0f172a; }`",
          "answer": "Override print media colors explicitly to clean black text on white."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)`?",
      "options": [
        "`@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` marg",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `@media print` strips navigation/controls (`display: none`), resets high-contrast black-on-white, sets `@page` margins, and uses `break-inside: avoid` on figures and code blocks. (Exam resume projects (Chapter 21.5) require crisp printable formatting.)"
    }
  },
  {
    "id": "m14-l09",
    "moduleId": "m14",
    "order": 9,
    "title": "Scroll Snap, Overscroll Behavior & Responsive Media",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l08"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "scroll"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Horizontal carousels and nested drawers stay crisp on touch devices with `scroll-snap-type` and `overscroll-behavior`.",
    "definition": "`scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page.",
    "whyItExists": "Use `proximity` rather than rigid `mandatory` when items can be taller than the viewport.",
    "syntax": {
      "code": ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }\n.strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }",
      "language": "css",
      "highlights": [
        "Scroll Snap, Overscroll Behavior & Responsive Media"
      ]
    },
    "lineByLine": [
      {
        "line": ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }",
        "explanation": "Executes or declares `.strip { display: flex; gap: 10px; overflow-x: auto;` as part of `Scroll Snap, Overscroll Behavior & Responsive Media`."
      },
      {
        "line": ".strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }",
        "explanation": "Executes or declares `.strip > div { flex: 0 0 75%; scroll-snap-align: sta` as part of `Scroll Snap, Overscroll Behavior & Responsive Media`."
      }
    ],
    "whenAndWhere": [
      "Use Scroll Snap, Overscroll Behavior & Responsive Media when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Scroll Snap, Overscroll Behavior & Responsive Media for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Scroll Snap, Overscroll Behavior & Responsive Media` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"strip\"><div>Slide 1</div><div>Slide 2</div><div>Slide 3</div></div>",
      "css": ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }\n.strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Scroll Snap, Overscroll Behavior & Responsive Media` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Scroll Snap, Overscroll Behavior & Responsive Media",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Scroll Snap, Overscroll Behavior & Responsive Media",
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
        "wrongCode": "img, video { width: 640px; }",
        "whyItFails": "Fixed widths overflow narrow phones.",
        "correctedCode": "img, video, svg { max-width: 100%; height: auto; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Scroll Snap, Overscroll Behavior & Responsive Media -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Scroll Snap, Overscroll Behavior & Responsive Media inside the starter workspace.",
          "hints": [
            "Recall the core role of Scroll Snap, Overscroll Behavior & Responsive Media: `scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page.",
            "Check the syntax key tokens: Scroll Snap, Overscroll Behavior & Responsive Media.",
            "Begin with: .strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }",
            "Full working snippet:\n.strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }\n.strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".strip",
            "description": "Rendered output includes a valid target element for Scroll Snap, Overscroll Behavior & Responsive Media."
          },
          "solutionSnippet": ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }\n.strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Scroll Snap, Overscroll Behavior & Responsive Media and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"strip\"><div>Slide 1</div><div>Slide 2</div><div>Slide 3</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".strip",
            "description": "Structure or style constraint verified for Scroll Snap, Overscroll Behavior & Responsive Media."
          },
          "solutionSnippet": ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }\n.strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Scroll Snap, Overscroll Behavior & Responsive Media` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Scroll Snap, Overscroll Behavior & Responsive Media` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".strip",
          "description": "Rendered output includes a valid target element for Scroll Snap, Overscroll Behavior & Responsive Media."
        },
        {
          "kind": "dom-exists",
          "selector": ".strip",
          "description": "Structure or style constraint verified for Scroll Snap, Overscroll Behavior & Responsive Media."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"strip\"><div>Slide 1</div><div>Slide 2</div><div>Slide 3</div></div>",
        "css": ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }\n.strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Scroll Snap, Overscroll Behavior & Responsive Media and state its primary syntax or role.",
          "modelAnswer": "`scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page."
        },
        {
          "marks": 5,
          "question": "Explain why Scroll Snap, Overscroll Behavior & Responsive Media exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Use `proximity` rather than rigid `mandatory` when items can be taller than the viewport. Example: `.strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Scroll Snap, Overscroll Behavior & Responsive Media` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Scroll Snap, Overscroll Behavior & Responsive Media in one sentence?",
          "answer": "`scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page."
        },
        {
          "question": "What common bug happens with Scroll Snap, Overscroll Behavior & Responsive Media and how do you fix it?",
          "answer": "Fixed widths overflow narrow phones."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page.",
        "Why: Use `proximity` rather than rigid `mandatory` when items can be taller than the viewport.",
        "Watch out: Fixed widths overflow narrow phones."
      ],
      "keySyntax": [
        ".strip { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x proximity; }",
        ".strip > div { flex: 0 0 75%; scroll-snap-align: start; background: #ebf0fe; padding: 16px; border-radius: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Scroll Snap, Overscroll Behavior & Responsive Media.",
          "answer": "`scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page."
        },
        {
          "prompt": "Fix this mistake: `img, video { width: 640px; }`",
          "answer": "img, video, svg { max-width: 100%; height: auto; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Scroll Snap, Overscroll Behavior & Responsive Media`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscr",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `scroll-snap-type: x proximity` settles touch scrolls cleanly on child edges (`scroll-snap-align: start`); `overscroll-behavior: contain` stops inner modal scrolling from dragging the outer page. (Use `proximity` rather than rigid `mandatory` when items can be taller than the viewport.)"
    }
  },
  {
    "id": "m14-l10",
    "moduleId": "m14",
    "order": 10,
    "title": "Responsive Verification & 400% Reflow Testing",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m14-l09"
    ],
    "bookRef": {
      "chapters": [
        17,
        36
      ],
      "pages": "131-136, 283-286"
    },
    "tags": [
      "css",
      "responsive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Test across 320px, 768px, 1280px, and 200%/400% zoom—and remember mobile address truncation carries security cues too.",
    "definition": "Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility.",
    "whyItExists": "On small mobile screens browsers truncate long URLs, making visible security text crucial.",
    "syntax": {
      "code": ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }",
      "language": "css",
      "highlights": [
        "Responsive Verification & 400% Reflow Testing"
      ]
    },
    "lineByLine": [
      {
        "line": ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }",
        "explanation": "Executes or declares `.safe-form-wrap { max-width: 100%; padding-bottom: e` as part of `Responsive Verification & 400% Reflow Testing`."
      }
    ],
    "whenAndWhere": [
      "Use Responsive Verification & 400% Reflow Testing when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Responsive Verification & 400% Reflow Testing for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Responsive Verification & 400% Reflow Testing` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"safe-form-wrap\">Tested cleanly at 320px through 1440px!</div>",
      "css": ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }",
      "js": "",
      "description": "Modify the code tabs to observe how `Responsive Verification & 400% Reflow Testing` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Responsive Verification & 400% Reflow Testing",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Responsive Verification & 400% Reflow Testing",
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
        "wrongCode": "/* Testing ONLY on a 1920px desktop monitor */",
        "whyItFails": "Misses touch targets, overflow, and soft-keyboard overlapping forms.",
        "correctedCode": "Verify in DevTools Device Mode (`Ctrl+Shift+M`) at 320px, 390px, 768px, and 1440px."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Responsive Verification & 400% Reflow Testing -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Responsive Verification & 400% Reflow Testing inside the starter workspace.",
          "hints": [
            "Recall the core role of Responsive Verification & 400% Reflow Testing: Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility.",
            "Check the syntax key tokens: Responsive Verification & 400% Reflow Testing.",
            "Begin with: .safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }",
            "Full working snippet:\n.safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".safe-form-wrap",
            "description": "Rendered output includes a valid target element for Responsive Verification & 400% Reflow Testing."
          },
          "solutionSnippet": ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Responsive Verification & 400% Reflow Testing and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"safe-form-wrap\">Tested cleanly at 320px through 1440px!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".safe-form-wrap",
            "description": "Structure or style constraint verified for Responsive Verification & 400% Reflow Testing."
          },
          "solutionSnippet": ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Responsive Verification & 400% Reflow Testing` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Responsive Verification & 400% Reflow Testing` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".safe-form-wrap",
          "description": "Rendered output includes a valid target element for Responsive Verification & 400% Reflow Testing."
        },
        {
          "kind": "dom-exists",
          "selector": ".safe-form-wrap",
          "description": "Structure or style constraint verified for Responsive Verification & 400% Reflow Testing."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"safe-form-wrap\">Tested cleanly at 320px through 1440px!</div>",
        "css": ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Responsive Verification & 400% Reflow Testing and state its primary syntax or role.",
          "modelAnswer": "Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility."
        },
        {
          "marks": 5,
          "question": "Explain why Responsive Verification & 400% Reflow Testing exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "On small mobile screens browsers truncate long URLs, making visible security text crucial. Example: `.safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Responsive Verification & 400% Reflow Testing` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Responsive Verification & 400% Reflow Testing in one sentence?",
          "answer": "Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility."
        },
        {
          "question": "What common bug happens with Responsive Verification & 400% Reflow Testing and how do you fix it?",
          "answer": "Misses touch targets, overflow, and soft-keyboard overlapping forms."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility.",
        "Why: On small mobile screens browsers truncate long URLs, making visible security text crucial.",
        "Watch out: Misses touch targets, overflow, and soft-keyboard overlapping forms."
      ],
      "keySyntax": [
        ".safe-form-wrap { max-width: 100%; padding-bottom: env(safe-area-inset-bottom); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Responsive Verification & 400% Reflow Testing.",
          "answer": "Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility."
        },
        {
          "prompt": "Fix this mistake: `/* Testing ONLY on a 1920px desktop monitor */`",
          "answer": "Verify in DevTools Device Mode (`Ctrl+Shift+M`) at 320px, 390px, 768px, and 1440px."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Responsive Verification & 400% Reflow Testing`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Responsive testing validates zero horizontal scrollbar across viewports, readable contrast, open keyboard clearance on fixed forms, and non-hover accessibility. (On small mobile screens browsers truncate long URLs, making visible security text crucial.)"
    }
  }
];
