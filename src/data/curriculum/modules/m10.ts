import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m10-l01",
    "moduleId": "m10",
    "order": 1,
    "title": "Color Formats: HEX, RGB, HSL, OKLCH & Alpha",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "color"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Digital screens mix light in sRGB channels, while modern perceptual color spaces like `oklch()` keep lightness uniform across hues.",
    "definition": "CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency.",
    "whyItExists": "Using `hsl` or `oklch` lets designers tweak hover darkness without muddy gradients.",
    "syntax": {
      "code": ".swatch-row { display: flex; gap: 8px; }\n.s1 { background: #2451e6; color: #fff; padding: 10px; }\n.s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }\n.s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }",
      "language": "css",
      "highlights": [
        "Color Formats: HEX, RGB, HSL, OKLCH & Alpha"
      ]
    },
    "lineByLine": [
      {
        "line": ".swatch-row { display: flex; gap: 8px; }",
        "explanation": "Executes or declares `.swatch-row { display: flex; gap: 8px; }` as part of `Color Formats: HEX, RGB, HSL, OKLCH & Alpha`."
      },
      {
        "line": ".s1 { background: #2451e6; color: #fff; padding: 10px; }",
        "explanation": "Executes or declares `.s1 { background: #2451e6; color: #fff; padding: 10p` as part of `Color Formats: HEX, RGB, HSL, OKLCH & Alpha`."
      },
      {
        "line": ".s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }",
        "explanation": "Executes or declares `.s2 { background: hsl(174 75% 28%); color: #fff; pad` as part of `Color Formats: HEX, RGB, HSL, OKLCH & Alpha`."
      },
      {
        "line": ".s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }",
        "explanation": "Executes or declares `.s3 { background: oklch(55% 0.19 260); color: #fff; ` as part of `Color Formats: HEX, RGB, HSL, OKLCH & Alpha`."
      }
    ],
    "whenAndWhere": [
      "Use Color Formats: HEX, RGB, HSL, OKLCH & Alpha when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Color Formats: HEX, RGB, HSL, OKLCH & Alpha for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Color Formats: HEX, RGB, HSL, OKLCH & Alpha` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"swatch-row\"><span class=\"s1\">HEX</span><span class=\"s2\">HSL</span><span class=\"s3\">OKLCH</span></div>",
      "css": ".swatch-row { display: flex; gap: 8px; }\n.s1 { background: #2451e6; color: #fff; padding: 10px; }\n.s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }\n.s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Color Formats: HEX, RGB, HSL, OKLCH & Alpha` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Color Formats: HEX, RGB, HSL, OKLCH & Alpha",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Color Formats: HEX, RGB, HSL, OKLCH & Alpha",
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
        "wrongCode": "rgba(255, 0, 0) /* missing alpha arg or outdated mixed comma syntax when unnecessary */",
        "whyItFails": "Legacy `rgba()` syntax triggers confusion alongside space-separated `/ alpha`.",
        "correctedCode": "color: rgb(36 81 230 / 0.85);"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Color Formats: HEX, RGB, HSL, OKLCH & Alpha -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Color Formats: HEX, RGB, HSL, OKLCH & Alpha inside the starter workspace.",
          "hints": [
            "Recall the core role of Color Formats: HEX, RGB, HSL, OKLCH & Alpha: CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency.",
            "Check the syntax key tokens: Color Formats: HEX, RGB, HSL, OKLCH & Alpha.",
            "Begin with: .swatch-row { display: flex; gap: 8px; }",
            "Full working snippet:\n.swatch-row { display: flex; gap: 8px; }\n.s1 { background: #2451e6; color: #fff; padding: 10px; }\n.s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }\n.s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".s3",
            "description": "Rendered output includes a valid target element for Color Formats: HEX, RGB, HSL, OKLCH & Alpha."
          },
          "solutionSnippet": ".swatch-row { display: flex; gap: 8px; }\n.s1 { background: #2451e6; color: #fff; padding: 10px; }\n.s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }\n.s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Color Formats: HEX, RGB, HSL, OKLCH & Alpha and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"swatch-row\"><span class=\"s1\">HEX</span><span class=\"s2\">HSL</span><span class=\"s3\">OKLCH</span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".s3",
            "description": "Structure or style constraint verified for Color Formats: HEX, RGB, HSL, OKLCH & Alpha."
          },
          "solutionSnippet": ".swatch-row { display: flex; gap: 8px; }\n.s1 { background: #2451e6; color: #fff; padding: 10px; }\n.s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }\n.s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Color Formats: HEX, RGB, HSL, OKLCH & Alpha` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Color Formats: HEX, RGB, HSL, OKLCH & Alpha` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".s3",
          "description": "Rendered output includes a valid target element for Color Formats: HEX, RGB, HSL, OKLCH & Alpha."
        },
        {
          "kind": "dom-exists",
          "selector": ".s3",
          "description": "Structure or style constraint verified for Color Formats: HEX, RGB, HSL, OKLCH & Alpha."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"swatch-row\"><span class=\"s1\">HEX</span><span class=\"s2\">HSL</span><span class=\"s3\">OKLCH</span></div>",
        "css": ".swatch-row { display: flex; gap: 8px; }\n.s1 { background: #2451e6; color: #fff; padding: 10px; }\n.s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }\n.s3 { background: oklch(55% 0.19 260); color: #fff; padding: 10px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Color Formats: HEX, RGB, HSL, OKLCH & Alpha and state its primary syntax or role.",
          "modelAnswer": "CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency."
        },
        {
          "marks": 5,
          "question": "Explain why Color Formats: HEX, RGB, HSL, OKLCH & Alpha exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `hsl` or `oklch` lets designers tweak hover darkness without muddy gradients. Example: `.swatch-row { display: flex; gap: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Color Formats: HEX, RGB, HSL, OKLCH & Alpha` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Color Formats: HEX, RGB, HSL, OKLCH & Alpha in one sentence?",
          "answer": "CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency."
        },
        {
          "question": "What common bug happens with Color Formats: HEX, RGB, HSL, OKLCH & Alpha and how do you fix it?",
          "answer": "Legacy `rgba()` syntax triggers confusion alongside space-separated `/ alpha`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency.",
        "Why: Using `hsl` or `oklch` lets designers tweak hover darkness without muddy gradients.",
        "Watch out: Legacy `rgba()` syntax triggers confusion alongside space-separated `/ alpha`."
      ],
      "keySyntax": [
        ".swatch-row { display: flex; gap: 8px; }",
        ".s1 { background: #2451e6; color: #fff; padding: 10px; }",
        ".s2 { background: hsl(174 75% 28%); color: #fff; padding: 10px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Color Formats: HEX, RGB, HSL, OKLCH & Alpha.",
          "answer": "CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency."
        },
        {
          "prompt": "Fix this mistake: `rgba(255, 0, 0) /* missing alpha arg or outdated mixed comma syntax when unnecessary */`",
          "answer": "color: rgb(36 81 230 / 0.85);"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Color Formats: HEX, RGB, HSL, OKLCH & Alpha`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `o",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: CSS colors express values as `#rrggbb`, `rgb(r g b / a)`, human-tunable `hsl(h s% l%)`, and perceptually uniform `oklch(L C H)` with optional slash alpha transparency. (Using `hsl` or `oklch` lets designers tweak hover darkness without muddy gradients.)"
    },
    "labId": "lab-color-contrast"
  },
  {
    "id": "m10-l02",
    "moduleId": "m10",
    "order": 2,
    "title": "Color Mixing (`color-mix()`) & `opacity` vs Alpha",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l01"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "color"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Generate tinted backgrounds right in CSS using `color-mix()` while distinguishing transparency on a color from fading whole elements.",
    "definition": "`color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children.",
    "whyItExists": "Setting `opacity: 0.5` on a card turns its text faint and unreadable too!",
    "syntax": {
      "code": ".tint-card {\n  background: color-mix(in srgb, #2451e6 12%, #ffffff);\n  color: #141413;\n  padding: 12px;\n  border-radius: 8px;\n}",
      "language": "css",
      "highlights": [
        "Color Mixing (`color-mix()`) & `opacity` vs Alpha"
      ]
    },
    "lineByLine": [
      {
        "line": ".tint-card {",
        "explanation": "Executes or declares `.tint-card {` as part of `Color Mixing (`color-mix()`) & `opacity` vs Alpha`."
      },
      {
        "line": "background: color-mix(in srgb, #2451e6 12%, #ffffff);",
        "explanation": "Executes or declares `background: color-mix(in srgb, #2451e6 12%, #ffffff)` as part of `Color Mixing (`color-mix()`) & `opacity` vs Alpha`."
      },
      {
        "line": "color: #141413;",
        "explanation": "Executes or declares `color: #141413;` as part of `Color Mixing (`color-mix()`) & `opacity` vs Alpha`."
      },
      {
        "line": "padding: 12px;",
        "explanation": "Executes or declares `padding: 12px;` as part of `Color Mixing (`color-mix()`) & `opacity` vs Alpha`."
      },
      {
        "line": "border-radius: 8px;",
        "explanation": "Executes or declares `border-radius: 8px;` as part of `Color Mixing (`color-mix()`) & `opacity` vs Alpha`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Color Mixing (`color-mix()`) & `opacity` vs Alpha`."
      }
    ],
    "whenAndWhere": [
      "Use Color Mixing (`color-mix()`) & `opacity` vs Alpha when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Color Mixing (`color-mix()`) & `opacity` vs Alpha for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Color Mixing (`color-mix()`) & `opacity` vs Alpha` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"tint-card\">Readable dark text over mixed 12% cobalt tint!</div>",
      "css": ".tint-card {\n  background: color-mix(in srgb, #2451e6 12%, #ffffff);\n  color: #141413;\n  padding: 12px;\n  border-radius: 8px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Color Mixing (`color-mix()`) & `opacity` vs Alpha` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Color Mixing (`color-mix()`) & `opacity` vs Alpha",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Color Mixing (`color-mix()`) & `opacity` vs Alpha",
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
        "wrongCode": ".overlay-card { background: black; opacity: 0.2; color: white; }",
        "whyItFails": "Text inherits 0.2 opacity too, ruining contrast.",
        "correctedCode": ".overlay-card { background: rgb(0 0 0 / 0.2); color: #141413; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Color Mixing (`color-mix()`) & `opacity` vs Alpha -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Color Mixing (`color-mix()`) & `opacity` vs Alpha inside the starter workspace.",
          "hints": [
            "Recall the core role of Color Mixing (`color-mix()`) & `opacity` vs Alpha: `color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children.",
            "Check the syntax key tokens: Color Mixing (`color-mix()`) & `opacity` vs Alpha.",
            "Begin with: .tint-card {",
            "Full working snippet:\n.tint-card {\n  background: color-mix(in srgb, #2451e6 12%, #ffffff);\n  color: #141413;\n  padding: 12px;\n  border-radius: 8px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tint-card",
            "description": "Rendered output includes a valid target element for Color Mixing (`color-mix()`) & `opacity` vs Alpha."
          },
          "solutionSnippet": ".tint-card {\n  background: color-mix(in srgb, #2451e6 12%, #ffffff);\n  color: #141413;\n  padding: 12px;\n  border-radius: 8px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Color Mixing (`color-mix()`) & `opacity` vs Alpha and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"tint-card\">Readable dark text over mixed 12% cobalt tint!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tint-card",
            "description": "Structure or style constraint verified for Color Mixing (`color-mix()`) & `opacity` vs Alpha."
          },
          "solutionSnippet": ".tint-card {\n  background: color-mix(in srgb, #2451e6 12%, #ffffff);\n  color: #141413;\n  padding: 12px;\n  border-radius: 8px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Color Mixing (`color-mix()`) & `opacity` vs Alpha` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Color Mixing (`color-mix()`) & `opacity` vs Alpha` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".tint-card",
          "description": "Rendered output includes a valid target element for Color Mixing (`color-mix()`) & `opacity` vs Alpha."
        },
        {
          "kind": "dom-exists",
          "selector": ".tint-card",
          "description": "Structure or style constraint verified for Color Mixing (`color-mix()`) & `opacity` vs Alpha."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"tint-card\">Readable dark text over mixed 12% cobalt tint!</div>",
        "css": ".tint-card {\n  background: color-mix(in srgb, #2451e6 12%, #ffffff);\n  color: #141413;\n  padding: 12px;\n  border-radius: 8px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Color Mixing (`color-mix()`) & `opacity` vs Alpha and state its primary syntax or role.",
          "modelAnswer": "`color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children."
        },
        {
          "marks": 5,
          "question": "Explain why Color Mixing (`color-mix()`) & `opacity` vs Alpha exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Setting `opacity: 0.5` on a card turns its text faint and unreadable too! Example: `.tint-card {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Color Mixing (`color-mix()`) & `opacity` vs Alpha` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Color Mixing (`color-mix()`) & `opacity` vs Alpha in one sentence?",
          "answer": "`color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children."
        },
        {
          "question": "What common bug happens with Color Mixing (`color-mix()`) & `opacity` vs Alpha and how do you fix it?",
          "answer": "Text inherits 0.2 opacity too, ruining contrast."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children.",
        "Why: Setting `opacity: 0.5` on a card turns its text faint and unreadable too!",
        "Watch out: Text inherits 0.2 opacity too, ruining contrast."
      ],
      "keySyntax": [
        ".tint-card {",
        "background: color-mix(in srgb, #2451e6 12%, #ffffff);",
        "color: #141413;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Color Mixing (`color-mix()`) & `opacity` vs Alpha.",
          "answer": "`color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children."
        },
        {
          "prompt": "Fix this mistake: `.overlay-card { background: black; opacity: 0.2; color: white; }`",
          "answer": ".overlay-card { background: rgb(0 0 0 / 0.2); color: #141413; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Color Mixing (`color-mix()`) & `opacity` vs Alpha`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer wh",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `color-mix(in srgb, var(--accent) 20%, white)` blends colors dynamically; color alpha fades only one paint layer whereas `opacity: 0.4` fades the element plus all children. (Setting `opacity: 0.5` on a card turns its text faint and unreadable too!)"
    }
  },
  {
    "id": "m10-l03",
    "moduleId": "m10",
    "order": 3,
    "title": "WCAG Color Contrast & Accessible Palettes",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l02"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "wcag"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Stylish subtle gray text becomes completely illegible on cheap monitors or sunny phone screens.",
    "definition": "WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders.",
    "whyItExists": "Color alone must never signal errors—pair red states with icons or explicit helper copy.",
    "syntax": {
      "code": ".high-contrast {\n  background: #ffffff;\n  color: #141413;\n  border: 2px solid #2451e6;\n  padding: 10px 14px;\n}",
      "language": "css",
      "highlights": [
        "WCAG Color Contrast & Accessible Palettes"
      ]
    },
    "lineByLine": [
      {
        "line": ".high-contrast {",
        "explanation": "Executes or declares `.high-contrast {` as part of `WCAG Color Contrast & Accessible Palettes`."
      },
      {
        "line": "background: #ffffff;",
        "explanation": "Executes or declares `background: #ffffff;` as part of `WCAG Color Contrast & Accessible Palettes`."
      },
      {
        "line": "color: #141413;",
        "explanation": "Executes or declares `color: #141413;` as part of `WCAG Color Contrast & Accessible Palettes`."
      },
      {
        "line": "border: 2px solid #2451e6;",
        "explanation": "Executes or declares `border: 2px solid #2451e6;` as part of `WCAG Color Contrast & Accessible Palettes`."
      },
      {
        "line": "padding: 10px 14px;",
        "explanation": "Executes or declares `padding: 10px 14px;` as part of `WCAG Color Contrast & Accessible Palettes`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `WCAG Color Contrast & Accessible Palettes`."
      }
    ],
    "whenAndWhere": [
      "Use WCAG Color Contrast & Accessible Palettes when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing WCAG Color Contrast & Accessible Palettes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `WCAG Color Contrast & Accessible Palettes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p class=\"high-contrast\">Primary ink #141413 on #ffffff delivers ~18:1 contrast.</p>",
      "css": ".high-contrast {\n  background: #ffffff;\n  color: #141413;\n  border: 2px solid #2451e6;\n  padding: 10px 14px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `WCAG Color Contrast & Accessible Palettes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "WCAG Color Contrast & Accessible Palettes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built WCAG Color Contrast & Accessible Palettes",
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
        "wrongCode": "p { color: #b5b5b5; background: #ffffff; }",
        "whyItFails": "Contrast ~2.0:1 fails WCAG AA badly.",
        "correctedCode": "p { color: #52504b; background: #ffffff; } /* > 7:1 */"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: WCAG Color Contrast & Accessible Palettes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for WCAG Color Contrast & Accessible Palettes inside the starter workspace.",
          "hints": [
            "Recall the core role of WCAG Color Contrast & Accessible Palettes: WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders.",
            "Check the syntax key tokens: WCAG Color Contrast & Accessible Palettes.",
            "Begin with: .high-contrast {",
            "Full working snippet:\n.high-contrast {\n  background: #ffffff;\n  color: #141413;\n  border: 2px solid #2451e6;\n  padding: 10px 14px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".high-contrast",
            "description": "Rendered output includes a valid target element for WCAG Color Contrast & Accessible Palettes."
          },
          "solutionSnippet": ".high-contrast {\n  background: #ffffff;\n  color: #141413;\n  border: 2px solid #2451e6;\n  padding: 10px 14px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for WCAG Color Contrast & Accessible Palettes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p class=\"high-contrast\">Primary ink #141413 on #ffffff delivers ~18:1 contrast.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".high-contrast",
            "description": "Structure or style constraint verified for WCAG Color Contrast & Accessible Palettes."
          },
          "solutionSnippet": ".high-contrast {\n  background: #ffffff;\n  color: #141413;\n  border: 2px solid #2451e6;\n  padding: 10px 14px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `WCAG Color Contrast & Accessible Palettes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `WCAG Color Contrast & Accessible Palettes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".high-contrast",
          "description": "Rendered output includes a valid target element for WCAG Color Contrast & Accessible Palettes."
        },
        {
          "kind": "dom-exists",
          "selector": ".high-contrast",
          "description": "Structure or style constraint verified for WCAG Color Contrast & Accessible Palettes."
        }
      ],
      "sampleSolution": {
        "html": "<p class=\"high-contrast\">Primary ink #141413 on #ffffff delivers ~18:1 contrast.</p>",
        "css": ".high-contrast {\n  background: #ffffff;\n  color: #141413;\n  border: 2px solid #2451e6;\n  padding: 10px 14px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define WCAG Color Contrast & Accessible Palettes and state its primary syntax or role.",
          "modelAnswer": "WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders."
        },
        {
          "marks": 5,
          "question": "Explain why WCAG Color Contrast & Accessible Palettes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Color alone must never signal errors—pair red states with icons or explicit helper copy. Example: `.high-contrast {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `WCAG Color Contrast & Accessible Palettes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is WCAG Color Contrast & Accessible Palettes in one sentence?",
          "answer": "WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders."
        },
        {
          "question": "What common bug happens with WCAG Color Contrast & Accessible Palettes and how do you fix it?",
          "answer": "Contrast ~2.0:1 fails WCAG AA badly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders.",
        "Why: Color alone must never signal errors—pair red states with icons or explicit helper copy.",
        "Watch out: Contrast ~2.0:1 fails WCAG AA badly."
      ],
      "keySyntax": [
        ".high-contrast {",
        "background: #ffffff;",
        "color: #141413;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of WCAG Color Contrast & Accessible Palettes.",
          "answer": "WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders."
        },
        {
          "prompt": "Fix this mistake: `p { color: #b5b5b5; background: #ffffff; }`",
          "answer": "p { color: #52504b; background: #ffffff; } /* > 7:1 */"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `WCAG Color Contrast & Accessible Palettes`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px"
      ],
      "correctIndex": 3,
      "explanation": "Correct: WCAG 2.2 AA mandates at least **4.5:1 contrast ratio** for normal body text and **3:1** for large text (>=18pt/24px or 14pt/18.6px bold) and UI focus borders. (Color alone must never signal errors—pair red states with icons or explicit helper copy.)"
    },
    "labId": "lab-color-contrast"
  },
  {
    "id": "m10-l04",
    "moduleId": "m10",
    "order": 4,
    "title": "Font Families, Font Stacks & Weights",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l03"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "font"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A font stack provides primary typefaces followed by reliable OS fallbacks and a generic family (`sans-serif`, `serif`, `monospace`).",
    "definition": "`font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant.",
    "whyItExists": "Omitting a trailing generic family causes browsers to fall back unexpectedly to Serif Times New Roman.",
    "syntax": {
      "code": "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }\ncode { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }",
      "language": "css",
      "highlights": [
        "Font Families, Font Stacks & Weights"
      ]
    },
    "lineByLine": [
      {
        "line": "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }",
        "explanation": "Executes or declares `body { font-family: \"Plus Jakarta Sans\", system-ui, ` as part of `Font Families, Font Stacks & Weights`."
      },
      {
        "line": "code { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }",
        "explanation": "Executes or declares `code { font-family: \"JetBrains Mono\", ui-monospace, ` as part of `Font Families, Font Stacks & Weights`."
      }
    ],
    "whenAndWhere": [
      "Use Font Families, Font Stacks & Weights when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Font Families, Font Stacks & Weights for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Font Families, Font Stacks & Weights` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Editorial sans body paired with <code>monospace code</code>.</p>",
      "css": "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }\ncode { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Font Families, Font Stacks & Weights` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Font Families, Font Stacks & Weights",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Font Families, Font Stacks & Weights",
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
        "wrongCode": "body { font-family: 'Custom Font'; }",
        "whyItFails": "No fallback stack if the custom font fails or blocks.",
        "correctedCode": "body { font-family: 'Custom Font', system-ui, sans-serif; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Font Families, Font Stacks & Weights -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Font Families, Font Stacks & Weights inside the starter workspace.",
          "hints": [
            "Recall the core role of Font Families, Font Stacks & Weights: `font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant.",
            "Check the syntax key tokens: Font Families, Font Stacks & Weights.",
            "Begin with: body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }",
            "Full working snippet:\nbody { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }\ncode { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "code",
            "description": "Rendered output includes a valid target element for Font Families, Font Stacks & Weights."
          },
          "solutionSnippet": "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }\ncode { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Font Families, Font Stacks & Weights and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Editorial sans body paired with <code>monospace code</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "code",
            "description": "Structure or style constraint verified for Font Families, Font Stacks & Weights."
          },
          "solutionSnippet": "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }\ncode { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Font Families, Font Stacks & Weights` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Font Families, Font Stacks & Weights` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "code",
          "description": "Rendered output includes a valid target element for Font Families, Font Stacks & Weights."
        },
        {
          "kind": "dom-exists",
          "selector": "code",
          "description": "Structure or style constraint verified for Font Families, Font Stacks & Weights."
        }
      ],
      "sampleSolution": {
        "html": "<p>Editorial sans body paired with <code>monospace code</code>.</p>",
        "css": "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }\ncode { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Font Families, Font Stacks & Weights and state its primary syntax or role.",
          "modelAnswer": "`font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant."
        },
        {
          "marks": 5,
          "question": "Explain why Font Families, Font Stacks & Weights exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitting a trailing generic family causes browsers to fall back unexpectedly to Serif Times New Roman. Example: `body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Font Families, Font Stacks & Weights` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Font Families, Font Stacks & Weights in one sentence?",
          "answer": "`font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant."
        },
        {
          "question": "What common bug happens with Font Families, Font Stacks & Weights and how do you fix it?",
          "answer": "No fallback stack if the custom font fails or blocks."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant.",
        "Why: Omitting a trailing generic family causes browsers to fall back unexpectedly to Serif Times New Roman.",
        "Watch out: No fallback stack if the custom font fails or blocks."
      ],
      "keySyntax": [
        "body { font-family: \"Plus Jakarta Sans\", system-ui, -apple-system, sans-serif; }",
        "code { font-family: \"JetBrains Mono\", ui-monospace, monospace; font-weight: 500; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Font Families, Font Stacks & Weights.",
          "answer": "`font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant."
        },
        {
          "prompt": "Fix this mistake: `body { font-family: 'Custom Font'; }`",
          "answer": "body { font-family: 'Custom Font', system-ui, sans-serif; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Font Families, Font Stacks & Weights`?",
      "options": [
        "`font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `font-family` resolves left-to-right from declared font faces; `font-weight` (100–900) and `font-style` (`normal`/`italic`) pick weight and slant. (Omitting a trailing generic family causes browsers to fall back unexpectedly to Serif Times New Roman.)"
    }
  },
  {
    "id": "m10-l05",
    "moduleId": "m10",
    "order": 5,
    "title": "Typography Rhythm: Line Height, Measure, Tracking & Wrap",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l04"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "typography"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Readable typography depends on comfortable line spacing (`1.5–1.65`) and bounded line widths (`55–70ch`).",
    "definition": "Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs.",
    "whyItExists": "Setting `line-height: 24px` causes `40px` headings inside child blocks to overlap lines vertically!",
    "syntax": {
      "code": ".editorial {\n  max-width: 60ch;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}\n.editorial h2 { text-wrap: balance; line-height: 1.25; }",
      "language": "css",
      "highlights": [
        "Typography Rhythm: Line Height, Measure, Tracking & Wrap"
      ]
    },
    "lineByLine": [
      {
        "line": ".editorial {",
        "explanation": "Executes or declares `.editorial {` as part of `Typography Rhythm: Line Height, Measure, Tracking & Wrap`."
      },
      {
        "line": "max-width: 60ch;",
        "explanation": "Executes or declares `max-width: 60ch;` as part of `Typography Rhythm: Line Height, Measure, Tracking & Wrap`."
      },
      {
        "line": "line-height: 1.65;",
        "explanation": "Executes or declares `line-height: 1.65;` as part of `Typography Rhythm: Line Height, Measure, Tracking & Wrap`."
      },
      {
        "line": "letter-spacing: -0.01em;",
        "explanation": "Executes or declares `letter-spacing: -0.01em;` as part of `Typography Rhythm: Line Height, Measure, Tracking & Wrap`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Typography Rhythm: Line Height, Measure, Tracking & Wrap`."
      },
      {
        "line": ".editorial h2 { text-wrap: balance; line-height: 1.25; }",
        "explanation": "Executes or declares `.editorial h2 { text-wrap: balance; line-height: 1.2` as part of `Typography Rhythm: Line Height, Measure, Tracking & Wrap`."
      }
    ],
    "whenAndWhere": [
      "Use Typography Rhythm: Line Height, Measure, Tracking & Wrap when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Typography Rhythm: Line Height, Measure, Tracking & Wrap for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Typography Rhythm: Line Height, Measure, Tracking & Wrap` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"editorial\"><h2>Balanced Multi-Word Headline Spacing</h2><p>Comfortable unitless 1.65 line-height gives clean vertical breathing room across nested elements.</p></div>",
      "css": ".editorial {\n  max-width: 60ch;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}\n.editorial h2 { text-wrap: balance; line-height: 1.25; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Typography Rhythm: Line Height, Measure, Tracking & Wrap` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Typography Rhythm: Line Height, Measure, Tracking & Wrap",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Typography Rhythm: Line Height, Measure, Tracking & Wrap",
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
        "wrongCode": "body { line-height: 22px; }",
        "whyItFails": "Children inherit exact `22px` height—larger `h1` text collides vertically.",
        "correctedCode": "body { line-height: 1.6; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Typography Rhythm: Line Height, Measure, Tracking & Wrap -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Typography Rhythm: Line Height, Measure, Tracking & Wrap inside the starter workspace.",
          "hints": [
            "Recall the core role of Typography Rhythm: Line Height, Measure, Tracking & Wrap: Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs.",
            "Check the syntax key tokens: Typography Rhythm: Line Height, Measure, Tracking & Wrap.",
            "Begin with: .editorial {",
            "Full working snippet:\n.editorial {\n  max-width: 60ch;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}\n.editorial h2 { text-wrap: balance; line-height: 1.25; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".editorial h2",
            "description": "Rendered output includes a valid target element for Typography Rhythm: Line Height, Measure, Tracking & Wrap."
          },
          "solutionSnippet": ".editorial {\n  max-width: 60ch;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}\n.editorial h2 { text-wrap: balance; line-height: 1.25; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Typography Rhythm: Line Height, Measure, Tracking & Wrap and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"editorial\"><h2>Balanced Multi-Word Headline Spacing</h2><p>Comfortable unitless 1.65 line-height gives clean vertical breathing room across nested elements.</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".editorial h2",
            "description": "Structure or style constraint verified for Typography Rhythm: Line Height, Measure, Tracking & Wrap."
          },
          "solutionSnippet": ".editorial {\n  max-width: 60ch;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}\n.editorial h2 { text-wrap: balance; line-height: 1.25; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Typography Rhythm: Line Height, Measure, Tracking & Wrap` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Typography Rhythm: Line Height, Measure, Tracking & Wrap` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".editorial h2",
          "description": "Rendered output includes a valid target element for Typography Rhythm: Line Height, Measure, Tracking & Wrap."
        },
        {
          "kind": "dom-exists",
          "selector": ".editorial h2",
          "description": "Structure or style constraint verified for Typography Rhythm: Line Height, Measure, Tracking & Wrap."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"editorial\"><h2>Balanced Multi-Word Headline Spacing</h2><p>Comfortable unitless 1.65 line-height gives clean vertical breathing room across nested elements.</p></div>",
        "css": ".editorial {\n  max-width: 60ch;\n  line-height: 1.65;\n  letter-spacing: -0.01em;\n}\n.editorial h2 { text-wrap: balance; line-height: 1.25; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Typography Rhythm: Line Height, Measure, Tracking & Wrap and state its primary syntax or role.",
          "modelAnswer": "Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs."
        },
        {
          "marks": 5,
          "question": "Explain why Typography Rhythm: Line Height, Measure, Tracking & Wrap exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Setting `line-height: 24px` causes `40px` headings inside child blocks to overlap lines vertically! Example: `.editorial {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Typography Rhythm: Line Height, Measure, Tracking & Wrap` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Typography Rhythm: Line Height, Measure, Tracking & Wrap in one sentence?",
          "answer": "Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs."
        },
        {
          "question": "What common bug happens with Typography Rhythm: Line Height, Measure, Tracking & Wrap and how do you fix it?",
          "answer": "Children inherit exact `22px` height—larger `h1` text collides vertically."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs.",
        "Why: Setting `line-height: 24px` causes `40px` headings inside child blocks to overlap lines vertically!",
        "Watch out: Children inherit exact `22px` height—larger `h1` text collides vertically."
      ],
      "keySyntax": [
        ".editorial {",
        "max-width: 60ch;",
        "line-height: 1.65;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Typography Rhythm: Line Height, Measure, Tracking & Wrap.",
          "answer": "Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs."
        },
        {
          "prompt": "Fix this mistake: `body { line-height: 22px; }`",
          "answer": "body { line-height: 1.6; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Typography Rhythm: Line Height, Measure, Tracking & Wrap`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Use **unitless `line-height`** (`1.6`) so children inherit the multiplier instead of a frozen pixel gap; add `text-wrap: balance` on headings and `pretty` on paragraphs. (Setting `line-height: 24px` causes `40px` headings inside child blocks to overlap lines vertically!)"
    },
    "labId": "lab-typography"
  },
  {
    "id": "m10-l06",
    "moduleId": "m10",
    "order": 6,
    "title": "Text Alignment, Decoration, Transform & Overflow Ellipsis",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l05"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "text"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Control alignment, underlines, uppercase labels, whitespace preservation, and single-line text truncation.",
    "definition": "`text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow.",
    "whyItExists": "Single-line truncation requires `overflow: hidden; white-space: nowrap; text-overflow: ellipsis;` together.",
    "syntax": {
      "code": ".truncate {\n  width: 220px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  border: 1px solid #cbd5e1;\n  padding: 6px;\n}",
      "language": "css",
      "highlights": [
        "Text Alignment, Decoration, Transform & Overflow Ellipsis"
      ]
    },
    "lineByLine": [
      {
        "line": ".truncate {",
        "explanation": "Executes or declares `.truncate {` as part of `Text Alignment, Decoration, Transform & Overflow Ellipsis`."
      },
      {
        "line": "width: 220px;",
        "explanation": "Executes or declares `width: 220px;` as part of `Text Alignment, Decoration, Transform & Overflow Ellipsis`."
      },
      {
        "line": "overflow: hidden;",
        "explanation": "Executes or declares `overflow: hidden;` as part of `Text Alignment, Decoration, Transform & Overflow Ellipsis`."
      },
      {
        "line": "white-space: nowrap;",
        "explanation": "Executes or declares `white-space: nowrap;` as part of `Text Alignment, Decoration, Transform & Overflow Ellipsis`."
      },
      {
        "line": "text-overflow: ellipsis;",
        "explanation": "Executes or declares `text-overflow: ellipsis;` as part of `Text Alignment, Decoration, Transform & Overflow Ellipsis`."
      },
      {
        "line": "border: 1px solid #cbd5e1;",
        "explanation": "Executes or declares `border: 1px solid #cbd5e1;` as part of `Text Alignment, Decoration, Transform & Overflow Ellipsis`."
      }
    ],
    "whenAndWhere": [
      "Use Text Alignment, Decoration, Transform & Overflow Ellipsis when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Text Alignment, Decoration, Transform & Overflow Ellipsis for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Text Alignment, Decoration, Transform & Overflow Ellipsis` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"truncate\">A very long university module title truncated cleanly</div>",
      "css": ".truncate {\n  width: 220px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  border: 1px solid #cbd5e1;\n  padding: 6px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Text Alignment, Decoration, Transform & Overflow Ellipsis` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Text Alignment, Decoration, Transform & Overflow Ellipsis",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Text Alignment, Decoration, Transform & Overflow Ellipsis",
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
        "wrongCode": ".truncate { text-overflow: ellipsis; }",
        "whyItFails": "Does nothing without `overflow: hidden` (or auto) AND `white-space: nowrap`.",
        "correctedCode": ".truncate { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Text Alignment, Decoration, Transform & Overflow Ellipsis -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Text Alignment, Decoration, Transform & Overflow Ellipsis inside the starter workspace.",
          "hints": [
            "Recall the core role of Text Alignment, Decoration, Transform & Overflow Ellipsis: `text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow.",
            "Check the syntax key tokens: Text Alignment, Decoration, Transform & Overflow Ellipsis.",
            "Begin with: .truncate {",
            "Full working snippet:\n.truncate {\n  width: 220px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  border: 1px solid #cbd5e1;\n  padding: 6px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".truncate",
            "description": "Rendered output includes a valid target element for Text Alignment, Decoration, Transform & Overflow Ellipsis."
          },
          "solutionSnippet": ".truncate {\n  width: 220px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  border: 1px solid #cbd5e1;\n  padding: 6px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Text Alignment, Decoration, Transform & Overflow Ellipsis and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"truncate\">A very long university module title truncated cleanly</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".truncate",
            "description": "Structure or style constraint verified for Text Alignment, Decoration, Transform & Overflow Ellipsis."
          },
          "solutionSnippet": ".truncate {\n  width: 220px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  border: 1px solid #cbd5e1;\n  padding: 6px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Text Alignment, Decoration, Transform & Overflow Ellipsis` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Text Alignment, Decoration, Transform & Overflow Ellipsis` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".truncate",
          "description": "Rendered output includes a valid target element for Text Alignment, Decoration, Transform & Overflow Ellipsis."
        },
        {
          "kind": "dom-exists",
          "selector": ".truncate",
          "description": "Structure or style constraint verified for Text Alignment, Decoration, Transform & Overflow Ellipsis."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"truncate\">A very long university module title truncated cleanly</div>",
        "css": ".truncate {\n  width: 220px;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  border: 1px solid #cbd5e1;\n  padding: 6px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Text Alignment, Decoration, Transform & Overflow Ellipsis and state its primary syntax or role.",
          "modelAnswer": "`text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow."
        },
        {
          "marks": 5,
          "question": "Explain why Text Alignment, Decoration, Transform & Overflow Ellipsis exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Single-line truncation requires `overflow: hidden; white-space: nowrap; text-overflow: ellipsis;` together. Example: `.truncate {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Text Alignment, Decoration, Transform & Overflow Ellipsis` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Text Alignment, Decoration, Transform & Overflow Ellipsis in one sentence?",
          "answer": "`text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow."
        },
        {
          "question": "What common bug happens with Text Alignment, Decoration, Transform & Overflow Ellipsis and how do you fix it?",
          "answer": "Does nothing without `overflow: hidden` (or auto) AND `white-space: nowrap`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow.",
        "Why: Single-line truncation requires `overflow: hidden; white-space: nowrap; text-overflow: ellipsis;` together.",
        "Watch out: Does nothing without `overflow: hidden` (or auto) AND `white-space: nowrap`."
      ],
      "keySyntax": [
        ".truncate {",
        "width: 220px;",
        "overflow: hidden;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Text Alignment, Decoration, Transform & Overflow Ellipsis.",
          "answer": "`text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow."
        },
        {
          "prompt": "Fix this mistake: `.truncate { text-overflow: ellipsis; }`",
          "answer": ".truncate { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Text Alignment, Decoration, Transform & Overflow Ellipsis`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `t",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `text-align` sets horizontal alignment (`start` adapts to RTL); `text-underline-offset` refines link underlines; `text-overflow: ellipsis` truncates clipped single-line overflow. (Single-line truncation requires `overflow: hidden; white-space: nowrap; text-overflow: ellipsis;` together.)"
    }
  },
  {
    "id": "m10-l07",
    "moduleId": "m10",
    "order": 7,
    "title": "Web Fonts, Variable Fonts & `font-display: swap`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l06"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "web"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Custom web fonts give personality, yet unoptimized font files cause invisible text flashes (FOIT) and slow LCP.",
    "definition": "`@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request.",
    "whyItExists": "Preloading primary WOFF2 weights and subsetting unused character sets shrinks font payload by >70%.",
    "syntax": {
      "code": "/* Example @font-face pattern */\n.specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }",
      "language": "css",
      "highlights": [
        "Web Fonts, Variable Fonts & `font-display: swap`"
      ]
    },
    "lineByLine": [
      {
        "line": ".specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }",
        "explanation": "Executes or declares `.specimen { font-variation-settings: \"wght\" 550; fon` as part of `Web Fonts, Variable Fonts & `font-display: swap``."
      }
    ],
    "whenAndWhere": [
      "Use Web Fonts, Variable Fonts & `font-display: swap` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Web Fonts, Variable Fonts & `font-display: swap` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Web Fonts, Variable Fonts & `font-display: swap`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p class=\"specimen\">WOFF2 + font-display: swap keeps text readable during download.</p>",
      "css": "/* Example @font-face pattern */\n.specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Web Fonts, Variable Fonts & `font-display: swap`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Web Fonts, Variable Fonts & `font-display: swap`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Web Fonts, Variable Fonts & `font-display: swap`",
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
        "wrongCode": "/* Loading 8 separate TTF font files synchronously without font-display */",
        "whyItFails": "Leaves mobile screens blank for seconds on slow 3G/4G networks.",
        "correctedCode": "Use WOFF2 + `font-display: swap` + max 2–3 weights or 1 variable font."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Web Fonts, Variable Fonts & `font-display: swap` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Web Fonts, Variable Fonts & `font-display: swap` inside the starter workspace.",
          "hints": [
            "Recall the core role of Web Fonts, Variable Fonts & `font-display: swap`: `@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request.",
            "Check the syntax key tokens: Web Fonts, Variable Fonts & `font-display: swap`.",
            "Begin with: /* Example @font-face pattern */",
            "Full working snippet:\n/* Example @font-face pattern */\n.specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".specimen",
            "description": "Rendered output includes a valid target element for Web Fonts, Variable Fonts & `font-display: swap`."
          },
          "solutionSnippet": "/* Example @font-face pattern */\n.specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Web Fonts, Variable Fonts & `font-display: swap` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p class=\"specimen\">WOFF2 + font-display: swap keeps text readable during download.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".specimen",
            "description": "Structure or style constraint verified for Web Fonts, Variable Fonts & `font-display: swap`."
          },
          "solutionSnippet": "/* Example @font-face pattern */\n.specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Web Fonts, Variable Fonts & `font-display: swap`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Web Fonts, Variable Fonts & `font-display: swap`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".specimen",
          "description": "Rendered output includes a valid target element for Web Fonts, Variable Fonts & `font-display: swap`."
        },
        {
          "kind": "dom-exists",
          "selector": ".specimen",
          "description": "Structure or style constraint verified for Web Fonts, Variable Fonts & `font-display: swap`."
        }
      ],
      "sampleSolution": {
        "html": "<p class=\"specimen\">WOFF2 + font-display: swap keeps text readable during download.</p>",
        "css": "/* Example @font-face pattern */\n.specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Web Fonts, Variable Fonts & `font-display: swap` and state its primary syntax or role.",
          "modelAnswer": "`@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request."
        },
        {
          "marks": 5,
          "question": "Explain why Web Fonts, Variable Fonts & `font-display: swap` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Preloading primary WOFF2 weights and subsetting unused character sets shrinks font payload by >70%. Example: `/* Example @font-face pattern */`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Web Fonts, Variable Fonts & `font-display: swap`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Web Fonts, Variable Fonts & `font-display: swap` in one sentence?",
          "answer": "`@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request."
        },
        {
          "question": "What common bug happens with Web Fonts, Variable Fonts & `font-display: swap` and how do you fix it?",
          "answer": "Leaves mobile screens blank for seconds on slow 3G/4G networks."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request.",
        "Why: Preloading primary WOFF2 weights and subsetting unused character sets shrinks font payload by >70%.",
        "Watch out: Leaves mobile screens blank for seconds on slow 3G/4G networks."
      ],
      "keySyntax": [
        "/* Example @font-face pattern */",
        ".specimen { font-variation-settings: \"wght\" 550; font-size: 1.25rem; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Web Fonts, Variable Fonts & `font-display: swap`.",
          "answer": "`@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request."
        },
        {
          "prompt": "Fix this mistake: `/* Loading 8 separate TTF font files synchronously without font-display */`",
          "answer": "Use WOFF2 + `font-display: swap` + max 2–3 weights or 1 variable font."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Web Fonts, Variable Fonts & `font-display: swap``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts "
      ],
      "correctIndex": 3,
      "explanation": "Correct: `@font-face` loads WOFF2 font files with `font-display: swap` so fallback text appears immediately; variable fonts pack continuous weight axes (100..900) inside one HTTP request. (Preloading primary WOFF2 weights and subsetting unused character sets shrinks font payload by >70%.)"
    }
  },
  {
    "id": "m10-l08",
    "moduleId": "m10",
    "order": 8,
    "title": "Backgrounds, Layering & `object-fit`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l07"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "backgrounds,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Backgrounds accept comma-separated image and gradient layers stacked top-to-bottom over one final `background-color`.",
    "definition": "`background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly.",
    "whyItExists": "Placing a subtle dark gradient layer above a photo guarantees crisp readable contrast on overlaid hero titles.",
    "syntax": {
      "code": ".banner {\n  padding: 24px;\n  color: #fff;\n  border-radius: 10px;\n  background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;\n}",
      "language": "css",
      "highlights": [
        "Backgrounds, Layering & `object-fit`"
      ]
    },
    "lineByLine": [
      {
        "line": ".banner {",
        "explanation": "Executes or declares `.banner {` as part of `Backgrounds, Layering & `object-fit``."
      },
      {
        "line": "padding: 24px;",
        "explanation": "Executes or declares `padding: 24px;` as part of `Backgrounds, Layering & `object-fit``."
      },
      {
        "line": "color: #fff;",
        "explanation": "Executes or declares `color: #fff;` as part of `Backgrounds, Layering & `object-fit``."
      },
      {
        "line": "border-radius: 10px;",
        "explanation": "Executes or declares `border-radius: 10px;` as part of `Backgrounds, Layering & `object-fit``."
      },
      {
        "line": "background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;",
        "explanation": "Executes or declares `background: linear-gradient(to right, rgb(20 20 19 /` as part of `Backgrounds, Layering & `object-fit``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Backgrounds, Layering & `object-fit``."
      }
    ],
    "whenAndWhere": [
      "Use Backgrounds, Layering & `object-fit` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Backgrounds, Layering & `object-fit` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Backgrounds, Layering & `object-fit`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"banner\">Layered gradient tint ensures 4.5:1 contrast.</div>",
      "css": ".banner {\n  padding: 24px;\n  color: #fff;\n  border-radius: 10px;\n  background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Backgrounds, Layering & `object-fit`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Backgrounds, Layering & `object-fit`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Backgrounds, Layering & `object-fit`",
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
        "wrongCode": "img { width: 100px; height: 100px; }",
        "whyItFails": "Stretches non-square photographs out of aspect ratio.",
        "correctedCode": "img { width: 100px; height: 100px; object-fit: cover; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Backgrounds, Layering & `object-fit` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Backgrounds, Layering & `object-fit` inside the starter workspace.",
          "hints": [
            "Recall the core role of Backgrounds, Layering & `object-fit`: `background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly.",
            "Check the syntax key tokens: Backgrounds, Layering & `object-fit`.",
            "Begin with: .banner {",
            "Full working snippet:\n.banner {\n  padding: 24px;\n  color: #fff;\n  border-radius: 10px;\n  background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".banner",
            "description": "Rendered output includes a valid target element for Backgrounds, Layering & `object-fit`."
          },
          "solutionSnippet": ".banner {\n  padding: 24px;\n  color: #fff;\n  border-radius: 10px;\n  background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Backgrounds, Layering & `object-fit` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"banner\">Layered gradient tint ensures 4.5:1 contrast.</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".banner",
            "description": "Structure or style constraint verified for Backgrounds, Layering & `object-fit`."
          },
          "solutionSnippet": ".banner {\n  padding: 24px;\n  color: #fff;\n  border-radius: 10px;\n  background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Backgrounds, Layering & `object-fit`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Backgrounds, Layering & `object-fit`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".banner",
          "description": "Rendered output includes a valid target element for Backgrounds, Layering & `object-fit`."
        },
        {
          "kind": "dom-exists",
          "selector": ".banner",
          "description": "Structure or style constraint verified for Backgrounds, Layering & `object-fit`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"banner\">Layered gradient tint ensures 4.5:1 contrast.</div>",
        "css": ".banner {\n  padding: 24px;\n  color: #fff;\n  border-radius: 10px;\n  background: linear-gradient(to right, rgb(20 20 19 / 0.85), rgb(36 81 230 / 0.7)), #141413;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Backgrounds, Layering & `object-fit` and state its primary syntax or role.",
          "modelAnswer": "`background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Backgrounds, Layering & `object-fit` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Placing a subtle dark gradient layer above a photo guarantees crisp readable contrast on overlaid hero titles. Example: `.banner {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Backgrounds, Layering & `object-fit`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Backgrounds, Layering & `object-fit` in one sentence?",
          "answer": "`background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly."
        },
        {
          "question": "What common bug happens with Backgrounds, Layering & `object-fit` and how do you fix it?",
          "answer": "Stretches non-square photographs out of aspect ratio."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly.",
        "Why: Placing a subtle dark gradient layer above a photo guarantees crisp readable contrast on overlaid hero titles.",
        "Watch out: Stretches non-square photographs out of aspect ratio."
      ],
      "keySyntax": [
        ".banner {",
        "padding: 24px;",
        "color: #fff;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Backgrounds, Layering & `object-fit`.",
          "answer": "`background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly."
        },
        {
          "prompt": "Fix this mistake: `img { width: 100px; height: 100px; }`",
          "answer": "img { width: 100px; height: 100px; object-fit: cover; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Backgrounds, Layering & `object-fit``?",
      "options": [
        "`background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `background-size: cover` scales to fill while cropping; `contain` fits completely; for content `<img>` tags, prefer `object-fit: cover` + `object-position` cleanly. (Placing a subtle dark gradient layer above a photo guarantees crisp readable contrast on overlaid hero titles.)"
    }
  },
  {
    "id": "m10-l09",
    "moduleId": "m10",
    "order": 9,
    "title": "CSS Gradients (`linear`, `radial`, `conic`, Patterns)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l08"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "CSS gradients generate crisp, infinitely sharp visual fades, progress rings, and grid patterns without external image requests.",
    "definition": "`linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation.",
    "whyItExists": "Conic gradients draw pie charts cleanly with zero SVG or Canvas overhead.",
    "syntax": {
      "code": ".ring {\n  width: 72px; height: 72px; border-radius: 50%;\n  background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);\n  display: grid; place-items: center;\n}",
      "language": "css",
      "highlights": [
        "CSS Gradients (`linear`, `radial`, `conic`, Patterns)"
      ]
    },
    "lineByLine": [
      {
        "line": ".ring {",
        "explanation": "Executes or declares `.ring {` as part of `CSS Gradients (`linear`, `radial`, `conic`, Patterns)`."
      },
      {
        "line": "width: 72px; height: 72px; border-radius: 50%;",
        "explanation": "Executes or declares `width: 72px; height: 72px; border-radius: 50%;` as part of `CSS Gradients (`linear`, `radial`, `conic`, Patterns)`."
      },
      {
        "line": "background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);",
        "explanation": "Executes or declares `background: conic-gradient(#2451e6 0 72%, #e2e8f0 72` as part of `CSS Gradients (`linear`, `radial`, `conic`, Patterns)`."
      },
      {
        "line": "display: grid; place-items: center;",
        "explanation": "Executes or declares `display: grid; place-items: center;` as part of `CSS Gradients (`linear`, `radial`, `conic`, Patterns)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `CSS Gradients (`linear`, `radial`, `conic`, Patterns)`."
      }
    ],
    "whenAndWhere": [
      "Use CSS Gradients (`linear`, `radial`, `conic`, Patterns) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Gradients (`linear`, `radial`, `conic`, Patterns) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Gradients (`linear`, `radial`, `conic`, Patterns)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"ring\"><span style=\"background:#fff;padding:6px;border-radius:50%;font-size:12px\">72%</span></div>",
      "css": ".ring {\n  width: 72px; height: 72px; border-radius: 50%;\n  background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);\n  display: grid; place-items: center;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Gradients (`linear`, `radial`, `conic`, Patterns)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Gradients (`linear`, `radial`, `conic`, Patterns)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Gradients (`linear`, `radial`, `conic`, Patterns)",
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
        "wrongCode": ".grad { background-color: linear-gradient(red, blue); }",
        "whyItFails": "Gradients are `<image>` values—`background-color` rejects them (`background-image` or `background`).",
        "correctedCode": ".grad { background-image: linear-gradient(90deg, #2451e6, #0f766e); }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Gradients (`linear`, `radial`, `conic`, Patterns) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Gradients (`linear`, `radial`, `conic`, Patterns) inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Gradients (`linear`, `radial`, `conic`, Patterns): `linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation.",
            "Check the syntax key tokens: CSS Gradients (`linear`, `radial`, `conic`, Patterns).",
            "Begin with: .ring {",
            "Full working snippet:\n.ring {\n  width: 72px; height: 72px; border-radius: 50%;\n  background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);\n  display: grid; place-items: center;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".ring",
            "description": "Rendered output includes a valid target element for CSS Gradients (`linear`, `radial`, `conic`, Patterns)."
          },
          "solutionSnippet": ".ring {\n  width: 72px; height: 72px; border-radius: 50%;\n  background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);\n  display: grid; place-items: center;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Gradients (`linear`, `radial`, `conic`, Patterns) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"ring\"><span style=\"background:#fff;padding:6px;border-radius:50%;font-size:12px\">72%</span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".ring",
            "description": "Structure or style constraint verified for CSS Gradients (`linear`, `radial`, `conic`, Patterns)."
          },
          "solutionSnippet": ".ring {\n  width: 72px; height: 72px; border-radius: 50%;\n  background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);\n  display: grid; place-items: center;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Gradients (`linear`, `radial`, `conic`, Patterns)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Gradients (`linear`, `radial`, `conic`, Patterns)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".ring",
          "description": "Rendered output includes a valid target element for CSS Gradients (`linear`, `radial`, `conic`, Patterns)."
        },
        {
          "kind": "dom-exists",
          "selector": ".ring",
          "description": "Structure or style constraint verified for CSS Gradients (`linear`, `radial`, `conic`, Patterns)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"ring\"><span style=\"background:#fff;padding:6px;border-radius:50%;font-size:12px\">72%</span></div>",
        "css": ".ring {\n  width: 72px; height: 72px; border-radius: 50%;\n  background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);\n  display: grid; place-items: center;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Gradients (`linear`, `radial`, `conic`, Patterns) and state its primary syntax or role.",
          "modelAnswer": "`linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Gradients (`linear`, `radial`, `conic`, Patterns) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Conic gradients draw pie charts cleanly with zero SVG or Canvas overhead. Example: `.ring {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Gradients (`linear`, `radial`, `conic`, Patterns)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Gradients (`linear`, `radial`, `conic`, Patterns) in one sentence?",
          "answer": "`linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation."
        },
        {
          "question": "What common bug happens with CSS Gradients (`linear`, `radial`, `conic`, Patterns) and how do you fix it?",
          "answer": "Gradients are `<image>` values—`background-color` rejects them (`background-image` or `background`)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation.",
        "Why: Conic gradients draw pie charts cleanly with zero SVG or Canvas overhead.",
        "Watch out: Gradients are `<image>` values—`background-color` rejects them (`background-image` or `background`)."
      ],
      "keySyntax": [
        ".ring {",
        "width: 72px; height: 72px; border-radius: 50%;",
        "background: conic-gradient(#2451e6 0 72%, #e2e8f0 72% 100%);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Gradients (`linear`, `radial`, `conic`, Patterns).",
          "answer": "`linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation."
        },
        {
          "prompt": "Fix this mistake: `.grad { background-color: linear-gradient(red, blue); }`",
          "answer": ".grad { background-image: linear-gradient(90deg, #2451e6, #0f766e); }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Gradients (`linear`, `radial`, `conic`, Patterns)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting ha",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `linear-gradient`, `radial-gradient`, `conic-gradient`, and `repeating-*` act as CSS `<image>` values supporting hard stops and `in oklch` interpolation. (Conic gradients draw pie charts cleanly with zero SVG or Canvas overhead.)"
    }
  },
  {
    "id": "m10-l10",
    "moduleId": "m10",
    "order": 10,
    "title": "Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l09"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "shadows"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Subtle hairline borders plus restrained elevation shadows establish clean UI hierarchy without visual mud.",
    "definition": "`box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons.",
    "whyItExists": "Huge blurry multi-layer shadows slow mobile repaints; prefer 1px hairline borders.",
    "syntax": {
      "code": ".subtle-card {\n  border: 1px solid #e4e2dc;\n  border-radius: 10px;\n  padding: 14px;\n  box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);\n}",
      "language": "css",
      "highlights": [
        "Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders"
      ]
    },
    "lineByLine": [
      {
        "line": ".subtle-card {",
        "explanation": "Executes or declares `.subtle-card {` as part of `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`."
      },
      {
        "line": "border: 1px solid #e4e2dc;",
        "explanation": "Executes or declares `border: 1px solid #e4e2dc;` as part of `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`."
      },
      {
        "line": "border-radius: 10px;",
        "explanation": "Executes or declares `border-radius: 10px;` as part of `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`."
      },
      {
        "line": "padding: 14px;",
        "explanation": "Executes or declares `padding: 14px;` as part of `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`."
      },
      {
        "line": "box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);",
        "explanation": "Executes or declares `box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);` as part of `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`."
      }
    ],
    "whenAndWhere": [
      "Use Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"subtle-card\">Restrained elevation shadow + hairline border.</div>",
      "css": ".subtle-card {\n  border: 1px solid #e4e2dc;\n  border-radius: 10px;\n  padding: 14px;\n  box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders",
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
        "wrongCode": ".card { box-shadow: 0 25px 80px rgba(0,0,0,0.45); }",
        "whyItFails": "Heavy dark shadows clutter density and degrade paint performance.",
        "correctedCode": "Use `border: 1px solid var(--border-subtle)` and low-alpha compact shadows."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders inside the starter workspace.",
          "hints": [
            "Recall the core role of Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders: `box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons.",
            "Check the syntax key tokens: Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders.",
            "Begin with: .subtle-card {",
            "Full working snippet:\n.subtle-card {\n  border: 1px solid #e4e2dc;\n  border-radius: 10px;\n  padding: 14px;\n  box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".subtle-card",
            "description": "Rendered output includes a valid target element for Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders."
          },
          "solutionSnippet": ".subtle-card {\n  border: 1px solid #e4e2dc;\n  border-radius: 10px;\n  padding: 14px;\n  box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"subtle-card\">Restrained elevation shadow + hairline border.</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".subtle-card",
            "description": "Structure or style constraint verified for Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders."
          },
          "solutionSnippet": ".subtle-card {\n  border: 1px solid #e4e2dc;\n  border-radius: 10px;\n  padding: 14px;\n  box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".subtle-card",
          "description": "Rendered output includes a valid target element for Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders."
        },
        {
          "kind": "dom-exists",
          "selector": ".subtle-card",
          "description": "Structure or style constraint verified for Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"subtle-card\">Restrained elevation shadow + hairline border.</div>",
        "css": ".subtle-card {\n  border: 1px solid #e4e2dc;\n  border-radius: 10px;\n  padding: 14px;\n  box-shadow: 0 4px 16px rgb(20 20 19 / 0.06);\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders and state its primary syntax or role.",
          "modelAnswer": "`box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons."
        },
        {
          "marks": 5,
          "question": "Explain why Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Huge blurry multi-layer shadows slow mobile repaints; prefer 1px hairline borders. Example: `.subtle-card {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders in one sentence?",
          "answer": "`box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons."
        },
        {
          "question": "What common bug happens with Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders and how do you fix it?",
          "answer": "Heavy dark shadows clutter density and degrade paint performance."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons.",
        "Why: Huge blurry multi-layer shadows slow mobile repaints; prefer 1px hairline borders.",
        "Watch out: Heavy dark shadows clutter density and degrade paint performance."
      ],
      "keySyntax": [
        ".subtle-card {",
        "border: 1px solid #e4e2dc;",
        "border-radius: 10px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders.",
          "answer": "`box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons."
        },
        {
          "prompt": "Fix this mistake: `.card { box-shadow: 0 25px 80px rgba(0,0,0,0.45); }`",
          "answer": "Use `border: 1px solid var(--border-subtle)` and low-alpha compact shadows."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha conto",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `box-shadow: x y blur spread color` frames rectangular boxes, whereas `filter: drop-shadow(...)` traces alpha contours around irregular PNG/SVG icons. (Huge blurry multi-layer shadows slow mobile repaints; prefer 1px hairline borders.)"
    }
  },
  {
    "id": "m10-l11",
    "moduleId": "m10",
    "order": 11,
    "title": "CSS Filters, Backdrop Blur & Blend Modes",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l10"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Filters adjust image brightness/grayscale or frost backgrounds cleanly when used deliberately on small surfaces.",
    "definition": "`filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers.",
    "whyItExists": "Check fallback backgrounds with `@supports not (backdrop-filter: blur(1px))` so text remains legible.",
    "syntax": {
      "code": ".pill-glass {\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(8px);\n  border: 1px solid #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 8px;\n}",
      "language": "css",
      "highlights": [
        "CSS Filters, Backdrop Blur & Blend Modes"
      ]
    },
    "lineByLine": [
      {
        "line": ".pill-glass {",
        "explanation": "Executes or declares `.pill-glass {` as part of `CSS Filters, Backdrop Blur & Blend Modes`."
      },
      {
        "line": "background: rgb(255 255 255 / 0.85);",
        "explanation": "Executes or declares `background: rgb(255 255 255 / 0.85);` as part of `CSS Filters, Backdrop Blur & Blend Modes`."
      },
      {
        "line": "backdrop-filter: blur(8px);",
        "explanation": "Executes or declares `backdrop-filter: blur(8px);` as part of `CSS Filters, Backdrop Blur & Blend Modes`."
      },
      {
        "line": "border: 1px solid #cbd5e1;",
        "explanation": "Executes or declares `border: 1px solid #cbd5e1;` as part of `CSS Filters, Backdrop Blur & Blend Modes`."
      },
      {
        "line": "padding: 10px 14px;",
        "explanation": "Executes or declares `padding: 10px 14px;` as part of `CSS Filters, Backdrop Blur & Blend Modes`."
      },
      {
        "line": "border-radius: 8px;",
        "explanation": "Executes or declares `border-radius: 8px;` as part of `CSS Filters, Backdrop Blur & Blend Modes`."
      }
    ],
    "whenAndWhere": [
      "Use CSS Filters, Backdrop Blur & Blend Modes when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Filters, Backdrop Blur & Blend Modes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Filters, Backdrop Blur & Blend Modes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"pill-glass\">High-legibility backdrop pill</div>",
      "css": ".pill-glass {\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(8px);\n  border: 1px solid #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 8px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Filters, Backdrop Blur & Blend Modes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Filters, Backdrop Blur & Blend Modes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Filters, Backdrop Blur & Blend Modes",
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
        "wrongCode": "* { backdrop-filter: blur(20px); }",
        "whyItFails": "Stacking multiple blurs kills GPU frame rates on mid-range mobile devices.",
        "correctedCode": "Restrict `backdrop-filter` to small static headers or modals."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Filters, Backdrop Blur & Blend Modes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Filters, Backdrop Blur & Blend Modes inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Filters, Backdrop Blur & Blend Modes: `filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers.",
            "Check the syntax key tokens: CSS Filters, Backdrop Blur & Blend Modes.",
            "Begin with: .pill-glass {",
            "Full working snippet:\n.pill-glass {\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(8px);\n  border: 1px solid #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 8px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".pill-glass",
            "description": "Rendered output includes a valid target element for CSS Filters, Backdrop Blur & Blend Modes."
          },
          "solutionSnippet": ".pill-glass {\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(8px);\n  border: 1px solid #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 8px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Filters, Backdrop Blur & Blend Modes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"pill-glass\">High-legibility backdrop pill</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".pill-glass",
            "description": "Structure or style constraint verified for CSS Filters, Backdrop Blur & Blend Modes."
          },
          "solutionSnippet": ".pill-glass {\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(8px);\n  border: 1px solid #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 8px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Filters, Backdrop Blur & Blend Modes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Filters, Backdrop Blur & Blend Modes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".pill-glass",
          "description": "Rendered output includes a valid target element for CSS Filters, Backdrop Blur & Blend Modes."
        },
        {
          "kind": "dom-exists",
          "selector": ".pill-glass",
          "description": "Structure or style constraint verified for CSS Filters, Backdrop Blur & Blend Modes."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"pill-glass\">High-legibility backdrop pill</div>",
        "css": ".pill-glass {\n  background: rgb(255 255 255 / 0.85);\n  backdrop-filter: blur(8px);\n  border: 1px solid #cbd5e1;\n  padding: 10px 14px;\n  border-radius: 8px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Filters, Backdrop Blur & Blend Modes and state its primary syntax or role.",
          "modelAnswer": "`filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Filters, Backdrop Blur & Blend Modes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Check fallback backgrounds with `@supports not (backdrop-filter: blur(1px))` so text remains legible. Example: `.pill-glass {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Filters, Backdrop Blur & Blend Modes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Filters, Backdrop Blur & Blend Modes in one sentence?",
          "answer": "`filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers."
        },
        {
          "question": "What common bug happens with CSS Filters, Backdrop Blur & Blend Modes and how do you fix it?",
          "answer": "Stacking multiple blurs kills GPU frame rates on mid-range mobile devices."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers.",
        "Why: Check fallback backgrounds with `@supports not (backdrop-filter: blur(1px))` so text remains legible.",
        "Watch out: Stacking multiple blurs kills GPU frame rates on mid-range mobile devices."
      ],
      "keySyntax": [
        ".pill-glass {",
        "background: rgb(255 255 255 / 0.85);",
        "backdrop-filter: blur(8px);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Filters, Backdrop Blur & Blend Modes.",
          "answer": "`filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers."
        },
        {
          "prompt": "Fix this mistake: `* { backdrop-filter: blur(20px); }`",
          "answer": "Restrict `backdrop-filter` to small static headers or modals."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Filters, Backdrop Blur & Blend Modes`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translu"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `filter` alters rendered pixels (`blur`, `grayscale`, `contrast`), `backdrop-filter` filters content behind translucent overlays, and `mix-blend-mode` composites foreground layers. (Check fallback backgrounds with `@supports not (backdrop-filter: blur(1px))` so text remains legible.)"
    }
  },
  {
    "id": "m10-l12",
    "moduleId": "m10",
    "order": 12,
    "title": "Masks & `clip-path` Shapes",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m10-l11"
    ],
    "bookRef": {
      "chapters": [
        12,
        13
      ],
      "pages": "93-107"
    },
    "tags": [
      "css",
      "masks"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`clip-path` crops geometry into polygons or circles (shrinking clickable hitboxes too), while `mask-image` fades edges smoothly.",
    "definition": "`clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency.",
    "whyItExists": "Great for soft scroll-list edge fades using `mask-image: linear-gradient(...)`.",
    "syntax": {
      "code": ".diamond {\n  width: 90px; height: 90px;\n  background: #2451e6;\n  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n  color: #fff; display: grid; place-items: center; font-size: 12px;\n}",
      "language": "css",
      "highlights": [
        "Masks & `clip-path` Shapes"
      ]
    },
    "lineByLine": [
      {
        "line": ".diamond {",
        "explanation": "Executes or declares `.diamond {` as part of `Masks & `clip-path` Shapes`."
      },
      {
        "line": "width: 90px; height: 90px;",
        "explanation": "Executes or declares `width: 90px; height: 90px;` as part of `Masks & `clip-path` Shapes`."
      },
      {
        "line": "background: #2451e6;",
        "explanation": "Executes or declares `background: #2451e6;` as part of `Masks & `clip-path` Shapes`."
      },
      {
        "line": "clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);",
        "explanation": "Executes or declares `clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50` as part of `Masks & `clip-path` Shapes`."
      },
      {
        "line": "color: #fff; display: grid; place-items: center; font-size: 12px;",
        "explanation": "Executes or declares `color: #fff; display: grid; place-items: center; fon` as part of `Masks & `clip-path` Shapes`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Masks & `clip-path` Shapes`."
      }
    ],
    "whenAndWhere": [
      "Use Masks & `clip-path` Shapes when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Masks & `clip-path` Shapes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Masks & `clip-path` Shapes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"diamond\">Clip</div>",
      "css": ".diamond {\n  width: 90px; height: 90px;\n  background: #2451e6;\n  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n  color: #fff; display: grid; place-items: center; font-size: 12px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Masks & `clip-path` Shapes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Masks & `clip-path` Shapes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Masks & `clip-path` Shapes",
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
        "wrongCode": ".btn { clip-path: inset(0 40px 0 0); } /* still expecting full button click area */",
        "whyItFails": "Elements clipped out by `clip-path` are also non-clickable outside the clipped region.",
        "correctedCode": "Use `clip-path` intentionally where hit-area and shape match."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Masks & `clip-path` Shapes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Masks & `clip-path` Shapes inside the starter workspace.",
          "hints": [
            "Recall the core role of Masks & `clip-path` Shapes: `clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency.",
            "Check the syntax key tokens: Masks & `clip-path` Shapes.",
            "Begin with: .diamond {",
            "Full working snippet:\n.diamond {\n  width: 90px; height: 90px;\n  background: #2451e6;\n  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n  color: #fff; display: grid; place-items: center; font-size: 12px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".diamond",
            "description": "Rendered output includes a valid target element for Masks & `clip-path` Shapes."
          },
          "solutionSnippet": ".diamond {\n  width: 90px; height: 90px;\n  background: #2451e6;\n  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n  color: #fff; display: grid; place-items: center; font-size: 12px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Masks & `clip-path` Shapes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"diamond\">Clip</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".diamond",
            "description": "Structure or style constraint verified for Masks & `clip-path` Shapes."
          },
          "solutionSnippet": ".diamond {\n  width: 90px; height: 90px;\n  background: #2451e6;\n  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n  color: #fff; display: grid; place-items: center; font-size: 12px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Masks & `clip-path` Shapes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Masks & `clip-path` Shapes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".diamond",
          "description": "Rendered output includes a valid target element for Masks & `clip-path` Shapes."
        },
        {
          "kind": "dom-exists",
          "selector": ".diamond",
          "description": "Structure or style constraint verified for Masks & `clip-path` Shapes."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"diamond\">Clip</div>",
        "css": ".diamond {\n  width: 90px; height: 90px;\n  background: #2451e6;\n  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n  color: #fff; display: grid; place-items: center; font-size: 12px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Masks & `clip-path` Shapes and state its primary syntax or role.",
          "modelAnswer": "`clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency."
        },
        {
          "marks": 5,
          "question": "Explain why Masks & `clip-path` Shapes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Great for soft scroll-list edge fades using `mask-image: linear-gradient(...)`. Example: `.diamond {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Masks & `clip-path` Shapes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Masks & `clip-path` Shapes in one sentence?",
          "answer": "`clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency."
        },
        {
          "question": "What common bug happens with Masks & `clip-path` Shapes and how do you fix it?",
          "answer": "Elements clipped out by `clip-path` are also non-clickable outside the clipped region."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency.",
        "Why: Great for soft scroll-list edge fades using `mask-image: linear-gradient(...)`.",
        "Watch out: Elements clipped out by `clip-path` are also non-clickable outside the clipped region."
      ],
      "keySyntax": [
        ".diamond {",
        "width: 90px; height: 90px;",
        "background: #2451e6;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Masks & `clip-path` Shapes.",
          "answer": "`clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency."
        },
        {
          "prompt": "Fix this mistake: `.btn { clip-path: inset(0 40px 0 0); } /* still expecting full button click area */`",
          "answer": "Use `clip-path` intentionally where hit-area and shape match."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Masks & `clip-path` Shapes`?",
      "options": [
        "`clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inse",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `clip-path` slices visible and pointer-interactive bounds using geometric functions (`circle()`, `polygon()`, `inset()`); `mask-image` applies alpha luminance transparency. (Great for soft scroll-list edge fades using `mask-image: linear-gradient(...)`.)"
    }
  }
];
