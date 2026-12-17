import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m16-l01",
    "moduleId": "m16",
    "order": 1,
    "title": "Design Tokens First & Button State Architecture",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "design"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Professional component systems start from color, radius, spacing, and border custom properties—never hardcoded magic hex values repeated across 20 files.",
    "definition": "Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly.",
    "whyItExists": "Missing `disabled` or `:focus-visible` states leave buttons broken for keyboard and async submit UX.",
    "syntax": {
      "code": ":root { --accent: #2451e6; --r: 6px; }\n.wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }\n.wc-btn:hover:not(:disabled) { filter: brightness(0.9); }\n.wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
      "language": "css",
      "highlights": [
        "Design Tokens First & Button State Architecture"
      ]
    },
    "lineByLine": [
      {
        "line": ":root { --accent: #2451e6; --r: 6px; }",
        "explanation": "Executes or declares `:root { --accent: #2451e6; --r: 6px; }` as part of `Design Tokens First & Button State Architecture`."
      },
      {
        "line": ".wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }",
        "explanation": "Executes or declares `.wc-btn { background: var(--accent); color: #fff; bo` as part of `Design Tokens First & Button State Architecture`."
      },
      {
        "line": ".wc-btn:hover:not(:disabled) { filter: brightness(0.9); }",
        "explanation": "Executes or declares `.wc-btn:hover:not(:disabled) { filter: brightness(0.` as part of `Design Tokens First & Button State Architecture`."
      },
      {
        "line": ".wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
        "explanation": "Executes or declares `.wc-btn:disabled { opacity: 0.5; cursor: not-allowed` as part of `Design Tokens First & Button State Architecture`."
      }
    ],
    "whenAndWhere": [
      "Use Design Tokens First & Button State Architecture when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Design Tokens First & Button State Architecture for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Design Tokens First & Button State Architecture` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button class=\"wc-btn\">Primary Action</button> <button class=\"wc-btn\" disabled>Disabled</button>",
      "css": ":root { --accent: #2451e6; --r: 6px; }\n.wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }\n.wc-btn:hover:not(:disabled) { filter: brightness(0.9); }\n.wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Design Tokens First & Button State Architecture` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Design Tokens First & Button State Architecture",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Design Tokens First & Button State Architecture",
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
        "wrongCode": ".btn { background: #2451e6; } /* zero hover, active, focus, or disabled rules */",
        "whyItFails": "Users receive zero visual confirmation of focus or disabled states.",
        "correctedCode": "Implement complete interactive state matrix on every control."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Design Tokens First & Button State Architecture -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Design Tokens First & Button State Architecture inside the starter workspace.",
          "hints": [
            "Recall the core role of Design Tokens First & Button State Architecture: Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly.",
            "Check the syntax key tokens: Design Tokens First & Button State Architecture.",
            "Begin with: :root { --accent: #2451e6; --r: 6px; }",
            "Full working snippet:\n:root { --accent: #2451e6; --r: 6px; }\n.wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }\n.wc-btn:hover:not(:disabled) { filter: brightness(0.9); }\n.wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".wc-btn",
            "description": "Rendered output includes a valid target element for Design Tokens First & Button State Architecture."
          },
          "solutionSnippet": ":root { --accent: #2451e6; --r: 6px; }\n.wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }\n.wc-btn:hover:not(:disabled) { filter: brightness(0.9); }\n.wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Design Tokens First & Button State Architecture and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button class=\"wc-btn\">Primary Action</button> <button class=\"wc-btn\" disabled>Disabled</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".wc-btn",
            "description": "Structure or style constraint verified for Design Tokens First & Button State Architecture."
          },
          "solutionSnippet": ":root { --accent: #2451e6; --r: 6px; }\n.wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }\n.wc-btn:hover:not(:disabled) { filter: brightness(0.9); }\n.wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Design Tokens First & Button State Architecture` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Design Tokens First & Button State Architecture` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".wc-btn",
          "description": "Rendered output includes a valid target element for Design Tokens First & Button State Architecture."
        },
        {
          "kind": "dom-exists",
          "selector": ".wc-btn",
          "description": "Structure or style constraint verified for Design Tokens First & Button State Architecture."
        }
      ],
      "sampleSolution": {
        "html": "<button class=\"wc-btn\">Primary Action</button> <button class=\"wc-btn\" disabled>Disabled</button>",
        "css": ":root { --accent: #2451e6; --r: 6px; }\n.wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }\n.wc-btn:hover:not(:disabled) { filter: brightness(0.9); }\n.wc-btn:disabled { opacity: 0.5; cursor: not-allowed; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Design Tokens First & Button State Architecture and state its primary syntax or role.",
          "modelAnswer": "Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Design Tokens First & Button State Architecture exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Missing `disabled` or `:focus-visible` states leave buttons broken for keyboard and async submit UX. Example: `:root { --accent: #2451e6; --r: 6px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Design Tokens First & Button State Architecture` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Design Tokens First & Button State Architecture in one sentence?",
          "answer": "Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly."
        },
        {
          "question": "What common bug happens with Design Tokens First & Button State Architecture and how do you fix it?",
          "answer": "Users receive zero visual confirmation of focus or disabled states."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly.",
        "Why: Missing `disabled` or `:focus-visible` states leave buttons broken for keyboard and async submit UX.",
        "Watch out: Users receive zero visual confirmation of focus or disabled states."
      ],
      "keySyntax": [
        ":root { --accent: #2451e6; --r: 6px; }",
        ".wc-btn { background: var(--accent); color: #fff; border: 0; padding: 8px 16px; border-radius: var(--r); font-weight: 600; }",
        ".wc-btn:hover:not(:disabled) { filter: brightness(0.9); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Design Tokens First & Button State Architecture.",
          "answer": "Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly."
        },
        {
          "prompt": "Fix this mistake: `.btn { background: #2451e6; } /* zero hover, active, focus, or disabled rules */`",
          "answer": "Implement complete interactive state matrix on every control."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Design Tokens First & Button State Architecture`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loadin",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Tokenized buttons define all interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`) using custom properties and prevent double-submission cleanly. (Missing `disabled` or `:focus-visible` states leave buttons broken for keyboard and async submit UX.)"
    }
  },
  {
    "id": "m16-l02",
    "moduleId": "m16",
    "order": 2,
    "title": "Cards, Navbars, Sidebars, Breadcrumbs & Pagination",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l01"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "cards,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Core structural UI patterns assemble predictably from Grid/Flexbox tokens paired with semantic landmarks (`<nav aria-label=\"Breadcrumb\">`, `aria-current=\"page\"`).",
    "definition": "Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks.",
    "whyItExists": "Linear/Stripe-style fine hairline borders improve information density while keeping cognitive load minimal.",
    "syntax": {
      "code": ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }\n.crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }\n[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }",
      "language": "css",
      "highlights": [
        "Cards, Navbars, Sidebars, Breadcrumbs & Pagination"
      ]
    },
    "lineByLine": [
      {
        "line": ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }",
        "explanation": "Executes or declares `.crumbs ol { display: flex; gap: 8px; list-style: no` as part of `Cards, Navbars, Sidebars, Breadcrumbs & Pagination`."
      },
      {
        "line": ".crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }",
        "explanation": "Executes or declares `.crumbs li + li::before { content: \"/\"; margin-right` as part of `Cards, Navbars, Sidebars, Breadcrumbs & Pagination`."
      },
      {
        "line": "[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }",
        "explanation": "Executes or declares `[aria-current=\"page\"] { font-weight: 700; color: #24` as part of `Cards, Navbars, Sidebars, Breadcrumbs & Pagination`."
      }
    ],
    "whenAndWhere": [
      "Use Cards, Navbars, Sidebars, Breadcrumbs & Pagination when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Cards, Navbars, Sidebars, Breadcrumbs & Pagination for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Cards, Navbars, Sidebars, Breadcrumbs & Pagination` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<nav class=\"crumbs\" aria-label=\"Breadcrumb\"><ol><li><a href=\"#\">Home</a></li><li><a href=\"#\">CSS</a></li><li aria-current=\"page\">Components</li></ol></nav>",
      "css": ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }\n.crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }\n[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Cards, Navbars, Sidebars, Breadcrumbs & Pagination` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Cards, Navbars, Sidebars, Breadcrumbs & Pagination",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Cards, Navbars, Sidebars, Breadcrumbs & Pagination",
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
        "wrongCode": "<div class=\"crumbs\">Home &gt; CSS &gt; Components</div>",
        "whyItFails": "Lacks `<nav aria-label=\"Breadcrumb\">` and `aria-current=\"page\"` semantics.",
        "correctedCode": "Use `<nav aria-label=\"Breadcrumb\"><ol>...</ol></nav>` with `aria-current=\"page\"`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Cards, Navbars, Sidebars, Breadcrumbs & Pagination -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Cards, Navbars, Sidebars, Breadcrumbs & Pagination inside the starter workspace.",
          "hints": [
            "Recall the core role of Cards, Navbars, Sidebars, Breadcrumbs & Pagination: Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks.",
            "Check the syntax key tokens: Cards, Navbars, Sidebars, Breadcrumbs & Pagination.",
            "Begin with: .crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }",
            "Full working snippet:\n.crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }\n.crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }\n[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "nav[aria-label='Breadcrumb']",
            "description": "Rendered output includes a valid target element for Cards, Navbars, Sidebars, Breadcrumbs & Pagination."
          },
          "solutionSnippet": ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }\n.crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }\n[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Cards, Navbars, Sidebars, Breadcrumbs & Pagination and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<nav class=\"crumbs\" aria-label=\"Breadcrumb\"><ol><li><a href=\"#\">Home</a></li><li><a href=\"#\">CSS</a></li><li aria-current=\"page\">Components</li></ol></nav>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "nav[aria-label='Breadcrumb']",
            "description": "Structure or style constraint verified for Cards, Navbars, Sidebars, Breadcrumbs & Pagination."
          },
          "solutionSnippet": ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }\n.crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }\n[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Cards, Navbars, Sidebars, Breadcrumbs & Pagination` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Cards, Navbars, Sidebars, Breadcrumbs & Pagination` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "nav[aria-label='Breadcrumb']",
          "description": "Rendered output includes a valid target element for Cards, Navbars, Sidebars, Breadcrumbs & Pagination."
        },
        {
          "kind": "dom-exists",
          "selector": "nav[aria-label='Breadcrumb']",
          "description": "Structure or style constraint verified for Cards, Navbars, Sidebars, Breadcrumbs & Pagination."
        }
      ],
      "sampleSolution": {
        "html": "<nav class=\"crumbs\" aria-label=\"Breadcrumb\"><ol><li><a href=\"#\">Home</a></li><li><a href=\"#\">CSS</a></li><li aria-current=\"page\">Components</li></ol></nav>",
        "css": ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }\n.crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }\n[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Cards, Navbars, Sidebars, Breadcrumbs & Pagination and state its primary syntax or role.",
          "modelAnswer": "Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks."
        },
        {
          "marks": 5,
          "question": "Explain why Cards, Navbars, Sidebars, Breadcrumbs & Pagination exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Linear/Stripe-style fine hairline borders improve information density while keeping cognitive load minimal. Example: `.crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Cards, Navbars, Sidebars, Breadcrumbs & Pagination` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Cards, Navbars, Sidebars, Breadcrumbs & Pagination in one sentence?",
          "answer": "Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks."
        },
        {
          "question": "What common bug happens with Cards, Navbars, Sidebars, Breadcrumbs & Pagination and how do you fix it?",
          "answer": "Lacks `<nav aria-label=\"Breadcrumb\">` and `aria-current=\"page\"` semantics."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks.",
        "Why: Linear/Stripe-style fine hairline borders improve information density while keeping cognitive load minimal.",
        "Watch out: Lacks `<nav aria-label=\"Breadcrumb\">` and `aria-current=\"page\"` semantics."
      ],
      "keySyntax": [
        ".crumbs ol { display: flex; gap: 8px; list-style: none; padding: 0; font-size: 13px; }",
        ".crumbs li + li::before { content: \"/\"; margin-right: 8px; color: #64748b; }",
        "[aria-current=\"page\"] { font-weight: 700; color: #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Cards, Navbars, Sidebars, Breadcrumbs & Pagination.",
          "answer": "Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"crumbs\">Home &gt; CSS &gt; Components</div>`",
          "answer": "Use `<nav aria-label=\"Breadcrumb\"><ol>...</ol></nav>` with `aria-current=\"page\"`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Cards, Navbars, Sidebars, Breadcrumbs & Pagination`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--bord",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Semantic navigation primitives pair list/anchor landmarks with `aria-current=\"page\"` and crisp 1px borders (`--border-subtle`) over noisy shadow stacks. (Linear/Stripe-style fine hairline borders improve information density while keeping cognitive load minimal.)"
    }
  },
  {
    "id": "m16-l03",
    "moduleId": "m16",
    "order": 3,
    "title": "Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l02"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "tabs,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Interactive overlays and disclosures require keyboard (`Esc`, arrow keys) parity and live-region announcements.",
    "definition": "Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus.",
    "whyItExists": "Note security rule from Ch 19: rendering user input into `data-tip=\"${user}\"` without attribute escaping permits attribute breakout XSS!",
    "syntax": {
      "code": ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }",
      "language": "css",
      "highlights": [
        "Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts"
      ]
    },
    "lineByLine": [
      {
        "line": ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }",
        "explanation": "Executes or declares `.toast { padding: 10px 14px; border-left: 4px solid ` as part of `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts`."
      }
    ],
    "whenAndWhere": [
      "Use Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"toast\" role=\"status\">Project workspace synced cleanly.</div>",
      "css": ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts",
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
        "wrongCode": "<div class=\"tooltip\" data-tip=\"\" onmouseover=alert(1)>Hover</div>",
        "whyItFails": "Unescaped attribute interpolation lets quotes inject event attributes.",
        "correctedCode": "Set attributes cleanly via DOM `el.setAttribute('data-tip', text)` or auto-escaped React/template output."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts inside the starter workspace.",
          "hints": [
            "Recall the core role of Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts: Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus.",
            "Check the syntax key tokens: Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts.",
            "Begin with: .toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }",
            "Full working snippet:\n.toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".toast[role='status']",
            "description": "Rendered output includes a valid target element for Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts."
          },
          "solutionSnippet": ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"toast\" role=\"status\">Project workspace synced cleanly.</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".toast[role='status']",
            "description": "Structure or style constraint verified for Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts."
          },
          "solutionSnippet": ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".toast[role='status']",
          "description": "Rendered output includes a valid target element for Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts."
        },
        {
          "kind": "dom-exists",
          "selector": ".toast[role='status']",
          "description": "Structure or style constraint verified for Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"toast\" role=\"status\">Project workspace synced cleanly.</div>",
        "css": ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts and state its primary syntax or role.",
          "modelAnswer": "Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus."
        },
        {
          "marks": 5,
          "question": "Explain why Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Note security rule from Ch 19: rendering user input into `data-tip=\"${user}\"` without attribute escaping permits attribute breakout XSS! Example: `.toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts in one sentence?",
          "answer": "Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus."
        },
        {
          "question": "What common bug happens with Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts and how do you fix it?",
          "answer": "Unescaped attribute interpolation lets quotes inject event attributes."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus.",
        "Why: Note security rule from Ch 19: rendering user input into `data-tip=\"${user}\"` without attribute escaping permits attribute breakout XSS!",
        "Watch out: Unescaped attribute interpolation lets quotes inject event attributes."
      ],
      "keySyntax": [
        ".toast { padding: 10px 14px; border-left: 4px solid #15803d; background: #dcfce7; color: #14532d; border-radius: 6px; font-size: 13px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts.",
          "answer": "Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"tooltip\" data-tip=\"\" onmouseover=alert(1)>Hover</div>`",
          "answer": "Set attributes cleanly via DOM `el.setAttribute('data-tip', text)` or auto-escaped React/template output."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announc"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Tabs track `aria-selected`; accordions leverage `<details name>`; modals use `<dialog>.showModal()`; toasts announce status via `role=\"status\"` rather than trapping focus. (Note security rule from Ch 19: rendering user input into `data-tip=\"${user}\"` without attribute escaping permits attribute breakout XSS!)"
    }
  },
  {
    "id": "m16-l04",
    "moduleId": "m16",
    "order": 4,
    "title": "Skeleton Loaders, Loading States, Tables & Dashboard Shells",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l03"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "skeleton"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Asynchronous UI must render dedicated Loading, Empty, Error, and Success states rather than flashing empty boxes.",
    "definition": "Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status.",
    "whyItExists": "Prevents jarring layout jumps when Firestore queries resolve milliseconds later.",
    "syntax": {
      "code": ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }\n.skel.short { width: 55%; }",
      "language": "css",
      "highlights": [
        "Skeleton Loaders, Loading States, Tables & Dashboard Shells"
      ]
    },
    "lineByLine": [
      {
        "line": ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }",
        "explanation": "Executes or declares `.skel { height: 18px; border-radius: 4px; background` as part of `Skeleton Loaders, Loading States, Tables & Dashboard Shells`."
      },
      {
        "line": ".skel.short { width: 55%; }",
        "explanation": "Executes or declares `.skel.short { width: 55%; }` as part of `Skeleton Loaders, Loading States, Tables & Dashboard Shells`."
      }
    ],
    "whenAndWhere": [
      "Use Skeleton Loaders, Loading States, Tables & Dashboard Shells when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Skeleton Loaders, Loading States, Tables & Dashboard Shells for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Skeleton Loaders, Loading States, Tables & Dashboard Shells` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div aria-busy=\"true\" aria-label=\"Loading dashboard\"><div class=\"skel\"></div><div class=\"skel short\"></div></div>",
      "css": ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }\n.skel.short { width: 55%; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Skeleton Loaders, Loading States, Tables & Dashboard Shells` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Skeleton Loaders, Loading States, Tables & Dashboard Shells",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Skeleton Loaders, Loading States, Tables & Dashboard Shells",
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
        "wrongCode": "/* Showing blank white div while async fetch loads without height reservation */",
        "whyItFails": "Content pops in abruptly pushing buttons under user taps.",
        "correctedCode": "Render height-matched skeleton cards while `loading === true`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Skeleton Loaders, Loading States, Tables & Dashboard Shells -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Skeleton Loaders, Loading States, Tables & Dashboard Shells inside the starter workspace.",
          "hints": [
            "Recall the core role of Skeleton Loaders, Loading States, Tables & Dashboard Shells: Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status.",
            "Check the syntax key tokens: Skeleton Loaders, Loading States, Tables & Dashboard Shells.",
            "Begin with: .skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }",
            "Full working snippet:\n.skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }\n.skel.short { width: 55%; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[aria-busy='true']",
            "description": "Rendered output includes a valid target element for Skeleton Loaders, Loading States, Tables & Dashboard Shells."
          },
          "solutionSnippet": ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }\n.skel.short { width: 55%; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Skeleton Loaders, Loading States, Tables & Dashboard Shells and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div aria-busy=\"true\" aria-label=\"Loading dashboard\"><div class=\"skel\"></div><div class=\"skel short\"></div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[aria-busy='true']",
            "description": "Structure or style constraint verified for Skeleton Loaders, Loading States, Tables & Dashboard Shells."
          },
          "solutionSnippet": ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }\n.skel.short { width: 55%; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Skeleton Loaders, Loading States, Tables & Dashboard Shells` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Skeleton Loaders, Loading States, Tables & Dashboard Shells` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "[aria-busy='true']",
          "description": "Rendered output includes a valid target element for Skeleton Loaders, Loading States, Tables & Dashboard Shells."
        },
        {
          "kind": "dom-exists",
          "selector": "[aria-busy='true']",
          "description": "Structure or style constraint verified for Skeleton Loaders, Loading States, Tables & Dashboard Shells."
        }
      ],
      "sampleSolution": {
        "html": "<div aria-busy=\"true\" aria-label=\"Loading dashboard\"><div class=\"skel\"></div><div class=\"skel short\"></div></div>",
        "css": ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }\n.skel.short { width: 55%; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Skeleton Loaders, Loading States, Tables & Dashboard Shells and state its primary syntax or role.",
          "modelAnswer": "Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status."
        },
        {
          "marks": 5,
          "question": "Explain why Skeleton Loaders, Loading States, Tables & Dashboard Shells exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Prevents jarring layout jumps when Firestore queries resolve milliseconds later. Example: `.skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Skeleton Loaders, Loading States, Tables & Dashboard Shells` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Skeleton Loaders, Loading States, Tables & Dashboard Shells in one sentence?",
          "answer": "Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status."
        },
        {
          "question": "What common bug happens with Skeleton Loaders, Loading States, Tables & Dashboard Shells and how do you fix it?",
          "answer": "Content pops in abruptly pushing buttons under user taps."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status.",
        "Why: Prevents jarring layout jumps when Firestore queries resolve milliseconds later.",
        "Watch out: Content pops in abruptly pushing buttons under user taps."
      ],
      "keySyntax": [
        ".skel { height: 18px; border-radius: 4px; background: #e2e8f0; margin-bottom: 8px; }",
        ".skel.short { width: 55%; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Skeleton Loaders, Loading States, Tables & Dashboard Shells.",
          "answer": "Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status."
        },
        {
          "prompt": "Fix this mistake: `/* Showing blank white div while async fetch loads without height reservation */`",
          "answer": "Render height-matched skeleton cards while `loading === true`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Skeleton Loaders, Loading States, Tables & Dashboard Shells`?",
      "options": [
        "Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Skeleton placeholders reserve exact expected component height (zero CLS) paired with subtle muted pulse frames and `aria-busy=\"true\"` status. (Prevents jarring layout jumps when Firestore queries resolve milliseconds later.)"
    }
  },
  {
    "id": "m16-l05",
    "moduleId": "m16",
    "order": 5,
    "title": "BEM Naming & CSS File Architecture",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l04"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "bem"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Maintainable stylesheets organize rules into clean folders (`tokens/`, `reset/`, `components/`, `utilities/`) using semantic names like `.card__title--compact`.",
    "definition": "BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting.",
    "whyItExists": "Zero specificity conflicts and instant clarity over which element belongs to which module.",
    "syntax": {
      "code": ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }\n.course-card__title { font-weight: 700; margin-bottom: 4px; }\n.course-card--highlight { border-color: #2451e6; background: #ebf0fe; }",
      "language": "css",
      "highlights": [
        "BEM Naming & CSS File Architecture"
      ]
    },
    "lineByLine": [
      {
        "line": ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }",
        "explanation": "Executes or declares `.course-card { border: 1px solid #cbd5e1; padding: 1` as part of `BEM Naming & CSS File Architecture`."
      },
      {
        "line": ".course-card__title { font-weight: 700; margin-bottom: 4px; }",
        "explanation": "Executes or declares `.course-card__title { font-weight: 700; margin-botto` as part of `BEM Naming & CSS File Architecture`."
      },
      {
        "line": ".course-card--highlight { border-color: #2451e6; background: #ebf0fe; }",
        "explanation": "Executes or declares `.course-card--highlight { border-color: #2451e6; bac` as part of `BEM Naming & CSS File Architecture`."
      }
    ],
    "whenAndWhere": [
      "Use BEM Naming & CSS File Architecture when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing BEM Naming & CSS File Architecture for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `BEM Naming & CSS File Architecture` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<article class=\"course-card course-card--highlight\"><div class=\"course-card__title\">BEM Component</div><p>Flat specificity.</p></article>",
      "css": ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }\n.course-card__title { font-weight: 700; margin-bottom: 4px; }\n.course-card--highlight { border-color: #2451e6; background: #ebf0fe; }",
      "js": "",
      "description": "Modify the code tabs to observe how `BEM Naming & CSS File Architecture` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "BEM Naming & CSS File Architecture",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built BEM Naming & CSS File Architecture",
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
        "wrongCode": ".red-big-box { border: 2px solid blue; } /* naming by outdated appearance */",
        "whyItFails": "Visual class names become lies when redesigned.",
        "correctedCode": "Name classes by semantic role (`.course-card--highlight`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: BEM Naming & CSS File Architecture -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for BEM Naming & CSS File Architecture inside the starter workspace.",
          "hints": [
            "Recall the core role of BEM Naming & CSS File Architecture: BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting.",
            "Check the syntax key tokens: BEM Naming & CSS File Architecture.",
            "Begin with: .course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }",
            "Full working snippet:\n.course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }\n.course-card__title { font-weight: 700; margin-bottom: 4px; }\n.course-card--highlight { border-color: #2451e6; background: #ebf0fe; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".course-card--highlight",
            "description": "Rendered output includes a valid target element for BEM Naming & CSS File Architecture."
          },
          "solutionSnippet": ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }\n.course-card__title { font-weight: 700; margin-bottom: 4px; }\n.course-card--highlight { border-color: #2451e6; background: #ebf0fe; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for BEM Naming & CSS File Architecture and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<article class=\"course-card course-card--highlight\"><div class=\"course-card__title\">BEM Component</div><p>Flat specificity.</p></article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".course-card--highlight",
            "description": "Structure or style constraint verified for BEM Naming & CSS File Architecture."
          },
          "solutionSnippet": ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }\n.course-card__title { font-weight: 700; margin-bottom: 4px; }\n.course-card--highlight { border-color: #2451e6; background: #ebf0fe; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `BEM Naming & CSS File Architecture` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `BEM Naming & CSS File Architecture` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".course-card--highlight",
          "description": "Rendered output includes a valid target element for BEM Naming & CSS File Architecture."
        },
        {
          "kind": "dom-exists",
          "selector": ".course-card--highlight",
          "description": "Structure or style constraint verified for BEM Naming & CSS File Architecture."
        }
      ],
      "sampleSolution": {
        "html": "<article class=\"course-card course-card--highlight\"><div class=\"course-card__title\">BEM Component</div><p>Flat specificity.</p></article>",
        "css": ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }\n.course-card__title { font-weight: 700; margin-bottom: 4px; }\n.course-card--highlight { border-color: #2451e6; background: #ebf0fe; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define BEM Naming & CSS File Architecture and state its primary syntax or role.",
          "modelAnswer": "BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting."
        },
        {
          "marks": 5,
          "question": "Explain why BEM Naming & CSS File Architecture exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Zero specificity conflicts and instant clarity over which element belongs to which module. Example: `.course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `BEM Naming & CSS File Architecture` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is BEM Naming & CSS File Architecture in one sentence?",
          "answer": "BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting."
        },
        {
          "question": "What common bug happens with BEM Naming & CSS File Architecture and how do you fix it?",
          "answer": "Visual class names become lies when redesigned."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting.",
        "Why: Zero specificity conflicts and instant clarity over which element belongs to which module.",
        "Watch out: Visual class names become lies when redesigned."
      ],
      "keySyntax": [
        ".course-card { border: 1px solid #cbd5e1; padding: 14px; border-radius: 8px; }",
        ".course-card__title { font-weight: 700; margin-bottom: 4px; }",
        ".course-card--highlight { border-color: #2451e6; background: #ebf0fe; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of BEM Naming & CSS File Architecture.",
          "answer": "BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting."
        },
        {
          "prompt": "Fix this mistake: `.red-big-box { border: 2px solid blue; } /* naming by outdated appearance */`",
          "answer": "Name classes by semantic role (`.course-card--highlight`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `BEM Naming & CSS File Architecture`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: BEM (`Block__Element--Modifier`) encodes hierarchy flatly into single-class selectors (`0,1,0` specificity) rather than fragile deep nesting. (Zero specificity conflicts and instant clarity over which element belongs to which module.)"
    }
  },
  {
    "id": "m16-l06",
    "moduleId": "m16",
    "order": 6,
    "title": "Cascade Layers (`@layer`) for Clean Priority Control",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l05"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "cascade"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`@layer` replaces specificity escalation forever by defining explicit precedence tiers at the top of your stylesheet.",
    "definition": "`@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority).",
    "whyItExists": "Unlayered CSS automatically beats every `@layer`—allowing clean gradual migrations and overriding heavy third-party libraries safely.",
    "syntax": {
      "code": "@layer base, components, utilities;\n@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }\n@layer utilities { .is-cobalt { background: #2451e6; } }",
      "language": "css",
      "highlights": [
        "Cascade Layers (`@layer`) for Clean Priority Control"
      ]
    },
    "lineByLine": [
      {
        "line": "@layer base, components, utilities;",
        "explanation": "Executes or declares `@layer base, components, utilities;` as part of `Cascade Layers (`@layer`) for Clean Priority Control`."
      },
      {
        "line": "@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }",
        "explanation": "Executes or declares `@layer components { .panel .btn-primary { background` as part of `Cascade Layers (`@layer`) for Clean Priority Control`."
      },
      {
        "line": "@layer utilities { .is-cobalt { background: #2451e6; } }",
        "explanation": "Executes or declares `@layer utilities { .is-cobalt { background: #2451e6;` as part of `Cascade Layers (`@layer`) for Clean Priority Control`."
      }
    ],
    "whenAndWhere": [
      "Use Cascade Layers (`@layer`) for Clean Priority Control when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Cascade Layers (`@layer`) for Clean Priority Control for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Cascade Layers (`@layer`) for Clean Priority Control` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"panel\"><button class=\"btn-primary is-cobalt\">Utilities Layer Wins!</button></div>",
      "css": "@layer base, components, utilities;\n@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }\n@layer utilities { .is-cobalt { background: #2451e6; } }",
      "js": "",
      "description": "Modify the code tabs to observe how `Cascade Layers (`@layer`) for Clean Priority Control` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Cascade Layers (`@layer`) for Clean Priority Control",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Cascade Layers (`@layer`) for Clean Priority Control",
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
        "wrongCode": ".hidden { display: none !important; } /* required without layers */",
        "whyItFails": "Without layers, utilities need `!important` to beat component specificity.",
        "correctedCode": "Place utilities in the final `@layer utilities`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Cascade Layers (`@layer`) for Clean Priority Control -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Cascade Layers (`@layer`) for Clean Priority Control inside the starter workspace.",
          "hints": [
            "Recall the core role of Cascade Layers (`@layer`) for Clean Priority Control: `@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority).",
            "Check the syntax key tokens: Cascade Layers (`@layer`) for Clean Priority Control.",
            "Begin with: @layer base, components, utilities;",
            "Full working snippet:\n@layer base, components, utilities;\n@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }\n@layer utilities { .is-cobalt { background: #2451e6; } }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".is-cobalt",
            "description": "Rendered output includes a valid target element for Cascade Layers (`@layer`) for Clean Priority Control."
          },
          "solutionSnippet": "@layer base, components, utilities;\n@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }\n@layer utilities { .is-cobalt { background: #2451e6; } }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Cascade Layers (`@layer`) for Clean Priority Control and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"panel\"><button class=\"btn-primary is-cobalt\">Utilities Layer Wins!</button></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".is-cobalt",
            "description": "Structure or style constraint verified for Cascade Layers (`@layer`) for Clean Priority Control."
          },
          "solutionSnippet": "@layer base, components, utilities;\n@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }\n@layer utilities { .is-cobalt { background: #2451e6; } }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Cascade Layers (`@layer`) for Clean Priority Control` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Cascade Layers (`@layer`) for Clean Priority Control` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".is-cobalt",
          "description": "Rendered output includes a valid target element for Cascade Layers (`@layer`) for Clean Priority Control."
        },
        {
          "kind": "dom-exists",
          "selector": ".is-cobalt",
          "description": "Structure or style constraint verified for Cascade Layers (`@layer`) for Clean Priority Control."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"panel\"><button class=\"btn-primary is-cobalt\">Utilities Layer Wins!</button></div>",
        "css": "@layer base, components, utilities;\n@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }\n@layer utilities { .is-cobalt { background: #2451e6; } }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Cascade Layers (`@layer`) for Clean Priority Control and state its primary syntax or role.",
          "modelAnswer": "`@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority)."
        },
        {
          "marks": 5,
          "question": "Explain why Cascade Layers (`@layer`) for Clean Priority Control exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Unlayered CSS automatically beats every `@layer`—allowing clean gradual migrations and overriding heavy third-party libraries safely. Example: `@layer base, components, utilities;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Cascade Layers (`@layer`) for Clean Priority Control` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Cascade Layers (`@layer`) for Clean Priority Control in one sentence?",
          "answer": "`@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority)."
        },
        {
          "question": "What common bug happens with Cascade Layers (`@layer`) for Clean Priority Control and how do you fix it?",
          "answer": "Without layers, utilities need `!important` to beat component specificity."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority).",
        "Why: Unlayered CSS automatically beats every `@layer`—allowing clean gradual migrations and overriding heavy third-party libraries safely.",
        "Watch out: Without layers, utilities need `!important` to beat component specificity."
      ],
      "keySyntax": [
        "@layer base, components, utilities;",
        "@layer components { .panel .btn-primary { background: #64748b; color: #fff; padding: 8px 14px; } }",
        "@layer utilities { .is-cobalt { background: #2451e6; } }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Cascade Layers (`@layer`) for Clean Priority Control.",
          "answer": "`@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority)."
        },
        {
          "prompt": "Fix this mistake: `.hidden { display: none !important; } /* required without layers */`",
          "answer": "Place utilities in the final `@layer utilities`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Cascade Layers (`@layer`) for Clean Priority Control`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of sel",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `@layer reset, base, components, utilities;` guarantees rules in later layers beat earlier layers regardless of selector complexity (`!important` reverses layer priority). (Unlayered CSS automatically beats every `@layer`—allowing clean gradual migrations and overriding heavy third-party libraries safely.)"
    }
  },
  {
    "id": "m16-l07",
    "moduleId": "m16",
    "order": 7,
    "title": "Scoped CSS (`@scope`) with Lower Boundaries",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l06"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "scoped"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`@scope` isolates component styling cleanly without naming collisions or bleeding into nested sub-components.",
    "definition": "`@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries.",
    "whyItExists": "Ideal for nested widgets or rich-text embeds where child modules must keep independent styles.",
    "syntax": {
      "code": "@scope (.card) to (.nested-slot) {\n  :scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }\n  p { color: #2451e6; font-weight: 600; }\n}",
      "language": "css",
      "highlights": [
        "Scoped CSS (`@scope`) with Lower Boundaries"
      ]
    },
    "lineByLine": [
      {
        "line": "@scope (.card) to (.nested-slot) {",
        "explanation": "Executes or declares `@scope (.card) to (.nested-slot) {` as part of `Scoped CSS (`@scope`) with Lower Boundaries`."
      },
      {
        "line": ":scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }",
        "explanation": "Executes or declares `:scope { border: 1px solid #2451e6; padding: 12px; b` as part of `Scoped CSS (`@scope`) with Lower Boundaries`."
      },
      {
        "line": "p { color: #2451e6; font-weight: 600; }",
        "explanation": "Executes or declares `p { color: #2451e6; font-weight: 600; }` as part of `Scoped CSS (`@scope`) with Lower Boundaries`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Scoped CSS (`@scope`) with Lower Boundaries`."
      }
    ],
    "whenAndWhere": [
      "Use Scoped CSS (`@scope`) with Lower Boundaries when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Scoped CSS (`@scope`) with Lower Boundaries for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Scoped CSS (`@scope`) with Lower Boundaries` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card\"><p>Styled by @scope</p><div class=\"nested-slot\"><p>Excluded by lower boundary!</p></div></div>",
      "css": "@scope (.card) to (.nested-slot) {\n  :scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }\n  p { color: #2451e6; font-weight: 600; }\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Scoped CSS (`@scope`) with Lower Boundaries` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Scoped CSS (`@scope`) with Lower Boundaries",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Scoped CSS (`@scope`) with Lower Boundaries",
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
        "wrongCode": ".card p { color: blue; } /* unintentionally styles nested inner card paragraphs too */",
        "whyItFails": "Descendant selectors bleed through arbitrarily deep nested children.",
        "correctedCode": "Bound styling cleanly with `@scope (.root) to (.child-boundary)`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Scoped CSS (`@scope`) with Lower Boundaries -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Scoped CSS (`@scope`) with Lower Boundaries inside the starter workspace.",
          "hints": [
            "Recall the core role of Scoped CSS (`@scope`) with Lower Boundaries: `@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries.",
            "Check the syntax key tokens: Scoped CSS (`@scope`) with Lower Boundaries.",
            "Begin with: @scope (.card) to (.nested-slot) {",
            "Full working snippet:\n@scope (.card) to (.nested-slot) {\n  :scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }\n  p { color: #2451e6; font-weight: 600; }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".nested-slot p",
            "description": "Rendered output includes a valid target element for Scoped CSS (`@scope`) with Lower Boundaries."
          },
          "solutionSnippet": "@scope (.card) to (.nested-slot) {\n  :scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }\n  p { color: #2451e6; font-weight: 600; }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Scoped CSS (`@scope`) with Lower Boundaries and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card\"><p>Styled by @scope</p><div class=\"nested-slot\"><p>Excluded by lower boundary!</p></div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".nested-slot p",
            "description": "Structure or style constraint verified for Scoped CSS (`@scope`) with Lower Boundaries."
          },
          "solutionSnippet": "@scope (.card) to (.nested-slot) {\n  :scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }\n  p { color: #2451e6; font-weight: 600; }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Scoped CSS (`@scope`) with Lower Boundaries` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Scoped CSS (`@scope`) with Lower Boundaries` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".nested-slot p",
          "description": "Rendered output includes a valid target element for Scoped CSS (`@scope`) with Lower Boundaries."
        },
        {
          "kind": "dom-exists",
          "selector": ".nested-slot p",
          "description": "Structure or style constraint verified for Scoped CSS (`@scope`) with Lower Boundaries."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card\"><p>Styled by @scope</p><div class=\"nested-slot\"><p>Excluded by lower boundary!</p></div></div>",
        "css": "@scope (.card) to (.nested-slot) {\n  :scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }\n  p { color: #2451e6; font-weight: 600; }\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Scoped CSS (`@scope`) with Lower Boundaries and state its primary syntax or role.",
          "modelAnswer": "`@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries."
        },
        {
          "marks": 5,
          "question": "Explain why Scoped CSS (`@scope`) with Lower Boundaries exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Ideal for nested widgets or rich-text embeds where child modules must keep independent styles. Example: `@scope (.card) to (.nested-slot) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Scoped CSS (`@scope`) with Lower Boundaries` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Scoped CSS (`@scope`) with Lower Boundaries in one sentence?",
          "answer": "`@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries."
        },
        {
          "question": "What common bug happens with Scoped CSS (`@scope`) with Lower Boundaries and how do you fix it?",
          "answer": "Descendant selectors bleed through arbitrarily deep nested children."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries.",
        "Why: Ideal for nested widgets or rich-text embeds where child modules must keep independent styles.",
        "Watch out: Descendant selectors bleed through arbitrarily deep nested children."
      ],
      "keySyntax": [
        "@scope (.card) to (.nested-slot) {",
        ":scope { border: 1px solid #2451e6; padding: 12px; border-radius: 8px; }",
        "p { color: #2451e6; font-weight: 600; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Scoped CSS (`@scope`) with Lower Boundaries.",
          "answer": "`@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries."
        },
        {
          "prompt": "Fix this mistake: `.card p { color: blue; } /* unintentionally styles nested inner card paragraphs too */`",
          "answer": "Bound styling cleanly with `@scope (.root) to (.child-boundary)`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Scoped CSS (`@scope`) with Lower Boundaries`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested bou"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `@scope (.card) to (.card__slot)` applies styles inside `.card` while stopping strictly at `.card__slot` nested boundaries. (Ideal for nested widgets or rich-text embeds where child modules must keep independent styles.)"
    }
  },
  {
    "id": "m16-l08",
    "moduleId": "m16",
    "order": 8,
    "title": "Typed Variables (`@property`) & Animated Gradients",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l07"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "typed"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Normal CSS custom properties are untyped strings so browsers can't animate them smoothly—`@property` registers real types!",
    "definition": "`@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions.",
    "whyItExists": "Enables smooth conic-gradient gauges and color transitions with zero JS.",
    "syntax": {
      "code": "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }\n.hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }\n.hue-chip:hover { --hue: 165; }",
      "language": "css",
      "highlights": [
        "Typed Variables (`@property`) & Animated Gradients"
      ]
    },
    "lineByLine": [
      {
        "line": "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }",
        "explanation": "Executes or declares `@property --hue { syntax: '<number>'; inherits: fals` as part of `Typed Variables (`@property`) & Animated Gradients`."
      },
      {
        "line": ".hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }",
        "explanation": "Executes or declares `.hue-chip { padding: 10px 14px; color: #fff; border-` as part of `Typed Variables (`@property`) & Animated Gradients`."
      },
      {
        "line": ".hue-chip:hover { --hue: 165; }",
        "explanation": "Executes or declares `.hue-chip:hover { --hue: 165; }` as part of `Typed Variables (`@property`) & Animated Gradients`."
      }
    ],
    "whenAndWhere": [
      "Use Typed Variables (`@property`) & Animated Gradients when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Typed Variables (`@property`) & Animated Gradients for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Typed Variables (`@property`) & Animated Gradients` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"hue-chip\">Hover to smoothly animate typed --hue!</div>",
      "css": "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }\n.hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }\n.hue-chip:hover { --hue: 165; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Typed Variables (`@property`) & Animated Gradients` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Typed Variables (`@property`) & Animated Gradients",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Typed Variables (`@property`) & Animated Gradients",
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
        "wrongCode": ":root { --bg: linear-gradient(red, blue); } .box { transition: --bg 0.3s; }",
        "whyItFails": "Untyped variables snap abruptly at 50% instead of smoothly interpolating.",
        "correctedCode": "Register component variables cleanly with `@property`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Typed Variables (`@property`) & Animated Gradients -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Typed Variables (`@property`) & Animated Gradients inside the starter workspace.",
          "hints": [
            "Recall the core role of Typed Variables (`@property`) & Animated Gradients: `@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions.",
            "Check the syntax key tokens: Typed Variables (`@property`) & Animated Gradients.",
            "Begin with: @property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }",
            "Full working snippet:\n@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }\n.hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }\n.hue-chip:hover { --hue: 165; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".hue-chip",
            "description": "Rendered output includes a valid target element for Typed Variables (`@property`) & Animated Gradients."
          },
          "solutionSnippet": "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }\n.hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }\n.hue-chip:hover { --hue: 165; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Typed Variables (`@property`) & Animated Gradients and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"hue-chip\">Hover to smoothly animate typed --hue!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".hue-chip",
            "description": "Structure or style constraint verified for Typed Variables (`@property`) & Animated Gradients."
          },
          "solutionSnippet": "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }\n.hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }\n.hue-chip:hover { --hue: 165; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Typed Variables (`@property`) & Animated Gradients` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Typed Variables (`@property`) & Animated Gradients` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".hue-chip",
          "description": "Rendered output includes a valid target element for Typed Variables (`@property`) & Animated Gradients."
        },
        {
          "kind": "dom-exists",
          "selector": ".hue-chip",
          "description": "Structure or style constraint verified for Typed Variables (`@property`) & Animated Gradients."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"hue-chip\">Hover to smoothly animate typed --hue!</div>",
        "css": "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }\n.hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }\n.hue-chip:hover { --hue: 165; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Typed Variables (`@property`) & Animated Gradients and state its primary syntax or role.",
          "modelAnswer": "`@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions."
        },
        {
          "marks": 5,
          "question": "Explain why Typed Variables (`@property`) & Animated Gradients exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Enables smooth conic-gradient gauges and color transitions with zero JS. Example: `@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Typed Variables (`@property`) & Animated Gradients` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Typed Variables (`@property`) & Animated Gradients in one sentence?",
          "answer": "`@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions."
        },
        {
          "question": "What common bug happens with Typed Variables (`@property`) & Animated Gradients and how do you fix it?",
          "answer": "Untyped variables snap abruptly at 50% instead of smoothly interpolating."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions.",
        "Why: Enables smooth conic-gradient gauges and color transitions with zero JS.",
        "Watch out: Untyped variables snap abruptly at 50% instead of smoothly interpolating."
      ],
      "keySyntax": [
        "@property --hue { syntax: '<number>'; inherits: false; initial-value: 220; }",
        ".hue-chip { padding: 10px 14px; color: #fff; border-radius: 8px; background: hsl(var(--hue) 80% 48%); transition: --hue 400ms; }",
        ".hue-chip:hover { --hue: 165; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Typed Variables (`@property`) & Animated Gradients.",
          "answer": "`@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions."
        },
        {
          "prompt": "Fix this mistake: `:root { --bg: linear-gradient(red, blue); } .box { transition: --bg 0.3s; }`",
          "answer": "Register component variables cleanly with `@property`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Typed Variables (`@property`) & Animated Gradients`?",
      "options": [
        "`@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to int",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `@property --pct { syntax: '<percentage>'; inherits: false; initial-value: 0%; }` teaches the CSS engine how to interpolate custom properties seamlessly across `@keyframes` and transitions. (Enables smooth conic-gradient gauges and color transitions with zero JS.)"
    }
  },
  {
    "id": "m16-l09",
    "moduleId": "m16",
    "order": 9,
    "title": "Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l08"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "modern"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Modern CSS eliminates tedious theme duplication, auto-growing textarea scripts, and accordion height hacks.",
    "definition": "`light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`.",
    "whyItExists": "Dramatically cuts brittle JS measurement code while keeping `@supports` progressive fallbacks.",
    "syntax": {
      "code": ":root { color-scheme: light dark; }\n.auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }",
      "language": "css",
      "highlights": [
        "Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)"
      ]
    },
    "lineByLine": [
      {
        "line": ":root { color-scheme: light dark; }",
        "explanation": "Executes or declares `:root { color-scheme: light dark; }` as part of `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)`."
      },
      {
        "line": ".auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }",
        "explanation": "Executes or declares `.auto-area { field-sizing: content; min-height: 44px` as part of `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)`."
      }
    ],
    "whenAndWhere": [
      "Use Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<textarea class=\"auto-area\">Type multiple lines to see native field-sizing grow automatically!</textarea>",
      "css": ":root { color-scheme: light dark; }\n.auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)",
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
        "wrongCode": "/* Writing window resize + scrollHeight observers just to auto-grow a textarea */",
        "whyItFails": "Causes forced synchronous layout jank.",
        "correctedCode": "Declare `field-sizing: content` cleanly as progressive enhancement."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`): `light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`.",
            "Check the syntax key tokens: Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`).",
            "Begin with: :root { color-scheme: light dark; }",
            "Full working snippet:\n:root { color-scheme: light dark; }\n.auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".auto-area",
            "description": "Rendered output includes a valid target element for Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)."
          },
          "solutionSnippet": ":root { color-scheme: light dark; }\n.auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<textarea class=\"auto-area\">Type multiple lines to see native field-sizing grow automatically!</textarea>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".auto-area",
            "description": "Structure or style constraint verified for Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)."
          },
          "solutionSnippet": ":root { color-scheme: light dark; }\n.auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".auto-area",
          "description": "Rendered output includes a valid target element for Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".auto-area",
          "description": "Structure or style constraint verified for Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)."
        }
      ],
      "sampleSolution": {
        "html": "<textarea class=\"auto-area\">Type multiple lines to see native field-sizing grow automatically!</textarea>",
        "css": ":root { color-scheme: light dark; }\n.auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) and state its primary syntax or role.",
          "modelAnswer": "`light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`."
        },
        {
          "marks": 5,
          "question": "Explain why Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Dramatically cuts brittle JS measurement code while keeping `@supports` progressive fallbacks. Example: `:root { color-scheme: light dark; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) in one sentence?",
          "answer": "`light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`."
        },
        {
          "question": "What common bug happens with Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`) and how do you fix it?",
          "answer": "Causes forced synchronous layout jank."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`.",
        "Why: Dramatically cuts brittle JS measurement code while keeping `@supports` progressive fallbacks.",
        "Watch out: Causes forced synchronous layout jank."
      ],
      "keySyntax": [
        ":root { color-scheme: light dark; }",
        ".auto-area { field-sizing: content; min-height: 44px; max-width: 100%; padding: 8px; border: 1px solid #cbd5e1; border-radius: 6px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`).",
          "answer": "`light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`."
        },
        {
          "prompt": "Fix this mistake: `/* Writing window resize + scrollHeight observers just to auto-grow a textarea */`",
          "answer": "Declare `field-sizing: content` cleanly as progressive enhancement."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grow",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `light-dark(lightVal, darkVal)` switches colors automatically via `color-scheme`, `field-sizing: content` auto-grows inputs/textareas, and `interpolate-size: allow-keywords` animates smoothly to `height: auto`. (Dramatically cuts brittle JS measurement code while keeping `@supports` progressive fallbacks.)"
    }
  },
  {
    "id": "m16-l10",
    "moduleId": "m16",
    "order": 10,
    "title": "CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)",
    "subject": "css",
    "track": "track-b",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m16-l09"
    ],
    "bookRef": {
      "chapters": [
        19,
        20,
        21,
        22,
        57
      ],
      "pages": "144-157, 362-364"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Third-party CDN CSS frameworks carry real supply-chain risk unless pinned with Subresource Integrity (SRI) or self-hosted cleanly.",
    "definition": "Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`.",
    "whyItExists": "As shown in Ch 20.9 & Ch 28.2, compromised CDN stylesheets can trigger attribute-selector data exfiltration.",
    "syntax": {
      "code": "<!-- Safe external CSS link pattern (pinned version + SRI) -->\n<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">",
      "language": "css",
      "highlights": [
        "CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Safe external CSS link pattern (pinned version + SRI) -->",
        "explanation": "Executes or declares `<!-- Safe external CSS link pattern (pinned version ` as part of `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)`."
      },
      {
        "line": "<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">",
        "explanation": "Executes or declares `<link rel=\"stylesheet\" href=\"https://cdn.example/ui@` as part of `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)`."
      }
    ],
    "whenAndWhere": [
      "Use CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Self-host CSS tokens or enforce SRI + strict CSP <code>style-src 'self'</code>.</p>",
      "css": "<!-- Safe external CSS link pattern (pinned version + SRI) -->\n<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)",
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
        "wrongCode": "<link rel=\"stylesheet\" href=\"https://cdn.example/lib@latest/style.css\">",
        "whyItFails": "`@latest` floats mutably and unpinned CDNs can serve altered malicious selectors.",
        "correctedCode": "Pin exact version + SRI hash, or bundle locally via Vite/Lightning CSS."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57): Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`.",
            "Check the syntax key tokens: CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57).",
            "Begin with: <!-- Safe external CSS link pattern (pinned version + SRI) -->",
            "Full working snippet:\n<!-- Safe external CSS link pattern (pinned version + SRI) -->\n<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)."
          },
          "solutionSnippet": "<!-- Safe external CSS link pattern (pinned version + SRI) -->\n<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Self-host CSS tokens or enforce SRI + strict CSP <code>style-src 'self'</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)."
          },
          "solutionSnippet": "<!-- Safe external CSS link pattern (pinned version + SRI) -->\n<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Self-host CSS tokens or enforce SRI + strict CSP <code>style-src 'self'</code>.</p>",
        "css": "<!-- Safe external CSS link pattern (pinned version + SRI) -->\n<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) and state its primary syntax or role.",
          "modelAnswer": "Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "As shown in Ch 20.9 & Ch 28.2, compromised CDN stylesheets can trigger attribute-selector data exfiltration. Example: `<!-- Safe external CSS link pattern (pinned version + SRI) -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) in one sentence?",
          "answer": "Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`."
        },
        {
          "question": "What common bug happens with CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57) and how do you fix it?",
          "answer": "`@latest` floats mutably and unpinned CDNs can serve altered malicious selectors."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`.",
        "Why: As shown in Ch 20.9 & Ch 28.2, compromised CDN stylesheets can trigger attribute-selector data exfiltration.",
        "Watch out: `@latest` floats mutably and unpinned CDNs can serve altered malicious selectors."
      ],
      "keySyntax": [
        "<!-- Safe external CSS link pattern (pinned version + SRI) -->",
        "<link rel=\"stylesheet\" href=\"https://cdn.example/ui@1.2.0/core.css\" integrity=\"sha384-EXAMPLEHASH\" crossorigin=\"anonymous\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57).",
          "answer": "Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`."
        },
        {
          "prompt": "Fix this mistake: `<link rel=\"stylesheet\" href=\"https://cdn.example/lib@latest/style.css\">`",
          "answer": "Pin exact version + SRI hash, or bundle locally via Vite/Lightning CSS."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pi",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Compare Vanilla CSS tokens, Bootstrap, Tailwind CSS, and Sass by bundle/build trade-offs; self-host fonts/CSS or pin exact versions with `integrity=\"sha384-...\" crossorigin=\"anonymous\"` plus CSP `style-src`/`font-src`. (As shown in Ch 20.9 & Ch 28.2, compromised CDN stylesheets can trigger attribute-selector data exfiltration.)"
    }
  }
];
