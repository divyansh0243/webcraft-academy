import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m09-l01",
    "moduleId": "m09",
    "order": 1,
    "title": "The Four Layers: Content, Padding, Border & Margin",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "the"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every element in CSS renders as nested rectangles inside a layout box.",
    "definition": "From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors).",
    "whyItExists": "Every layout overlap or width overflow trace begins in DevTools' Box Model diagram.",
    "syntax": {
      "code": ".box-demo {\n  width: 240px;\n  padding: 16px;\n  border: 4px solid #2451e6;\n  margin: 12px;\n  background: #ebf0fe;\n}",
      "language": "css",
      "highlights": [
        "The Four Layers: Content, Padding, Border & Margin"
      ]
    },
    "lineByLine": [
      {
        "line": ".box-demo {",
        "explanation": "Executes or declares `.box-demo {` as part of `The Four Layers: Content, Padding, Border & Margin`."
      },
      {
        "line": "width: 240px;",
        "explanation": "Executes or declares `width: 240px;` as part of `The Four Layers: Content, Padding, Border & Margin`."
      },
      {
        "line": "padding: 16px;",
        "explanation": "Executes or declares `padding: 16px;` as part of `The Four Layers: Content, Padding, Border & Margin`."
      },
      {
        "line": "border: 4px solid #2451e6;",
        "explanation": "Executes or declares `border: 4px solid #2451e6;` as part of `The Four Layers: Content, Padding, Border & Margin`."
      },
      {
        "line": "margin: 12px;",
        "explanation": "Executes or declares `margin: 12px;` as part of `The Four Layers: Content, Padding, Border & Margin`."
      },
      {
        "line": "background: #ebf0fe;",
        "explanation": "Executes or declares `background: #ebf0fe;` as part of `The Four Layers: Content, Padding, Border & Margin`."
      }
    ],
    "whenAndWhere": [
      "Use The Four Layers: Content, Padding, Border & Margin when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing The Four Layers: Content, Padding, Border & Margin for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `The Four Layers: Content, Padding, Border & Margin` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"box-demo\">Inspect Box Layers</div>",
      "css": ".box-demo {\n  width: 240px;\n  padding: 16px;\n  border: 4px solid #2451e6;\n  margin: 12px;\n  background: #ebf0fe;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `The Four Layers: Content, Padding, Border & Margin` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "The Four Layers: Content, Padding, Border & Margin",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built The Four Layers: Content, Padding, Border & Margin",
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
        "wrongCode": ".btn { margin: 12px; } /* expecting the button background to expand visually */",
        "whyItFails": "Margin sits outside the border and is transparent—use `padding` for clickable inner area.",
        "correctedCode": ".btn { padding: 10px 18px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: The Four Layers: Content, Padding, Border & Margin -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for The Four Layers: Content, Padding, Border & Margin inside the starter workspace.",
          "hints": [
            "Recall the core role of The Four Layers: Content, Padding, Border & Margin: From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors).",
            "Check the syntax key tokens: The Four Layers: Content, Padding, Border & Margin.",
            "Begin with: .box-demo {",
            "Full working snippet:\n.box-demo {\n  width: 240px;\n  padding: 16px;\n  border: 4px solid #2451e6;\n  margin: 12px;\n  background: #ebf0fe;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".box-demo",
            "description": "Rendered output includes a valid target element for The Four Layers: Content, Padding, Border & Margin."
          },
          "solutionSnippet": ".box-demo {\n  width: 240px;\n  padding: 16px;\n  border: 4px solid #2451e6;\n  margin: 12px;\n  background: #ebf0fe;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for The Four Layers: Content, Padding, Border & Margin and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"box-demo\">Inspect Box Layers</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".box-demo",
            "description": "Structure or style constraint verified for The Four Layers: Content, Padding, Border & Margin."
          },
          "solutionSnippet": ".box-demo {\n  width: 240px;\n  padding: 16px;\n  border: 4px solid #2451e6;\n  margin: 12px;\n  background: #ebf0fe;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `The Four Layers: Content, Padding, Border & Margin` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `The Four Layers: Content, Padding, Border & Margin` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".box-demo",
          "description": "Rendered output includes a valid target element for The Four Layers: Content, Padding, Border & Margin."
        },
        {
          "kind": "dom-exists",
          "selector": ".box-demo",
          "description": "Structure or style constraint verified for The Four Layers: Content, Padding, Border & Margin."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"box-demo\">Inspect Box Layers</div>",
        "css": ".box-demo {\n  width: 240px;\n  padding: 16px;\n  border: 4px solid #2451e6;\n  margin: 12px;\n  background: #ebf0fe;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define The Four Layers: Content, Padding, Border & Margin and state its primary syntax or role.",
          "modelAnswer": "From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors)."
        },
        {
          "marks": 5,
          "question": "Explain why The Four Layers: Content, Padding, Border & Margin exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Every layout overlap or width overflow trace begins in DevTools' Box Model diagram. Example: `.box-demo {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `The Four Layers: Content, Padding, Border & Margin` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is The Four Layers: Content, Padding, Border & Margin in one sentence?",
          "answer": "From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors)."
        },
        {
          "question": "What common bug happens with The Four Layers: Content, Padding, Border & Margin and how do you fix it?",
          "answer": "Margin sits outside the border and is transparent—use `padding` for clickable inner area."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors).",
        "Why: Every layout overlap or width overflow trace begins in DevTools' Box Model diagram.",
        "Watch out: Margin sits outside the border and is transparent—use `padding` for clickable inner area."
      ],
      "keySyntax": [
        ".box-demo {",
        "width: 240px;",
        "padding: 16px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of The Four Layers: Content, Padding, Border & Margin.",
          "answer": "From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors)."
        },
        {
          "prompt": "Fix this mistake: `.btn { margin: 12px; } /* expecting the button background to expand visually */`",
          "answer": ".btn { padding: 10px 18px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `The Four Layers: Content, Padding, Border & Margin`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: From inside out: Content (width/height), Padding (inner background spacing), Border (edge frame), and Margin (outer transparent separation from neighbors). (Every layout overlap or width overflow trace begins in DevTools' Box Model diagram.)"
    },
    "labId": "lab-box-model"
  },
  {
    "id": "m09-l02",
    "moduleId": "m09",
    "order": 2,
    "title": "`box-sizing: content-box` vs `border-box` & Dimension Math",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l01"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "`box-sizing:"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Why does `width: 300px; padding: 20px; border: 5px solid;` render 350px wide unless changed?",
    "definition": "Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward.",
    "whyItExists": "Classic B.Tech exam numerical problem and the universal `*, *::before, *::after { box-sizing: border-box; }` reset.",
    "syntax": {
      "code": "*, *::before, *::after { box-sizing: border-box; }\n.panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }",
      "language": "css",
      "highlights": [
        "`box-sizing: content-box` vs `border-box` & Dimension Math"
      ]
    },
    "lineByLine": [
      {
        "line": "*, *::before, *::after { box-sizing: border-box; }",
        "explanation": "Executes or declares `*, *::before, *::after { box-sizing: border-box; }` as part of ``box-sizing: content-box` vs `border-box` & Dimension Math`."
      },
      {
        "line": ".panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }",
        "explanation": "Executes or declares `.panel { width: 300px; padding: 20px; border: 5px so` as part of ``box-sizing: content-box` vs `border-box` & Dimension Math`."
      }
    ],
    "whenAndWhere": [
      "Use `box-sizing: content-box` vs `border-box` & Dimension Math when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `box-sizing: content-box` vs `border-box` & Dimension Math for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``box-sizing: content-box` vs `border-box` & Dimension Math` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"panel\">Total rendered width stays 300px under border-box!</div>",
      "css": "*, *::before, *::after { box-sizing: border-box; }\n.panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``box-sizing: content-box` vs `border-box` & Dimension Math` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`box-sizing: content-box` vs `border-box` & Dimension Math",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `box-sizing: content-box` vs `border-box` & Dimension Math",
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
        "wrongCode": ".col { width: 50%; padding: 20px; float: left; } /* content-box! */",
        "whyItFails": "50% + 40px exceeds 50%, breaking two columns onto separate rows.",
        "correctedCode": "* { box-sizing: border-box; } .col { width: 50%; padding: 20px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `box-sizing: content-box` vs `border-box` & Dimension Math -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `box-sizing: content-box` vs `border-box` & Dimension Math inside the starter workspace.",
          "hints": [
            "Recall the core role of `box-sizing: content-box` vs `border-box` & Dimension Math: Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward.",
            "Check the syntax key tokens: `box-sizing: content-box` vs `border-box` & Dimension Math.",
            "Begin with: *, *::before, *::after { box-sizing: border-box; }",
            "Full working snippet:\n*, *::before, *::after { box-sizing: border-box; }\n.panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".panel",
            "description": "Rendered output includes a valid target element for `box-sizing: content-box` vs `border-box` & Dimension Math."
          },
          "solutionSnippet": "*, *::before, *::after { box-sizing: border-box; }\n.panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `box-sizing: content-box` vs `border-box` & Dimension Math and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"panel\">Total rendered width stays 300px under border-box!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".panel",
            "description": "Structure or style constraint verified for `box-sizing: content-box` vs `border-box` & Dimension Math."
          },
          "solutionSnippet": "*, *::before, *::after { box-sizing: border-box; }\n.panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``box-sizing: content-box` vs `border-box` & Dimension Math` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``box-sizing: content-box` vs `border-box` & Dimension Math` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".panel",
          "description": "Rendered output includes a valid target element for `box-sizing: content-box` vs `border-box` & Dimension Math."
        },
        {
          "kind": "dom-exists",
          "selector": ".panel",
          "description": "Structure or style constraint verified for `box-sizing: content-box` vs `border-box` & Dimension Math."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"panel\">Total rendered width stays 300px under border-box!</div>",
        "css": "*, *::before, *::after { box-sizing: border-box; }\n.panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `box-sizing: content-box` vs `border-box` & Dimension Math and state its primary syntax or role.",
          "modelAnswer": "Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward."
        },
        {
          "marks": 5,
          "question": "Explain why `box-sizing: content-box` vs `border-box` & Dimension Math exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Classic B.Tech exam numerical problem and the universal `*, *::before, *::after { box-sizing: border-box; }` reset. Example: `*, *::before, *::after { box-sizing: border-box; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``box-sizing: content-box` vs `border-box` & Dimension Math` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `box-sizing: content-box` vs `border-box` & Dimension Math in one sentence?",
          "answer": "Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward."
        },
        {
          "question": "What common bug happens with `box-sizing: content-box` vs `border-box` & Dimension Math and how do you fix it?",
          "answer": "50% + 40px exceeds 50%, breaking two columns onto separate rows."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward.",
        "Why: Classic B.Tech exam numerical problem and the universal `*, *::before, *::after { box-sizing: border-box; }` reset.",
        "Watch out: 50% + 40px exceeds 50%, breaking two columns onto separate rows."
      ],
      "keySyntax": [
        "*, *::before, *::after { box-sizing: border-box; }",
        ".panel { width: 300px; padding: 20px; border: 5px solid #0f766e; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `box-sizing: content-box` vs `border-box` & Dimension Math.",
          "answer": "Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward."
        },
        {
          "prompt": "Fix this mistake: `.col { width: 50%; padding: 20px; float: left; } /* content-box! */`",
          "answer": "* { box-sizing: border-box; } .col { width: 50%; padding: 20px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``box-sizing: content-box` vs `border-box` & Dimension Math`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Under default `content-box`, `width` sets content only (total rendered width = `width + padding-left/right + border-left/right`); under `border-box`, `width` includes padding and border so content shrinks inward. (Classic B.Tech exam numerical problem and the universal `*, *::before, *::after { box-sizing: border-box; }` reset.)"
    },
    "labId": "lab-box-model"
  },
  {
    "id": "m09-l03",
    "moduleId": "m09",
    "order": 3,
    "title": "Margin Collapsing & Negative Margins",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l02"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "margin"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "If paragraph 1 has `margin-bottom: 24px` and paragraph 2 has `margin-top: 16px`, the gap becomes `24px`, not `40px`!",
    "definition": "Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`).",
    "whyItExists": "Flex/Grid containers never collapse child margins—another reason modern layouts stay predictable.",
    "syntax": {
      "code": ".bfc-parent { display: flow-root; background: #f1f5f9; }\n.child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }",
      "language": "css",
      "highlights": [
        "Margin Collapsing & Negative Margins"
      ]
    },
    "lineByLine": [
      {
        "line": ".bfc-parent { display: flow-root; background: #f1f5f9; }",
        "explanation": "Executes or declares `.bfc-parent { display: flow-root; background: #f1f5f` as part of `Margin Collapsing & Negative Margins`."
      },
      {
        "line": ".child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }",
        "explanation": "Executes or declares `.child-p { margin: 20px 0; background: #ebf0fe; padd` as part of `Margin Collapsing & Negative Margins`."
      }
    ],
    "whenAndWhere": [
      "Use Margin Collapsing & Negative Margins when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Margin Collapsing & Negative Margins for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Margin Collapsing & Negative Margins` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"bfc-parent\"><p class=\"child-p\">display: flow-root traps child margins cleanly inside parent.</p></div>",
      "css": ".bfc-parent { display: flow-root; background: #f1f5f9; }\n.child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Margin Collapsing & Negative Margins` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Margin Collapsing & Negative Margins",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Margin Collapsing & Negative Margins",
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
        "wrongCode": ".parent { background: #eee; } .parent > h2 { margin-top: 32px; }",
        "whyItFails": "Child `margin-top` escapes above `.parent` and pushes `.parent` itself down.",
        "correctedCode": ".parent { display: flow-root; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Margin Collapsing & Negative Margins -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Margin Collapsing & Negative Margins inside the starter workspace.",
          "hints": [
            "Recall the core role of Margin Collapsing & Negative Margins: Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`).",
            "Check the syntax key tokens: Margin Collapsing & Negative Margins.",
            "Begin with: .bfc-parent { display: flow-root; background: #f1f5f9; }",
            "Full working snippet:\n.bfc-parent { display: flow-root; background: #f1f5f9; }\n.child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".bfc-parent",
            "description": "Rendered output includes a valid target element for Margin Collapsing & Negative Margins."
          },
          "solutionSnippet": ".bfc-parent { display: flow-root; background: #f1f5f9; }\n.child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Margin Collapsing & Negative Margins and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"bfc-parent\"><p class=\"child-p\">display: flow-root traps child margins cleanly inside parent.</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".bfc-parent",
            "description": "Structure or style constraint verified for Margin Collapsing & Negative Margins."
          },
          "solutionSnippet": ".bfc-parent { display: flow-root; background: #f1f5f9; }\n.child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Margin Collapsing & Negative Margins` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Margin Collapsing & Negative Margins` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".bfc-parent",
          "description": "Rendered output includes a valid target element for Margin Collapsing & Negative Margins."
        },
        {
          "kind": "dom-exists",
          "selector": ".bfc-parent",
          "description": "Structure or style constraint verified for Margin Collapsing & Negative Margins."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"bfc-parent\"><p class=\"child-p\">display: flow-root traps child margins cleanly inside parent.</p></div>",
        "css": ".bfc-parent { display: flow-root; background: #f1f5f9; }\n.child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Margin Collapsing & Negative Margins and state its primary syntax or role.",
          "modelAnswer": "Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`)."
        },
        {
          "marks": 5,
          "question": "Explain why Margin Collapsing & Negative Margins exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Flex/Grid containers never collapse child margins—another reason modern layouts stay predictable. Example: `.bfc-parent { display: flow-root; background: #f1f5f9; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Margin Collapsing & Negative Margins` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Margin Collapsing & Negative Margins in one sentence?",
          "answer": "Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`)."
        },
        {
          "question": "What common bug happens with Margin Collapsing & Negative Margins and how do you fix it?",
          "answer": "Child `margin-top` escapes above `.parent` and pushes `.parent` itself down."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`).",
        "Why: Flex/Grid containers never collapse child margins—another reason modern layouts stay predictable.",
        "Watch out: Child `margin-top` escapes above `.parent` and pushes `.parent` itself down."
      ],
      "keySyntax": [
        ".bfc-parent { display: flow-root; background: #f1f5f9; }",
        ".child-p { margin: 20px 0; background: #ebf0fe; padding: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Margin Collapsing & Negative Margins.",
          "answer": "Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`)."
        },
        {
          "prompt": "Fix this mistake: `.parent { background: #eee; } .parent > h2 { margin-top: 32px; }`",
          "answer": ".parent { display: flow-root; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Margin Collapsing & Negative Margins`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also co"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Adjacent vertical block margins collapse into the single larger margin; parent-child top/bottom margins can also collapse unless separated by border, padding, or a Block Formatting Context (`display: flow-root`). (Flex/Grid containers never collapse child margins—another reason modern layouts stay predictable.)"
    },
    "labId": "lab-margin-collapse"
  },
  {
    "id": "m09-l04",
    "moduleId": "m09",
    "order": 4,
    "title": "Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l03"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "width,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Fixed heights slice long text—prefer `min-height` with `max-width` and controlled `overflow` clipping.",
    "definition": "`min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds.",
    "whyItExists": "`overflow: clip` clips visually without creating a programmatic scroll container, keeping `position: sticky` working!",
    "syntax": {
      "code": ".scroll-code {\n  max-width: 100%;\n  max-height: 110px;\n  overflow: auto;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}",
      "language": "css",
      "highlights": [
        "Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".scroll-code {",
        "explanation": "Executes or declares `.scroll-code {` as part of `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`."
      },
      {
        "line": "max-width: 100%;",
        "explanation": "Executes or declares `max-width: 100%;` as part of `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`."
      },
      {
        "line": "max-height: 110px;",
        "explanation": "Executes or declares `max-height: 110px;` as part of `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`."
      },
      {
        "line": "overflow: auto;",
        "explanation": "Executes or declares `overflow: auto;` as part of `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`."
      },
      {
        "line": "padding: 10px;",
        "explanation": "Executes or declares `padding: 10px;` as part of `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`."
      },
      {
        "line": "border: 1px solid #cbd5e1;",
        "explanation": "Executes or declares `border: 1px solid #cbd5e1;` as part of `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`."
      }
    ],
    "whenAndWhere": [
      "Use Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"scroll-code\">Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</div>",
      "css": ".scroll-code {\n  max-width: 100%;\n  max-height: 110px;\n  overflow: auto;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)",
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
        "wrongCode": ".card { height: 140px; } /* overflows silently when translated or zoomed 200% */",
        "whyItFails": "Fixed `height` breaks when users zoom or longer localized text wraps.",
        "correctedCode": ".card { min-height: 140px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`): `min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds.",
            "Check the syntax key tokens: Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`).",
            "Begin with: .scroll-code {",
            "Full working snippet:\n.scroll-code {\n  max-width: 100%;\n  max-height: 110px;\n  overflow: auto;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".scroll-code",
            "description": "Rendered output includes a valid target element for Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)."
          },
          "solutionSnippet": ".scroll-code {\n  max-width: 100%;\n  max-height: 110px;\n  overflow: auto;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"scroll-code\">Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".scroll-code",
            "description": "Structure or style constraint verified for Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)."
          },
          "solutionSnippet": ".scroll-code {\n  max-width: 100%;\n  max-height: 110px;\n  overflow: auto;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".scroll-code",
          "description": "Rendered output includes a valid target element for Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".scroll-code",
          "description": "Structure or style constraint verified for Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"scroll-code\">Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</div>",
        "css": ".scroll-code {\n  max-width: 100%;\n  max-height: 110px;\n  overflow: auto;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) and state its primary syntax or role.",
          "modelAnswer": "`min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds."
        },
        {
          "marks": 5,
          "question": "Explain why Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`overflow: clip` clips visually without creating a programmatic scroll container, keeping `position: sticky` working! Example: `.scroll-code {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) in one sentence?",
          "answer": "`min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds."
        },
        {
          "question": "What common bug happens with Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`) and how do you fix it?",
          "answer": "Fixed `height` breaks when users zoom or longer localized text wraps."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds.",
        "Why: `overflow: clip` clips visually without creating a programmatic scroll container, keeping `position: sticky` working!",
        "Watch out: Fixed `height` breaks when users zoom or longer localized text wraps."
      ],
      "keySyntax": [
        ".scroll-code {",
        "max-width: 100%;",
        "max-height: 110px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`).",
          "answer": "`min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds."
        },
        {
          "prompt": "Fix this mistake: `.card { height: 140px; } /* overflows silently when translated or zoomed 200% */`",
          "answer": ".card { min-height: 140px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)`?",
      "options": [
        "`min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `min-width`/`max-width` bound elastic containers cleanly; `overflow` (`visible`, `hidden`, `clip`, `scroll`, `auto`) handles content exceeding box bounds. (`overflow: clip` clips visually without creating a programmatic scroll container, keeping `position: sticky` working!)"
    }
  },
  {
    "id": "m09-l05",
    "moduleId": "m09",
    "order": 5,
    "title": "Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l04"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "intrinsic"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Instead of guessing fixed pixels, CSS lets boxes size themselves from their natural unwrapped or wrapped content widths.",
    "definition": "`min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap.",
    "whyItExists": "Flex/grid children default to `min-inline-size: auto`, forcing wide URLs or `<pre>` blocks to blow out layouts unless reset to `0`.",
    "syntax": {
      "code": ".chip {\n  width: fit-content;\n  padding: 6px 14px;\n  background: #ebf0fe;\n  border: 1px solid #2451e6;\n  border-radius: 999px;\n}",
      "language": "css",
      "highlights": [
        "Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".chip {",
        "explanation": "Executes or declares `.chip {` as part of `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`."
      },
      {
        "line": "width: fit-content;",
        "explanation": "Executes or declares `width: fit-content;` as part of `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`."
      },
      {
        "line": "padding: 6px 14px;",
        "explanation": "Executes or declares `padding: 6px 14px;` as part of `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`."
      },
      {
        "line": "background: #ebf0fe;",
        "explanation": "Executes or declares `background: #ebf0fe;` as part of `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`."
      },
      {
        "line": "border: 1px solid #2451e6;",
        "explanation": "Executes or declares `border: 1px solid #2451e6;` as part of `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`."
      },
      {
        "line": "border-radius: 999px;",
        "explanation": "Executes or declares `border-radius: 999px;` as part of `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`."
      }
    ],
    "whenAndWhere": [
      "Use Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"chip\">Sized naturally by fit-content</div>",
      "css": ".chip {\n  width: fit-content;\n  padding: 6px 14px;\n  background: #ebf0fe;\n  border: 1px solid #2451e6;\n  border-radius: 999px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)",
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
        "wrongCode": ".badge { display: block; } /* stretches full parent width awkwardly */",
        "whyItFails": "Block boxes stretch 100% by default rather than wrapping badge text.",
        "correctedCode": ".badge { width: fit-content; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Intrinsic Sizing (`min-content`, `max-content`, `fit-content`): `min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap.",
            "Check the syntax key tokens: Intrinsic Sizing (`min-content`, `max-content`, `fit-content`).",
            "Begin with: .chip {",
            "Full working snippet:\n.chip {\n  width: fit-content;\n  padding: 6px 14px;\n  background: #ebf0fe;\n  border: 1px solid #2451e6;\n  border-radius: 999px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".chip",
            "description": "Rendered output includes a valid target element for Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)."
          },
          "solutionSnippet": ".chip {\n  width: fit-content;\n  padding: 6px 14px;\n  background: #ebf0fe;\n  border: 1px solid #2451e6;\n  border-radius: 999px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"chip\">Sized naturally by fit-content</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".chip",
            "description": "Structure or style constraint verified for Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)."
          },
          "solutionSnippet": ".chip {\n  width: fit-content;\n  padding: 6px 14px;\n  background: #ebf0fe;\n  border: 1px solid #2451e6;\n  border-radius: 999px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".chip",
          "description": "Rendered output includes a valid target element for Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".chip",
          "description": "Structure or style constraint verified for Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"chip\">Sized naturally by fit-content</div>",
        "css": ".chip {\n  width: fit-content;\n  padding: 6px 14px;\n  background: #ebf0fe;\n  border: 1px solid #2451e6;\n  border-radius: 999px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) and state its primary syntax or role.",
          "modelAnswer": "`min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap."
        },
        {
          "marks": 5,
          "question": "Explain why Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Flex/grid children default to `min-inline-size: auto`, forcing wide URLs or `<pre>` blocks to blow out layouts unless reset to `0`. Example: `.chip {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) in one sentence?",
          "answer": "`min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap."
        },
        {
          "question": "What common bug happens with Intrinsic Sizing (`min-content`, `max-content`, `fit-content`) and how do you fix it?",
          "answer": "Block boxes stretch 100% by default rather than wrapping badge text."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap.",
        "Why: Flex/grid children default to `min-inline-size: auto`, forcing wide URLs or `<pre>` blocks to blow out layouts unless reset to `0`.",
        "Watch out: Block boxes stretch 100% by default rather than wrapping badge text."
      ],
      "keySyntax": [
        ".chip {",
        "width: fit-content;",
        "padding: 6px 14px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Intrinsic Sizing (`min-content`, `max-content`, `fit-content`).",
          "answer": "`min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap."
        },
        {
          "prompt": "Fix this mistake: `.badge { display: block; } /* stretches full parent width awkwardly */`",
          "answer": ".badge { width: fit-content; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, an",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `min-content` takes the narrowest width without overflowing longest word, `max-content` avoids soft line breaks, and `fit-content(cap)` grows up to available space or cap. (Flex/grid children default to `min-inline-size: auto`, forcing wide URLs or `<pre>` blocks to blow out layouts unless reset to `0`.)"
    }
  },
  {
    "id": "m09-l06",
    "moduleId": "m09",
    "order": 6,
    "title": "`outline`, `border-radius`, `box-shadow` & `aspect-ratio`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l05"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "`outline`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Outlines never shift layout geometry, making them ideal for focus rings and debugging.",
    "definition": "`outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically.",
    "whyItExists": "Drawing `* { outline: 1px solid red; }` finds horizontal overflow elements instantly without changing box sizes!",
    "syntax": {
      "code": ".video-box {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\n  outline: 2px solid #2451e6;\n  outline-offset: 3px;\n}",
      "language": "css",
      "highlights": [
        "`outline`, `border-radius`, `box-shadow` & `aspect-ratio`"
      ]
    },
    "lineByLine": [
      {
        "line": ".video-box {",
        "explanation": "Executes or declares `.video-box {` as part of ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``."
      },
      {
        "line": "width: 240px;",
        "explanation": "Executes or declares `width: 240px;` as part of ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``."
      },
      {
        "line": "aspect-ratio: 16 / 9;",
        "explanation": "Executes or declares `aspect-ratio: 16 / 9;` as part of ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``."
      },
      {
        "line": "border-radius: 10px;",
        "explanation": "Executes or declares `border-radius: 10px;` as part of ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``."
      },
      {
        "line": "box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);",
        "explanation": "Executes or declares `box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);` as part of ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``."
      },
      {
        "line": "outline: 2px solid #2451e6;",
        "explanation": "Executes or declares `outline: 2px solid #2451e6;` as part of ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``."
      }
    ],
    "whenAndWhere": [
      "Use `outline`, `border-radius`, `box-shadow` & `aspect-ratio` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `outline`, `border-radius`, `box-shadow` & `aspect-ratio` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``outline`, `border-radius`, `box-shadow` & `aspect-ratio`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"video-box\" style=\"display:grid;place-items:center\">16 : 9 Ratio</div>",
      "css": ".video-box {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\n  outline: 2px solid #2451e6;\n  outline-offset: 3px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how ``outline`, `border-radius`, `box-shadow` & `aspect-ratio`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`outline`, `border-radius`, `box-shadow` & `aspect-ratio`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `outline`, `border-radius`, `box-shadow` & `aspect-ratio`",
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
        "wrongCode": "button:hover { border: 3px solid blue; } /* was border: 1px */",
        "whyItFails": "Changing border width on hover jumps adjacent layout pixels by 4px.",
        "correctedCode": "button:focus-visible { outline: 3px solid #2451e6; outline-offset: 2px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `outline`, `border-radius`, `box-shadow` & `aspect-ratio` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `outline`, `border-radius`, `box-shadow` & `aspect-ratio` inside the starter workspace.",
          "hints": [
            "Recall the core role of `outline`, `border-radius`, `box-shadow` & `aspect-ratio`: `outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically.",
            "Check the syntax key tokens: `outline`, `border-radius`, `box-shadow` & `aspect-ratio`.",
            "Begin with: .video-box {",
            "Full working snippet:\n.video-box {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\n  outline: 2px solid #2451e6;\n  outline-offset: 3px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".video-box",
            "description": "Rendered output includes a valid target element for `outline`, `border-radius`, `box-shadow` & `aspect-ratio`."
          },
          "solutionSnippet": ".video-box {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\n  outline: 2px solid #2451e6;\n  outline-offset: 3px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `outline`, `border-radius`, `box-shadow` & `aspect-ratio` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"video-box\" style=\"display:grid;place-items:center\">16 : 9 Ratio</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".video-box",
            "description": "Structure or style constraint verified for `outline`, `border-radius`, `box-shadow` & `aspect-ratio`."
          },
          "solutionSnippet": ".video-box {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\n  outline: 2px solid #2451e6;\n  outline-offset: 3px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``outline`, `border-radius`, `box-shadow` & `aspect-ratio`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``outline`, `border-radius`, `box-shadow` & `aspect-ratio`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".video-box",
          "description": "Rendered output includes a valid target element for `outline`, `border-radius`, `box-shadow` & `aspect-ratio`."
        },
        {
          "kind": "dom-exists",
          "selector": ".video-box",
          "description": "Structure or style constraint verified for `outline`, `border-radius`, `box-shadow` & `aspect-ratio`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"video-box\" style=\"display:grid;place-items:center\">16 : 9 Ratio</div>",
        "css": ".video-box {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  border-radius: 10px;\n  box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\n  outline: 2px solid #2451e6;\n  outline-offset: 3px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `outline`, `border-radius`, `box-shadow` & `aspect-ratio` and state its primary syntax or role.",
          "modelAnswer": "`outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically."
        },
        {
          "marks": 5,
          "question": "Explain why `outline`, `border-radius`, `box-shadow` & `aspect-ratio` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Drawing `* { outline: 1px solid red; }` finds horizontal overflow elements instantly without changing box sizes! Example: `.video-box {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``outline`, `border-radius`, `box-shadow` & `aspect-ratio`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `outline`, `border-radius`, `box-shadow` & `aspect-ratio` in one sentence?",
          "answer": "`outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically."
        },
        {
          "question": "What common bug happens with `outline`, `border-radius`, `box-shadow` & `aspect-ratio` and how do you fix it?",
          "answer": "Changing border width on hover jumps adjacent layout pixels by 4px."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically.",
        "Why: Drawing `* { outline: 1px solid red; }` finds horizontal overflow elements instantly without changing box sizes!",
        "Watch out: Changing border width on hover jumps adjacent layout pixels by 4px."
      ],
      "keySyntax": [
        ".video-box {",
        "width: 240px;",
        "aspect-ratio: 16 / 9;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `outline`, `border-radius`, `box-shadow` & `aspect-ratio`.",
          "answer": "`outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically."
        },
        {
          "prompt": "Fix this mistake: `button:hover { border: 3px solid blue; } /* was border: 1px */`",
          "answer": "button:focus-visible { outline: 3px solid #2451e6; outline-offset: 2px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``outline`, `border-radius`, `box-shadow` & `aspect-ratio``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offse",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `outline` paints outside borders with zero layout impact; `border-radius` rounds corners; `box-shadow` layers offsets/blur/spread; `aspect-ratio: 16 / 9` preserves media ratios automatically. (Drawing `* { outline: 1px solid red; }` finds horizontal overflow elements instantly without changing box sizes!)"
    }
  },
  {
    "id": "m09-l07",
    "moduleId": "m09",
    "order": 7,
    "title": "Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l06"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "logical"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Physical sides (`left`, `right`) break when pages switch to right-to-left scripts like Urdu or Arabic—logical axes adapt automatically.",
    "definition": "Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`.",
    "whyItExists": "`margin-inline: auto` horizontally centers blocks cleanly while respecting `dir=\"rtl\"`.",
    "syntax": {
      "code": ".rtl-card {\n  inline-size: min(100%, 340px);\n  padding-block: 12px;\n  padding-inline: 16px;\n  border-inline-start: 4px solid #2451e6;\n  background: #f1f5f9;\n}",
      "language": "css",
      "highlights": [
        "Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)"
      ]
    },
    "lineByLine": [
      {
        "line": ".rtl-card {",
        "explanation": "Executes or declares `.rtl-card {` as part of `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`."
      },
      {
        "line": "inline-size: min(100%, 340px);",
        "explanation": "Executes or declares `inline-size: min(100%, 340px);` as part of `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`."
      },
      {
        "line": "padding-block: 12px;",
        "explanation": "Executes or declares `padding-block: 12px;` as part of `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`."
      },
      {
        "line": "padding-inline: 16px;",
        "explanation": "Executes or declares `padding-inline: 16px;` as part of `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`."
      },
      {
        "line": "border-inline-start: 4px solid #2451e6;",
        "explanation": "Executes or declares `border-inline-start: 4px solid #2451e6;` as part of `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`."
      },
      {
        "line": "background: #f1f5f9;",
        "explanation": "Executes or declares `background: #f1f5f9;` as part of `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`."
      }
    ],
    "whenAndWhere": [
      "Use Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"rtl-card\" dir=\"rtl\">कार्ड / कार्ड Accent flips to start edge automatically!</div>",
      "css": ".rtl-card {\n  inline-size: min(100%, 340px);\n  padding-block: 12px;\n  padding-inline: 16px;\n  border-inline-start: 4px solid #2451e6;\n  background: #f1f5f9;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)",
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
        "wrongCode": ".callout { border-left: 4px solid blue; padding-left: 12px; } /* ignores RTL */",
        "whyItFails": "Visual accent bar stays on the wrong (trailing) edge under `dir=\"rtl\"`.",
        "correctedCode": ".callout { border-inline-start: 4px solid #2451e6; padding-inline-start: 12px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) inside the starter workspace.",
          "hints": [
            "Recall the core role of Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36): Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`.",
            "Check the syntax key tokens: Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36).",
            "Begin with: .rtl-card {",
            "Full working snippet:\n.rtl-card {\n  inline-size: min(100%, 340px);\n  padding-block: 12px;\n  padding-inline: 16px;\n  border-inline-start: 4px solid #2451e6;\n  background: #f1f5f9;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".rtl-card",
            "description": "Rendered output includes a valid target element for Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)."
          },
          "solutionSnippet": ".rtl-card {\n  inline-size: min(100%, 340px);\n  padding-block: 12px;\n  padding-inline: 16px;\n  border-inline-start: 4px solid #2451e6;\n  background: #f1f5f9;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"rtl-card\" dir=\"rtl\">कार्ड / कार्ड Accent flips to start edge automatically!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".rtl-card",
            "description": "Structure or style constraint verified for Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)."
          },
          "solutionSnippet": ".rtl-card {\n  inline-size: min(100%, 340px);\n  padding-block: 12px;\n  padding-inline: 16px;\n  border-inline-start: 4px solid #2451e6;\n  background: #f1f5f9;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".rtl-card",
          "description": "Rendered output includes a valid target element for Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)."
        },
        {
          "kind": "dom-exists",
          "selector": ".rtl-card",
          "description": "Structure or style constraint verified for Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"rtl-card\" dir=\"rtl\">कार्ड / कार्ड Accent flips to start edge automatically!</div>",
        "css": ".rtl-card {\n  inline-size: min(100%, 340px);\n  padding-block: 12px;\n  padding-inline: 16px;\n  border-inline-start: 4px solid #2451e6;\n  background: #f1f5f9;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) and state its primary syntax or role.",
          "modelAnswer": "Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`."
        },
        {
          "marks": 5,
          "question": "Explain why Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`margin-inline: auto` horizontally centers blocks cleanly while respecting `dir=\"rtl\"`. Example: `.rtl-card {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) in one sentence?",
          "answer": "Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`."
        },
        {
          "question": "What common bug happens with Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36) and how do you fix it?",
          "answer": "Visual accent bar stays on the wrong (trailing) edge under `dir=\"rtl\"`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`.",
        "Why: `margin-inline: auto` horizontally centers blocks cleanly while respecting `dir=\"rtl\"`.",
        "Watch out: Visual accent bar stays on the wrong (trailing) edge under `dir=\"rtl\"`."
      ],
      "keySyntax": [
        ".rtl-card {",
        "inline-size: min(100%, 340px);",
        "padding-block: 12px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36).",
          "answer": "Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`."
        },
        {
          "prompt": "Fix this mistake: `.callout { border-left: 4px solid blue; padding-left: 12px; } /* ignores RTL */`",
          "answer": ".callout { border-inline-start: 4px solid #2451e6; padding-inline-start: 12px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing phy"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Logical properties map to writing mode flow (`inline-start`/`inline-end`, `block-start`/`block-end`), replacing physical `margin-left` or `padding-top/bottom` via `margin-inline` and `padding-block`. (`margin-inline: auto` horizontally centers blocks cleanly while respecting `dir=\"rtl\"`.)"
    }
  },
  {
    "id": "m09-l08",
    "moduleId": "m09",
    "order": 8,
    "title": "Shorthand Box Side Clockwise Order (TRouBLe)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l07"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "shorthand"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Writing 1, 2, 3, or 4 values on `margin`/`padding` follows clockwise Top -> Right -> Bottom -> Left order.",
    "definition": "`margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`).",
    "whyItExists": "Frequent source of typo bugs when authors confuse horizontal vs vertical positions in 3-value shorthands.",
    "syntax": {
      "code": ".trbl {\n  padding: 10px 20px 14px 8px;\n  margin-block: 12px;\n  border: 1px solid #94a3b8;\n}",
      "language": "css",
      "highlights": [
        "Shorthand Box Side Clockwise Order (TRouBLe)"
      ]
    },
    "lineByLine": [
      {
        "line": ".trbl {",
        "explanation": "Executes or declares `.trbl {` as part of `Shorthand Box Side Clockwise Order (TRouBLe)`."
      },
      {
        "line": "padding: 10px 20px 14px 8px;",
        "explanation": "Executes or declares `padding: 10px 20px 14px 8px;` as part of `Shorthand Box Side Clockwise Order (TRouBLe)`."
      },
      {
        "line": "margin-block: 12px;",
        "explanation": "Executes or declares `margin-block: 12px;` as part of `Shorthand Box Side Clockwise Order (TRouBLe)`."
      },
      {
        "line": "border: 1px solid #94a3b8;",
        "explanation": "Executes or declares `border: 1px solid #94a3b8;` as part of `Shorthand Box Side Clockwise Order (TRouBLe)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Shorthand Box Side Clockwise Order (TRouBLe)`."
      }
    ],
    "whenAndWhere": [
      "Use Shorthand Box Side Clockwise Order (TRouBLe) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Shorthand Box Side Clockwise Order (TRouBLe) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Shorthand Box Side Clockwise Order (TRouBLe)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"trbl\">TRouBLe: Top 10, Right 20, Bottom 14, Left 8</div>",
      "css": ".trbl {\n  padding: 10px 20px 14px 8px;\n  margin-block: 12px;\n  border: 1px solid #94a3b8;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Shorthand Box Side Clockwise Order (TRouBLe)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Shorthand Box Side Clockwise Order (TRouBLe)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Shorthand Box Side Clockwise Order (TRouBLe)",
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
        "wrongCode": "padding: 10px 20px; /* expecting 10px left/right and 20px top/bottom */",
        "whyItFails": "First value in a 2-value shorthand sets vertical (top/bottom), second sets horizontal.",
        "correctedCode": "padding: 20px 10px; /* or explicit padding-block / padding-inline */"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Shorthand Box Side Clockwise Order (TRouBLe) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Shorthand Box Side Clockwise Order (TRouBLe) inside the starter workspace.",
          "hints": [
            "Recall the core role of Shorthand Box Side Clockwise Order (TRouBLe): `margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`).",
            "Check the syntax key tokens: Shorthand Box Side Clockwise Order (TRouBLe).",
            "Begin with: .trbl {",
            "Full working snippet:\n.trbl {\n  padding: 10px 20px 14px 8px;\n  margin-block: 12px;\n  border: 1px solid #94a3b8;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".trbl",
            "description": "Rendered output includes a valid target element for Shorthand Box Side Clockwise Order (TRouBLe)."
          },
          "solutionSnippet": ".trbl {\n  padding: 10px 20px 14px 8px;\n  margin-block: 12px;\n  border: 1px solid #94a3b8;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Shorthand Box Side Clockwise Order (TRouBLe) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"trbl\">TRouBLe: Top 10, Right 20, Bottom 14, Left 8</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".trbl",
            "description": "Structure or style constraint verified for Shorthand Box Side Clockwise Order (TRouBLe)."
          },
          "solutionSnippet": ".trbl {\n  padding: 10px 20px 14px 8px;\n  margin-block: 12px;\n  border: 1px solid #94a3b8;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Shorthand Box Side Clockwise Order (TRouBLe)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Shorthand Box Side Clockwise Order (TRouBLe)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".trbl",
          "description": "Rendered output includes a valid target element for Shorthand Box Side Clockwise Order (TRouBLe)."
        },
        {
          "kind": "dom-exists",
          "selector": ".trbl",
          "description": "Structure or style constraint verified for Shorthand Box Side Clockwise Order (TRouBLe)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"trbl\">TRouBLe: Top 10, Right 20, Bottom 14, Left 8</div>",
        "css": ".trbl {\n  padding: 10px 20px 14px 8px;\n  margin-block: 12px;\n  border: 1px solid #94a3b8;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Shorthand Box Side Clockwise Order (TRouBLe) and state its primary syntax or role.",
          "modelAnswer": "`margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`)."
        },
        {
          "marks": 5,
          "question": "Explain why Shorthand Box Side Clockwise Order (TRouBLe) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Frequent source of typo bugs when authors confuse horizontal vs vertical positions in 3-value shorthands. Example: `.trbl {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Shorthand Box Side Clockwise Order (TRouBLe)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Shorthand Box Side Clockwise Order (TRouBLe) in one sentence?",
          "answer": "`margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`)."
        },
        {
          "question": "What common bug happens with Shorthand Box Side Clockwise Order (TRouBLe) and how do you fix it?",
          "answer": "First value in a 2-value shorthand sets vertical (top/bottom), second sets horizontal."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`).",
        "Why: Frequent source of typo bugs when authors confuse horizontal vs vertical positions in 3-value shorthands.",
        "Watch out: First value in a 2-value shorthand sets vertical (top/bottom), second sets horizontal."
      ],
      "keySyntax": [
        ".trbl {",
        "padding: 10px 20px 14px 8px;",
        "margin-block: 12px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Shorthand Box Side Clockwise Order (TRouBLe).",
          "answer": "`margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`)."
        },
        {
          "prompt": "Fix this mistake: `padding: 10px 20px; /* expecting 10px left/right and 20px top/bottom */`",
          "answer": "padding: 20px 10px; /* or explicit padding-block / padding-inline */"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Shorthand Box Side Clockwise Order (TRouBLe)`?",
      "options": [
        "`margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12p",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `margin: A B C D` maps to Top, Right, Bottom, Left ('TRouBLe'); 2 values map vertical then horizontal (`margin: 12px 24px`). (Frequent source of typo bugs when authors confuse horizontal vs vertical positions in 3-value shorthands.)"
    }
  },
  {
    "id": "m09-l09",
    "moduleId": "m09",
    "order": 9,
    "title": "Block Formatting Contexts & Overflow Containment",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l08"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "block"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Some containers create isolated layout islands called Block Formatting Contexts (BFC) that trap floats and prevent margin leaks.",
    "definition": "A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse.",
    "whyItExists": "`display: flow-root` replaces fragile `.clearfix::after` hacks with one clear keyword.",
    "syntax": {
      "code": ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }\n.thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }",
      "language": "css",
      "highlights": [
        "Block Formatting Contexts & Overflow Containment"
      ]
    },
    "lineByLine": [
      {
        "line": ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }",
        "explanation": "Executes or declares `.island { display: flow-root; padding: 12px; border:` as part of `Block Formatting Contexts & Overflow Containment`."
      },
      {
        "line": ".thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }",
        "explanation": "Executes or declares `.thumb { float: left; width: 48px; height: 48px; bac` as part of `Block Formatting Contexts & Overflow Containment`."
      }
    ],
    "whenAndWhere": [
      "Use Block Formatting Contexts & Overflow Containment when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Block Formatting Contexts & Overflow Containment for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Block Formatting Contexts & Overflow Containment` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"island\"><div class=\"thumb\"></div><p>Container wraps floated square cleanly.</p></div>",
      "css": ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }\n.thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Block Formatting Contexts & Overflow Containment` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Block Formatting Contexts & Overflow Containment",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Block Formatting Contexts & Overflow Containment",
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
        "wrongCode": "<div style=\"border:1px solid black\"><div style=\"float:left;height:80px\"></div></div>",
        "whyItFails": "Parent collapses to zero height around floated child.",
        "correctedCode": "Add `display: flow-root` on parent."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Block Formatting Contexts & Overflow Containment -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Block Formatting Contexts & Overflow Containment inside the starter workspace.",
          "hints": [
            "Recall the core role of Block Formatting Contexts & Overflow Containment: A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse.",
            "Check the syntax key tokens: Block Formatting Contexts & Overflow Containment.",
            "Begin with: .island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }",
            "Full working snippet:\n.island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }\n.thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".island",
            "description": "Rendered output includes a valid target element for Block Formatting Contexts & Overflow Containment."
          },
          "solutionSnippet": ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }\n.thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Block Formatting Contexts & Overflow Containment and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"island\"><div class=\"thumb\"></div><p>Container wraps floated square cleanly.</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".island",
            "description": "Structure or style constraint verified for Block Formatting Contexts & Overflow Containment."
          },
          "solutionSnippet": ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }\n.thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Block Formatting Contexts & Overflow Containment` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Block Formatting Contexts & Overflow Containment` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".island",
          "description": "Rendered output includes a valid target element for Block Formatting Contexts & Overflow Containment."
        },
        {
          "kind": "dom-exists",
          "selector": ".island",
          "description": "Structure or style constraint verified for Block Formatting Contexts & Overflow Containment."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"island\"><div class=\"thumb\"></div><p>Container wraps floated square cleanly.</p></div>",
        "css": ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }\n.thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Block Formatting Contexts & Overflow Containment and state its primary syntax or role.",
          "modelAnswer": "A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse."
        },
        {
          "marks": 5,
          "question": "Explain why Block Formatting Contexts & Overflow Containment exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`display: flow-root` replaces fragile `.clearfix::after` hacks with one clear keyword. Example: `.island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Block Formatting Contexts & Overflow Containment` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Block Formatting Contexts & Overflow Containment in one sentence?",
          "answer": "A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse."
        },
        {
          "question": "What common bug happens with Block Formatting Contexts & Overflow Containment and how do you fix it?",
          "answer": "Parent collapses to zero height around floated child."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse.",
        "Why: `display: flow-root` replaces fragile `.clearfix::after` hacks with one clear keyword.",
        "Watch out: Parent collapses to zero height around floated child."
      ],
      "keySyntax": [
        ".island { display: flow-root; padding: 12px; border: 1px solid #cbd5e1; }",
        ".thumb { float: left; width: 48px; height: 48px; background: #2451e6; margin-inline-end: 12px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Block Formatting Contexts & Overflow Containment.",
          "answer": "A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse."
        },
        {
          "prompt": "Fix this mistake: `<div style=\"border:1px solid black\"><div style=\"float:left;height:80px\"></div></div>`",
          "answer": "Add `display: flow-root` on parent."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Block Formatting Contexts & Overflow Containment`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and preve",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: A BFC (`display: flow-root`, `overflow: auto/hidden`, flex/grid items) contains floated children's height and prevents outer margin collapse. (`display: flow-root` replaces fragile `.clearfix::after` hacks with one clear keyword.)"
    }
  },
  {
    "id": "m09-l10",
    "moduleId": "m09",
    "order": 10,
    "title": "Box Dimension Numerical Practice & Debugging",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m09-l09"
    ],
    "bookRef": {
      "chapters": [
        11,
        36
      ],
      "pages": "85-92, 283-286"
    },
    "tags": [
      "css",
      "box"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "University theory and practical papers regularly test exact total width/height arithmetic under `content-box` vs `border-box`.",
    "definition": "Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`.",
    "whyItExists": "Prepares directly for numerical exam questions cleanly.",
    "syntax": {
      "code": ".exam-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #2451e6;\n  margin: 10px;\n}\n/* Visible width = 200 + 30 + 10 = 240px; footprint with margin = 260px */",
      "language": "css",
      "highlights": [
        "Box Dimension Numerical Practice & Debugging"
      ]
    },
    "lineByLine": [
      {
        "line": ".exam-box {",
        "explanation": "Executes or declares `.exam-box {` as part of `Box Dimension Numerical Practice & Debugging`."
      },
      {
        "line": "box-sizing: content-box;",
        "explanation": "Executes or declares `box-sizing: content-box;` as part of `Box Dimension Numerical Practice & Debugging`."
      },
      {
        "line": "width: 200px;",
        "explanation": "Executes or declares `width: 200px;` as part of `Box Dimension Numerical Practice & Debugging`."
      },
      {
        "line": "padding: 15px;",
        "explanation": "Executes or declares `padding: 15px;` as part of `Box Dimension Numerical Practice & Debugging`."
      },
      {
        "line": "border: 5px solid #2451e6;",
        "explanation": "Executes or declares `border: 5px solid #2451e6;` as part of `Box Dimension Numerical Practice & Debugging`."
      },
      {
        "line": "margin: 10px;",
        "explanation": "Executes or declares `margin: 10px;` as part of `Box Dimension Numerical Practice & Debugging`."
      }
    ],
    "whenAndWhere": [
      "Use Box Dimension Numerical Practice & Debugging when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Box Dimension Numerical Practice & Debugging for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Box Dimension Numerical Practice & Debugging` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"exam-box\">Content: 200px | Border-box: 240px</div>",
      "css": ".exam-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #2451e6;\n  margin: 10px;\n}\n/* Visible width = 200 + 30 + 10 = 240px; footprint with margin = 260px */",
      "js": "",
      "description": "Modify the code tabs to observe how `Box Dimension Numerical Practice & Debugging` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Box Dimension Numerical Practice & Debugging",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Box Dimension Numerical Practice & Debugging",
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
        "wrongCode": "/* Reporting box total border-box width as 200px under content-box */",
        "whyItFails": "Forgets adding both left & right padding and borders.",
        "correctedCode": "Compute side pairs cleanly (`2 * padding + 2 * border`), or inspect DevTools Box Diagram."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Box Dimension Numerical Practice & Debugging -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Box Dimension Numerical Practice & Debugging inside the starter workspace.",
          "hints": [
            "Recall the core role of Box Dimension Numerical Practice & Debugging: Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`.",
            "Check the syntax key tokens: Box Dimension Numerical Practice & Debugging.",
            "Begin with: .exam-box {",
            "Full working snippet:\n.exam-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #2451e6;\n  margin: 10px;\n}\n/* Visible width = 200 + 30 + 10 = 240px; footprint with margin = 260px */"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".exam-box",
            "description": "Rendered output includes a valid target element for Box Dimension Numerical Practice & Debugging."
          },
          "solutionSnippet": ".exam-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #2451e6;\n  margin: 10px;\n}\n/* Visible width = 200 + 30 + 10 = 240px; footprint with margin = 260px */"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Box Dimension Numerical Practice & Debugging and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"exam-box\">Content: 200px | Border-box: 240px</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".exam-box",
            "description": "Structure or style constraint verified for Box Dimension Numerical Practice & Debugging."
          },
          "solutionSnippet": ".exam-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #2451e6;\n  margin: 10px;\n}\n/* Visible width = 200 + 30 + 10 = 240px; footprint with margin = 260px */"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Box Dimension Numerical Practice & Debugging` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Box Dimension Numerical Practice & Debugging` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".exam-box",
          "description": "Rendered output includes a valid target element for Box Dimension Numerical Practice & Debugging."
        },
        {
          "kind": "dom-exists",
          "selector": ".exam-box",
          "description": "Structure or style constraint verified for Box Dimension Numerical Practice & Debugging."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"exam-box\">Content: 200px | Border-box: 240px</div>",
        "css": ".exam-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 15px;\n  border: 5px solid #2451e6;\n  margin: 10px;\n}\n/* Visible width = 200 + 30 + 10 = 240px; footprint with margin = 260px */",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Box Dimension Numerical Practice & Debugging and state its primary syntax or role.",
          "modelAnswer": "Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`."
        },
        {
          "marks": 5,
          "question": "Explain why Box Dimension Numerical Practice & Debugging exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Prepares directly for numerical exam questions cleanly. Example: `.exam-box {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Box Dimension Numerical Practice & Debugging` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Box Dimension Numerical Practice & Debugging in one sentence?",
          "answer": "Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`."
        },
        {
          "question": "What common bug happens with Box Dimension Numerical Practice & Debugging and how do you fix it?",
          "answer": "Forgets adding both left & right padding and borders."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`.",
        "Why: Prepares directly for numerical exam questions cleanly.",
        "Watch out: Forgets adding both left & right padding and borders."
      ],
      "keySyntax": [
        ".exam-box {",
        "box-sizing: content-box;",
        "width: 200px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Box Dimension Numerical Practice & Debugging.",
          "answer": "Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`."
        },
        {
          "prompt": "Fix this mistake: `/* Reporting box total border-box width as 200px under content-box */`",
          "answer": "Compute side pairs cleanly (`2 * padding + 2 * border`), or inspect DevTools Box Diagram."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Box Dimension Numerical Practice & Debugging`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `bord",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Total horizontal layout footprint equals `width + padding-x + border-x` (when `content-box`) plus `margin-x`; `border-box` keeps the border-box total equal to declared `width`. (Prepares directly for numerical exam questions cleanly.)"
    }
  }
];
