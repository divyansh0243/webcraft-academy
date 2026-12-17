import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m08-l01",
    "moduleId": "m08",
    "order": 1,
    "title": "Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "universal"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Basic selectors match nodes by wildcard, HTML tag, reusable class token, or unique document ID.",
    "definition": "`*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations.",
    "whyItExists": "Styling via classes keeps specificity uniform (`0,1,0`) and components reusable.",
    "syntax": {
      "code": ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.card.featured { border-color: #2451e6; }",
      "language": "css",
      "highlights": [
        "Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping"
      ]
    },
    "lineByLine": [
      {
        "line": ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }",
        "explanation": "Executes or declares `.card, .panel { border: 1px solid #cbd5e1; padding: ` as part of `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping`."
      },
      {
        "line": ".card.featured { border-color: #2451e6; }",
        "explanation": "Executes or declares `.card.featured { border-color: #2451e6; }` as part of `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping`."
      }
    ],
    "whenAndWhere": [
      "Use Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card featured\">Featured Card (compound .card.featured)</div>",
      "css": ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.card.featured { border-color: #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping",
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
        "wrongCode": "#card1, #card2, #card3 { border: 1px solid #ccc; }",
        "whyItFails": "Duplicating styles across IDs increases specificity and prevents clean reuse.",
        "correctedCode": ".card { border: 1px solid #ccc; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping inside the starter workspace.",
          "hints": [
            "Recall the core role of Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping: `*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations.",
            "Check the syntax key tokens: Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping.",
            "Begin with: .card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }",
            "Full working snippet:\n.card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.card.featured { border-color: #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card.featured",
            "description": "Rendered output includes a valid target element for Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping."
          },
          "solutionSnippet": ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.card.featured { border-color: #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card featured\">Featured Card (compound .card.featured)</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card.featured",
            "description": "Structure or style constraint verified for Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping."
          },
          "solutionSnippet": ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.card.featured { border-color: #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".card.featured",
          "description": "Rendered output includes a valid target element for Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping."
        },
        {
          "kind": "dom-exists",
          "selector": ".card.featured",
          "description": "Structure or style constraint verified for Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card featured\">Featured Card (compound .card.featured)</div>",
        "css": ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }\n.card.featured { border-color: #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping and state its primary syntax or role.",
          "modelAnswer": "`*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations."
        },
        {
          "marks": 5,
          "question": "Explain why Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Styling via classes keeps specificity uniform (`0,1,0`) and components reusable. Example: `.card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping in one sentence?",
          "answer": "`*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations."
        },
        {
          "question": "What common bug happens with Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping and how do you fix it?",
          "answer": "Duplicating styles across IDs increases specificity and prevents clean reuse."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations.",
        "Why: Styling via classes keeps specificity uniform (`0,1,0`) and components reusable.",
        "Watch out: Duplicating styles across IDs increases specificity and prevents clean reuse."
      ],
      "keySyntax": [
        ".card, .panel { border: 1px solid #cbd5e1; padding: 12px; border-radius: 8px; }",
        ".card.featured { border-color: #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping.",
          "answer": "`*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations."
        },
        {
          "prompt": "Fix this mistake: `#card1, #card2, #card3 { border: 1px solid #ccc; }`",
          "answer": ".card { border: 1px solid #ccc; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `*` matches all elements; tag selectors match element names; `.class` matches reusable class tokens; `#id` targets one unique node; comma-separated lists apply shared declarations. (Styling via classes keeps specificity uniform (`0,1,0`) and components reusable.)"
    },
    "labId": "lab-selector-playground"
  },
  {
    "id": "m08-l02",
    "moduleId": "m08",
    "order": 2,
    "title": "Combinators (` `, `>`, `+`, `~`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l01"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "combinators"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combinators express DOM tree relationships between selectors: any descendant, direct child, immediate next sibling, or general following siblings.",
    "definition": "Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`).",
    "whyItExists": "`> * + *` (lobotomized owl) adds clean vertical rhythm between adjacent children without trailing margins.",
    "syntax": {
      "code": ".stack > h2 + p { color: #2451e6; font-weight: 600; }\n.stack > p ~ p { color: #475569; }",
      "language": "css",
      "highlights": [
        "Combinators (` `, `>`, `+`, `~`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".stack > h2 + p { color: #2451e6; font-weight: 600; }",
        "explanation": "Executes or declares `.stack > h2 + p { color: #2451e6; font-weight: 600; ` as part of `Combinators (` `, `>`, `+`, `~`)`."
      },
      {
        "line": ".stack > p ~ p { color: #475569; }",
        "explanation": "Executes or declares `.stack > p ~ p { color: #475569; }` as part of `Combinators (` `, `>`, `+`, `~`)`."
      }
    ],
    "whenAndWhere": [
      "Use Combinators (` `, `>`, `+`, `~`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Combinators (` `, `>`, `+`, `~`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Combinators (` `, `>`, `+`, `~`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"stack\"><h2>Heading</h2><p>Immediately after h2 (+)</p><p>Later sibling (~)</p></div>",
      "css": ".stack > h2 + p { color: #2451e6; font-weight: 600; }\n.stack > p ~ p { color: #475569; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Combinators (` `, `>`, `+`, `~`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Combinators (` `, `>`, `+`, `~`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Combinators (` `, `>`, `+`, `~`)",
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
        "wrongCode": ".nav a { display: inline; } /* inadvertently styles nested sub-menu links too */",
        "whyItFails": "Descendant combinator reaches arbitrarily deep into nested menus.",
        "correctedCode": ".nav > ul > li > a { display: inline-flex; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Combinators (` `, `>`, `+`, `~`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Combinators (` `, `>`, `+`, `~`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Combinators (` `, `>`, `+`, `~`): Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`).",
            "Check the syntax key tokens: Combinators (` `, `>`, `+`, `~`).",
            "Begin with: .stack > h2 + p { color: #2451e6; font-weight: 600; }",
            "Full working snippet:\n.stack > h2 + p { color: #2451e6; font-weight: 600; }\n.stack > p ~ p { color: #475569; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".stack > h2 + p",
            "description": "Rendered output includes a valid target element for Combinators (` `, `>`, `+`, `~`)."
          },
          "solutionSnippet": ".stack > h2 + p { color: #2451e6; font-weight: 600; }\n.stack > p ~ p { color: #475569; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Combinators (` `, `>`, `+`, `~`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"stack\"><h2>Heading</h2><p>Immediately after h2 (+)</p><p>Later sibling (~)</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".stack > h2 + p",
            "description": "Structure or style constraint verified for Combinators (` `, `>`, `+`, `~`)."
          },
          "solutionSnippet": ".stack > h2 + p { color: #2451e6; font-weight: 600; }\n.stack > p ~ p { color: #475569; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Combinators (` `, `>`, `+`, `~`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Combinators (` `, `>`, `+`, `~`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".stack > h2 + p",
          "description": "Rendered output includes a valid target element for Combinators (` `, `>`, `+`, `~`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".stack > h2 + p",
          "description": "Structure or style constraint verified for Combinators (` `, `>`, `+`, `~`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"stack\"><h2>Heading</h2><p>Immediately after h2 (+)</p><p>Later sibling (~)</p></div>",
        "css": ".stack > h2 + p { color: #2451e6; font-weight: 600; }\n.stack > p ~ p { color: #475569; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Combinators (` `, `>`, `+`, `~`) and state its primary syntax or role.",
          "modelAnswer": "Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`)."
        },
        {
          "marks": 5,
          "question": "Explain why Combinators (` `, `>`, `+`, `~`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`> * + *` (lobotomized owl) adds clean vertical rhythm between adjacent children without trailing margins. Example: `.stack > h2 + p { color: #2451e6; font-weight: 600; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Combinators (` `, `>`, `+`, `~`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Combinators (` `, `>`, `+`, `~`) in one sentence?",
          "answer": "Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`)."
        },
        {
          "question": "What common bug happens with Combinators (` `, `>`, `+`, `~`) and how do you fix it?",
          "answer": "Descendant combinator reaches arbitrarily deep into nested menus."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`).",
        "Why: `> * + *` (lobotomized owl) adds clean vertical rhythm between adjacent children without trailing margins.",
        "Watch out: Descendant combinator reaches arbitrarily deep into nested menus."
      ],
      "keySyntax": [
        ".stack > h2 + p { color: #2451e6; font-weight: 600; }",
        ".stack > p ~ p { color: #475569; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Combinators (` `, `>`, `+`, `~`).",
          "answer": "Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`)."
        },
        {
          "prompt": "Fix this mistake: `.nav a { display: inline; } /* inadvertently styles nested sub-menu links too */`",
          "answer": ".nav > ul > li > a { display: inline-flex; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Combinators (` `, `>`, `+`, `~`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element si",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Space matches arbitrary descendants (`A B`), `>` matches direct children (`A > B`), `+` matches the next element sibling (`A + B`), and `~` matches all subsequent siblings sharing a parent (`A ~ B`). (`> * + *` (lobotomized owl) adds clean vertical rhythm between adjacent children without trailing margins.)"
    },
    "labId": "lab-selector-playground"
  },
  {
    "id": "m08-l03",
    "moduleId": "m08",
    "order": 3,
    "title": "Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l02"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "attribute"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Select links, file types, or data-state hooks straight from HTML attributes without inventing extra utility classes.",
    "definition": "Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`.",
    "whyItExists": "Automatically badge external HTTPS links or downloadable PDFs cleanly via attribute selectors.",
    "syntax": {
      "code": "a[href^=\"https\"]::after { content: \" ↗\"; }\ninput[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }",
      "language": "css",
      "highlights": [
        "Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)"
      ]
    },
    "lineByLine": [
      {
        "line": "a[href^=\"https\"]::after { content: \" ↗\"; }",
        "explanation": "Executes or declares `a[href^=\"https\"]::after { content: \" ↗\"; }` as part of `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)`."
      },
      {
        "line": "input[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }",
        "explanation": "Executes or declares `input[type=\"email\"] { border: 1px solid #2451e6; pad` as part of `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)`."
      }
    ],
    "whenAndWhere": [
      "Use Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<a href=\"https://developer.mozilla.org\">MDN</a> · <input type=\"email\" value=\"student@edu.in\">",
      "css": "a[href^=\"https\"]::after { content: \" ↗\"; }\ninput[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)",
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
        "wrongCode": "[data-secret=\"api_key_here\"] { border: 1px solid red; }",
        "whyItFails": "CSS injection can use `[value^=\"a\"] { background: url(...); }` to brute-force secret tokens in attributes!",
        "correctedCode": "Never store sensitive tokens in DOM attributes or hidden inputs."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`): Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`.",
            "Check the syntax key tokens: Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`).",
            "Begin with: a[href^=\"https\"]::after { content: \" ↗\"; }",
            "Full working snippet:\na[href^=\"https\"]::after { content: \" ↗\"; }\ninput[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a[href^='https']",
            "description": "Rendered output includes a valid target element for Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)."
          },
          "solutionSnippet": "a[href^=\"https\"]::after { content: \" ↗\"; }\ninput[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<a href=\"https://developer.mozilla.org\">MDN</a> · <input type=\"email\" value=\"student@edu.in\">"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a[href^='https']",
            "description": "Structure or style constraint verified for Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)."
          },
          "solutionSnippet": "a[href^=\"https\"]::after { content: \" ↗\"; }\ninput[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "a[href^='https']",
          "description": "Rendered output includes a valid target element for Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)."
        },
        {
          "kind": "dom-exists",
          "selector": "a[href^='https']",
          "description": "Structure or style constraint verified for Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)."
        }
      ],
      "sampleSolution": {
        "html": "<a href=\"https://developer.mozilla.org\">MDN</a> · <input type=\"email\" value=\"student@edu.in\">",
        "css": "a[href^=\"https\"]::after { content: \" ↗\"; }\ninput[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) and state its primary syntax or role.",
          "modelAnswer": "Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`."
        },
        {
          "marks": 5,
          "question": "Explain why Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Automatically badge external HTTPS links or downloadable PDFs cleanly via attribute selectors. Example: `a[href^=\"https\"]::after { content: \" ↗\"; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) in one sentence?",
          "answer": "Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`."
        },
        {
          "question": "What common bug happens with Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`) and how do you fix it?",
          "answer": "CSS injection can use `[value^=\"a\"] { background: url(...); }` to brute-force secret tokens in attributes!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`.",
        "Why: Automatically badge external HTTPS links or downloadable PDFs cleanly via attribute selectors.",
        "Watch out: CSS injection can use `[value^=\"a\"] { background: url(...); }` to brute-force secret tokens in attributes!"
      ],
      "keySyntax": [
        "a[href^=\"https\"]::after { content: \" ↗\"; }",
        "input[type=\"email\"] { border: 1px solid #2451e6; padding: 6px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`).",
          "answer": "Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`."
        },
        {
          "prompt": "Fix this mistake: `[data-secret=\"api_key_here\"] { border: 1px solid red; }`",
          "answer": "Never store sensitive tokens in DOM attributes or hidden inputs."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[h"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Attribute selectors match presence `[disabled]`, exact match `[type=\"email\"]`, prefix `[href^=\"https\"]`, suffix `[href$=\".pdf\"]`, or substring `[href*=\"lab\"]`. (Automatically badge external HTTPS links or downloadable PDFs cleanly via attribute selectors.)"
    }
  },
  {
    "id": "m08-l04",
    "moduleId": "m08",
    "order": 4,
    "title": "Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l03"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "interactive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "State pseudo-classes style buttons and links dynamically as pointers hover, press, or keyboards navigate (remember LVFHA order!).",
    "definition": "`:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order.",
    "whyItExists": "Putting `:visited` or `:hover` after `:active` masks pressed visual feedback.",
    "syntax": {
      "code": ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }\n.nav-btn:hover { background: #1c41bf; }\n.nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }",
      "language": "css",
      "highlights": [
        "Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }",
        "explanation": "Executes or declares `.nav-btn { background: #2451e6; color: #fff; padding` as part of `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)`."
      },
      {
        "line": ".nav-btn:hover { background: #1c41bf; }",
        "explanation": "Executes or declares `.nav-btn:hover { background: #1c41bf; }` as part of `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)`."
      },
      {
        "line": ".nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }",
        "explanation": "Executes or declares `.nav-btn:focus-visible { outline: 3px solid #141413;` as part of `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)`."
      }
    ],
    "whenAndWhere": [
      "Use Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<a href=\"#\" class=\"nav-btn\">Focus or Hover Me</a>",
      "css": ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }\n.nav-btn:hover { background: #1c41bf; }\n.nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)",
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
        "wrongCode": "button:focus { outline: none; }",
        "whyItFails": "Hides keyboard location for motor-impaired and non-mouse users.",
        "correctedCode": "button:focus-visible { outline: 2px solid #2451e6; outline-offset: 2px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`): `:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order.",
            "Check the syntax key tokens: Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`).",
            "Begin with: .nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }",
            "Full working snippet:\n.nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }\n.nav-btn:hover { background: #1c41bf; }\n.nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".nav-btn",
            "description": "Rendered output includes a valid target element for Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)."
          },
          "solutionSnippet": ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }\n.nav-btn:hover { background: #1c41bf; }\n.nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<a href=\"#\" class=\"nav-btn\">Focus or Hover Me</a>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".nav-btn",
            "description": "Structure or style constraint verified for Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)."
          },
          "solutionSnippet": ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }\n.nav-btn:hover { background: #1c41bf; }\n.nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".nav-btn",
          "description": "Rendered output includes a valid target element for Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".nav-btn",
          "description": "Structure or style constraint verified for Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)."
        }
      ],
      "sampleSolution": {
        "html": "<a href=\"#\" class=\"nav-btn\">Focus or Hover Me</a>",
        "css": ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }\n.nav-btn:hover { background: #1c41bf; }\n.nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) and state its primary syntax or role.",
          "modelAnswer": "`:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order."
        },
        {
          "marks": 5,
          "question": "Explain why Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Putting `:visited` or `:hover` after `:active` masks pressed visual feedback. Example: `.nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) in one sentence?",
          "answer": "`:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order."
        },
        {
          "question": "What common bug happens with Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`) and how do you fix it?",
          "answer": "Hides keyboard location for motor-impaired and non-mouse users."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order.",
        "Why: Putting `:visited` or `:hover` after `:active` masks pressed visual feedback.",
        "Watch out: Hides keyboard location for motor-impaired and non-mouse users."
      ],
      "keySyntax": [
        ".nav-btn { background: #2451e6; color: #fff; padding: 8px 14px; border-radius: 6px; display: inline-block; }",
        ".nav-btn:hover { background: #1c41bf; }",
        ".nav-btn:focus-visible { outline: 3px solid #141413; outline-offset: 3px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`).",
          "answer": "`:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order."
        },
        {
          "prompt": "Fix this mistake: `button:focus { outline: none; }`",
          "answer": "button:focus-visible { outline: 2px solid #2451e6; outline-offset: 2px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)`?",
      "options": [
        "`:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction sta",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `:hover`, `:focus`, `:focus-visible` (keyboard-only focus outline), and `:active` reflect live user interaction states; declare links in Link, Visited, Focus, Hover, Active order. (Putting `:visited` or `:hover` after `:active` masks pressed visual feedback.)"
    }
  },
  {
    "id": "m08-l05",
    "moduleId": "m08",
    "order": 5,
    "title": "Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l04"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "form"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Style form toggles, disabled controls, and validation outcomes reactively in pure CSS.",
    "definition": "Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection.",
    "whyItExists": "Pair `input:checked + label` to build crisp custom checkboxes and segmented controls without JS.",
    "syntax": {
      "code": "label:has(input:checked) { font-weight: 700; color: #15803d; }\ninput:disabled { opacity: 0.5; cursor: not-allowed; }",
      "language": "css",
      "highlights": [
        "Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)"
      ]
    },
    "lineByLine": [
      {
        "line": "label:has(input:checked) { font-weight: 700; color: #15803d; }",
        "explanation": "Executes or declares `label:has(input:checked) { font-weight: 700; color: ` as part of `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)`."
      },
      {
        "line": "input:disabled { opacity: 0.5; cursor: not-allowed; }",
        "explanation": "Executes or declares `input:disabled { opacity: 0.5; cursor: not-allowed; ` as part of `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)`."
      }
    ],
    "whenAndWhere": [
      "Use Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<label><input type=\"checkbox\" checked> Selected Option</label> <input value=\"Locked\" disabled>",
      "css": "label:has(input:checked) { font-weight: 700; color: #15803d; }\ninput:disabled { opacity: 0.5; cursor: not-allowed; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)",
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
        "wrongCode": ".checkbox-label { color: green; } /* static class not synced to state */",
        "whyItFails": "Requires manual JS toggling instead of reflecting native checkbox state.",
        "correctedCode": "input:checked + span { color: #15803d; font-weight: 700; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`): Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection.",
            "Check the syntax key tokens: Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`).",
            "Begin with: label:has(input:checked) { font-weight: 700; color: #15803d; }",
            "Full working snippet:\nlabel:has(input:checked) { font-weight: 700; color: #15803d; }\ninput:disabled { opacity: 0.5; cursor: not-allowed; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input:disabled",
            "description": "Rendered output includes a valid target element for Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)."
          },
          "solutionSnippet": "label:has(input:checked) { font-weight: 700; color: #15803d; }\ninput:disabled { opacity: 0.5; cursor: not-allowed; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<label><input type=\"checkbox\" checked> Selected Option</label> <input value=\"Locked\" disabled>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input:disabled",
            "description": "Structure or style constraint verified for Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)."
          },
          "solutionSnippet": "label:has(input:checked) { font-weight: 700; color: #15803d; }\ninput:disabled { opacity: 0.5; cursor: not-allowed; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input:disabled",
          "description": "Rendered output includes a valid target element for Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)."
        },
        {
          "kind": "dom-exists",
          "selector": "input:disabled",
          "description": "Structure or style constraint verified for Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)."
        }
      ],
      "sampleSolution": {
        "html": "<label><input type=\"checkbox\" checked> Selected Option</label> <input value=\"Locked\" disabled>",
        "css": "label:has(input:checked) { font-weight: 700; color: #15803d; }\ninput:disabled { opacity: 0.5; cursor: not-allowed; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) and state its primary syntax or role.",
          "modelAnswer": "Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection."
        },
        {
          "marks": 5,
          "question": "Explain why Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Pair `input:checked + label` to build crisp custom checkboxes and segmented controls without JS. Example: `label:has(input:checked) { font-weight: 700; color: #15803d; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) in one sentence?",
          "answer": "Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection."
        },
        {
          "question": "What common bug happens with Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`) and how do you fix it?",
          "answer": "Requires manual JS toggling instead of reflecting native checkbox state."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection.",
        "Why: Pair `input:checked + label` to build crisp custom checkboxes and segmented controls without JS.",
        "Watch out: Requires manual JS toggling instead of reflecting native checkbox state."
      ],
      "keySyntax": [
        "label:has(input:checked) { font-weight: 700; color: #15803d; }",
        "input:disabled { opacity: 0.5; cursor: not-allowed; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`).",
          "answer": "Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection."
        },
        {
          "prompt": "Fix this mistake: `.checkbox-label { color: green; } /* static class not synced to state */`",
          "answer": "input:checked + span { color: #15803d; font-weight: 700; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) resp",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Form state pseudo-classes (`:checked`, `:disabled`, `:required`, `:read-only`, `:user-valid`, `:user-invalid`) respond live to native input validity and user selection. (Pair `input:checked + label` to build crisp custom checkboxes and segmented controls without JS.)"
    }
  },
  {
    "id": "m08-l06",
    "moduleId": "m08",
    "order": 6,
    "title": "Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l05"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "structural"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Stripe table rows, highlight every third grid card, or remove the border on a final list item cleanly via `:nth-child(an+b)`.",
    "definition": "`:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag).",
    "whyItExists": "Forgetting `:nth-child` counts *all* sibling types (including headings before `<p>`) causes off-by-one confusion.",
    "syntax": {
      "code": "li:nth-child(odd) { background: #f1f5f9; }\nli:last-child { border-bottom: 0; font-weight: 600; }",
      "language": "css",
      "highlights": [
        "Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)"
      ]
    },
    "lineByLine": [
      {
        "line": "li:nth-child(odd) { background: #f1f5f9; }",
        "explanation": "Executes or declares `li:nth-child(odd) { background: #f1f5f9; }` as part of `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)`."
      },
      {
        "line": "li:last-child { border-bottom: 0; font-weight: 600; }",
        "explanation": "Executes or declares `li:last-child { border-bottom: 0; font-weight: 600; ` as part of `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)`."
      }
    ],
    "whenAndWhere": [
      "Use Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul style=\"list-style:none;padding:0\"><li>Row 1</li><li>Row 2</li><li>Row 3 (last)</li></ul>",
      "css": "li:nth-child(odd) { background: #f1f5f9; }\nli:last-child { border-bottom: 0; font-weight: 600; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)",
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
        "wrongCode": "li:nth-child(1) /* assuming it ignores a preceding <h2> inside the container */",
        "whyItFails": "If an `<h2>` is child #1, the first `<li>` is `:nth-child(2)` or `:first-of-type`.",
        "correctedCode": "p:first-of-type { font-weight: 600; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`): `:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag).",
            "Check the syntax key tokens: Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`).",
            "Begin with: li:nth-child(odd) { background: #f1f5f9; }",
            "Full working snippet:\nli:nth-child(odd) { background: #f1f5f9; }\nli:last-child { border-bottom: 0; font-weight: 600; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "li:nth-child(odd)",
            "description": "Rendered output includes a valid target element for Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)."
          },
          "solutionSnippet": "li:nth-child(odd) { background: #f1f5f9; }\nli:last-child { border-bottom: 0; font-weight: 600; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul style=\"list-style:none;padding:0\"><li>Row 1</li><li>Row 2</li><li>Row 3 (last)</li></ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "li:nth-child(odd)",
            "description": "Structure or style constraint verified for Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)."
          },
          "solutionSnippet": "li:nth-child(odd) { background: #f1f5f9; }\nli:last-child { border-bottom: 0; font-weight: 600; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "li:nth-child(odd)",
          "description": "Rendered output includes a valid target element for Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)."
        },
        {
          "kind": "dom-exists",
          "selector": "li:nth-child(odd)",
          "description": "Structure or style constraint verified for Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)."
        }
      ],
      "sampleSolution": {
        "html": "<ul style=\"list-style:none;padding:0\"><li>Row 1</li><li>Row 2</li><li>Row 3 (last)</li></ul>",
        "css": "li:nth-child(odd) { background: #f1f5f9; }\nli:last-child { border-bottom: 0; font-weight: 600; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) and state its primary syntax or role.",
          "modelAnswer": "`:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag)."
        },
        {
          "marks": 5,
          "question": "Explain why Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Forgetting `:nth-child` counts *all* sibling types (including headings before `<p>`) causes off-by-one confusion. Example: `li:nth-child(odd) { background: #f1f5f9; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) in one sentence?",
          "answer": "`:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag)."
        },
        {
          "question": "What common bug happens with Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`) and how do you fix it?",
          "answer": "If an `<h2>` is child #1, the first `<li>` is `:nth-child(2)` or `:first-of-type`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag).",
        "Why: Forgetting `:nth-child` counts *all* sibling types (including headings before `<p>`) causes off-by-one confusion.",
        "Watch out: If an `<h2>` is child #1, the first `<li>` is `:nth-child(2)` or `:first-of-type`."
      ],
      "keySyntax": [
        "li:nth-child(odd) { background: #f1f5f9; }",
        "li:last-child { border-bottom: 0; font-weight: 600; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`).",
          "answer": "`:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag)."
        },
        {
          "prompt": "Fix this mistake: `li:nth-child(1) /* assuming it ignores a preceding <h2> inside the container */`",
          "answer": "p:first-of-type { font-weight: 600; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `:first-child`, `:last-child`, and `:nth-child(odd | even | an+b)` match elements by index among siblings (note: `:nth-of-type` filters only siblings of that element tag). (Forgetting `:nth-child` counts *all* sibling types (including headings before `<p>`) causes off-by-one confusion.)"
    }
  },
  {
    "id": "m08-l07",
    "moduleId": "m08",
    "order": 7,
    "title": "Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l06"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "pseudo-elements"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Double-colon pseudo-elements style sub-parts of an element or insert cosmetic decorations via `content` without cluttering HTML.",
    "definition": "`::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text.",
    "whyItExists": "Important: never place vital screen-reader text exclusively in `::before` `content`, and note void elements (`<img>`, `<input>`) cannot host `::before`/`::after`.",
    "syntax": {
      "code": ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }",
      "language": "css",
      "highlights": [
        "Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }",
        "explanation": "Executes or declares `.tag-new::after { content: \" NEW\"; font-size: 0.7rem` as part of `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)`."
      }
    ],
    "whenAndWhere": [
      "Use Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<h3 class=\"tag-new\">Course Module</h3>",
      "css": ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)",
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
        "wrongCode": "img::after { content: attr(alt); }",
        "whyItFails": "Replaced/void elements (`<img>`, `<input>`) do not render generated `::before`/`::after` pseudo-elements.",
        "correctedCode": "Wrap images in `<figure>` with `<figcaption>`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`): `::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text.",
            "Check the syntax key tokens: Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`).",
            "Begin with: .tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }",
            "Full working snippet:\n.tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag-new",
            "description": "Rendered output includes a valid target element for Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)."
          },
          "solutionSnippet": ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<h3 class=\"tag-new\">Course Module</h3>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag-new",
            "description": "Structure or style constraint verified for Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)."
          },
          "solutionSnippet": ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".tag-new",
          "description": "Rendered output includes a valid target element for Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".tag-new",
          "description": "Structure or style constraint verified for Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)."
        }
      ],
      "sampleSolution": {
        "html": "<h3 class=\"tag-new\">Course Module</h3>",
        "css": ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) and state its primary syntax or role.",
          "modelAnswer": "`::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text."
        },
        {
          "marks": 5,
          "question": "Explain why Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Important: never place vital screen-reader text exclusively in `::before` `content`, and note void elements (`<img>`, `<input>`) cannot host `::before`/`::after`. Example: `.tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) in one sentence?",
          "answer": "`::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text."
        },
        {
          "question": "What common bug happens with Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`) and how do you fix it?",
          "answer": "Replaced/void elements (`<img>`, `<input>`) do not render generated `::before`/`::after` pseudo-elements."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text.",
        "Why: Important: never place vital screen-reader text exclusively in `::before` `content`, and note void elements (`<img>`, `<input>`) cannot host `::before`/`::after`.",
        "Watch out: Replaced/void elements (`<img>`, `<input>`) do not render generated `::before`/`::after` pseudo-elements."
      ],
      "keySyntax": [
        ".tag-new::after { content: \" NEW\"; font-size: 0.7rem; background: #15803d; color: #fff; padding: 2px 6px; border-radius: 99px; margin-left: 6px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`).",
          "answer": "`::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text."
        },
        {
          "prompt": "Fix this mistake: `img::after { content: attr(alt); }`",
          "answer": "Wrap images in `<figure>` with `<figcaption>`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list "
      ],
      "correctIndex": 3,
      "explanation": "Correct: `::before` and `::after` generate virtual inline children (requiring a `content` property); `::marker` styles list bullets, and `::placeholder`/`::selection` theme hint/highlight text. (Important: never place vital screen-reader text exclusively in `::before` `content`, and note void elements (`<img>`, `<input>`) cannot host `::before`/`::after`.)"
    }
  },
  {
    "id": "m08-l08",
    "moduleId": "m08",
    "order": 8,
    "title": "Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l07"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "logical"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Avoid repeating long comma-separated descendant chains by grouping conditions inside `:is()` and `:where()`.",
    "definition": "`:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**.",
    "whyItExists": "Putting base defaults inside `:where(h1, h2, h3)` lets any single utility `.title` class override cleanly.",
    "syntax": {
      "code": ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }\n.item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }",
      "language": "css",
      "highlights": [
        "Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`"
      ]
    },
    "lineByLine": [
      {
        "line": ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }",
        "explanation": "Executes or declares `:where(article) :is(h2, h3) { color: #2451e6; margin` as part of `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()``."
      },
      {
        "line": ".item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }",
        "explanation": "Executes or declares `.item:not(:last-child) { border-bottom: 1px dashed #` as part of `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()``."
      }
    ],
    "whenAndWhere": [
      "Use Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<article><h3>Grouped heading</h3><div class=\"item\">A</div><div class=\"item\">B</div></article>",
      "css": ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }\n.item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`",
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
        "wrongCode": "article section h2, article section h3, aside section h2, aside section h3 { color: blue; }",
        "whyItFails": "Combinatorial selector explosion is hard to read and debug.",
        "correctedCode": ":is(article, aside) section :is(h2, h3) { color: #2451e6; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` inside the starter workspace.",
          "hints": [
            "Recall the core role of Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`: `:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**.",
            "Check the syntax key tokens: Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`.",
            "Begin with: :where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }",
            "Full working snippet:\n:where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }\n.item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article h3",
            "description": "Rendered output includes a valid target element for Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`."
          },
          "solutionSnippet": ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }\n.item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<article><h3>Grouped heading</h3><div class=\"item\">A</div><div class=\"item\">B</div></article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article h3",
            "description": "Structure or style constraint verified for Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`."
          },
          "solutionSnippet": ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }\n.item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "article h3",
          "description": "Rendered output includes a valid target element for Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`."
        },
        {
          "kind": "dom-exists",
          "selector": "article h3",
          "description": "Structure or style constraint verified for Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`."
        }
      ],
      "sampleSolution": {
        "html": "<article><h3>Grouped heading</h3><div class=\"item\">A</div><div class=\"item\">B</div></article>",
        "css": ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }\n.item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` and state its primary syntax or role.",
          "modelAnswer": "`:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**."
        },
        {
          "marks": 5,
          "question": "Explain why Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Putting base defaults inside `:where(h1, h2, h3)` lets any single utility `.title` class override cleanly. Example: `:where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` in one sentence?",
          "answer": "`:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**."
        },
        {
          "question": "What common bug happens with Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()` and how do you fix it?",
          "answer": "Combinatorial selector explosion is hard to read and debug."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**.",
        "Why: Putting base defaults inside `:where(h1, h2, h3)` lets any single utility `.title` class override cleanly.",
        "Watch out: Combinatorial selector explosion is hard to read and debug."
      ],
      "keySyntax": [
        ":where(article) :is(h2, h3) { color: #2451e6; margin-bottom: 4px; }",
        ".item:not(:last-child) { border-bottom: 1px dashed #cbd5e1; padding: 6px 0; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`.",
          "answer": "`:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**."
        },
        {
          "prompt": "Fix this mistake: `article section h2, article section h3, aside section h2, aside section h3 { color: blue; }`",
          "answer": ":is(article, aside) section :is(h2, h3) { color: #2451e6; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()``?",
      "options": [
        "`:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `:not(sel)` excludes matches; `:is(a, b)` matches any argument taking the **highest** argument specificity; `:where(a, b)` behaves identically with **zero `(0,0,0)` specificity**. (Putting base defaults inside `:where(h1, h2, h3)` lets any single utility `.title` class override cleanly.)"
    }
  },
  {
    "id": "m08-l09",
    "moduleId": "m08",
    "order": 9,
    "title": "The Relational Parent Selector `:has()`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l08"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "the"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "For decades CSS could only style downwards—now `:has()` lets a card or form react to what lives inside or immediately after it!",
    "definition": "The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied.",
    "whyItExists": "Style `.card:has(img)` as a 2-column grid, or highlight a `<fieldset:has(:user-invalid)>` cleanly in pure CSS.",
    "syntax": {
      "code": ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }",
      "language": "css",
      "highlights": [
        "The Relational Parent Selector `:has()`"
      ]
    },
    "lineByLine": [
      {
        "line": ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }",
        "explanation": "Executes or declares `.card:has(.badge) { border: 2px solid #2451e6; backg` as part of `The Relational Parent Selector `:has()``."
      }
    ],
    "whenAndWhere": [
      "Use The Relational Parent Selector `:has()` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing The Relational Parent Selector `:has()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `The Relational Parent Selector `:has()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card\"><span class=\"badge\">Featured</span> Styled parent because it has .badge!</div>",
      "css": ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `The Relational Parent Selector `:has()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "The Relational Parent Selector `:has()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built The Relational Parent Selector `:has()`",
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
        "wrongCode": "button:has(:has(a)) /* nesting :has() inside :has() is disallowed */",
        "whyItFails": "CSS Selectors Level 4 forbids nested `:has()` and pseudo-elements inside `:has()`.",
        "correctedCode": ".card:has(> img) { display: grid; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: The Relational Parent Selector `:has()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for The Relational Parent Selector `:has()` inside the starter workspace.",
          "hints": [
            "Recall the core role of The Relational Parent Selector `:has()`: The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied.",
            "Check the syntax key tokens: The Relational Parent Selector `:has()`.",
            "Begin with: .card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }",
            "Full working snippet:\n.card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Rendered output includes a valid target element for The Relational Parent Selector `:has()`."
          },
          "solutionSnippet": ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for The Relational Parent Selector `:has()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card\"><span class=\"badge\">Featured</span> Styled parent because it has .badge!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Structure or style constraint verified for The Relational Parent Selector `:has()`."
          },
          "solutionSnippet": ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `The Relational Parent Selector `:has()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `The Relational Parent Selector `:has()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Rendered output includes a valid target element for The Relational Parent Selector `:has()`."
        },
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Structure or style constraint verified for The Relational Parent Selector `:has()`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card\"><span class=\"badge\">Featured</span> Styled parent because it has .badge!</div>",
        "css": ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define The Relational Parent Selector `:has()` and state its primary syntax or role.",
          "modelAnswer": "The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied."
        },
        {
          "marks": 5,
          "question": "Explain why The Relational Parent Selector `:has()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Style `.card:has(img)` as a 2-column grid, or highlight a `<fieldset:has(:user-invalid)>` cleanly in pure CSS. Example: `.card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `The Relational Parent Selector `:has()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is The Relational Parent Selector `:has()` in one sentence?",
          "answer": "The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied."
        },
        {
          "question": "What common bug happens with The Relational Parent Selector `:has()` and how do you fix it?",
          "answer": "CSS Selectors Level 4 forbids nested `:has()` and pseudo-elements inside `:has()`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied.",
        "Why: Style `.card:has(img)` as a 2-column grid, or highlight a `<fieldset:has(:user-invalid)>` cleanly in pure CSS.",
        "Watch out: CSS Selectors Level 4 forbids nested `:has()` and pseudo-elements inside `:has()`."
      ],
      "keySyntax": [
        ".card:has(.badge) { border: 2px solid #2451e6; background: #ebf0fe; padding: 12px; border-radius: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of The Relational Parent Selector `:has()`.",
          "answer": "The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied."
        },
        {
          "prompt": "Fix this mistake: `button:has(:has(a)) /* nesting :has() inside :has() is disallowed */`",
          "answer": ".card:has(> img) { display: grid; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `The Relational Parent Selector `:has()``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or s",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: The `:has(relative-selector)` pseudo-class matches a parent (or earlier sibling via `+`) whenever a descendant or sibling condition is satisfied. (Style `.card:has(img)` as a 2-column grid, or highlight a `<fieldset:has(:user-invalid)>` cleanly in pure CSS.)"
    }
  },
  {
    "id": "m08-l10",
    "moduleId": "m08",
    "order": 10,
    "title": "Native CSS Nesting & Selector Performance",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m08-l09"
    ],
    "bookRef": {
      "chapters": [
        10
      ],
      "pages": "77-84"
    },
    "tags": [
      "css",
      "native"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Native CSS now supports nesting rules cleanly inside components with `&`, removing a major reason projects once needed Sass.",
    "definition": "CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**.",
    "whyItExists": "Evaluating right-to-left means short class selectors like `.card-title` beat deep `.page div ul li span` chains.",
    "syntax": {
      "code": ".pill-box {\n  border: 1px solid #cbd5e1;\n  padding: 10px;\n  & .pill-title { color: #2451e6; font-weight: 700; }\n  &:hover { border-color: #2451e6; }\n}",
      "language": "css",
      "highlights": [
        "Native CSS Nesting & Selector Performance"
      ]
    },
    "lineByLine": [
      {
        "line": ".pill-box {",
        "explanation": "Executes or declares `.pill-box {` as part of `Native CSS Nesting & Selector Performance`."
      },
      {
        "line": "border: 1px solid #cbd5e1;",
        "explanation": "Executes or declares `border: 1px solid #cbd5e1;` as part of `Native CSS Nesting & Selector Performance`."
      },
      {
        "line": "padding: 10px;",
        "explanation": "Executes or declares `padding: 10px;` as part of `Native CSS Nesting & Selector Performance`."
      },
      {
        "line": "& .pill-title { color: #2451e6; font-weight: 700; }",
        "explanation": "Executes or declares `& .pill-title { color: #2451e6; font-weight: 700; }` as part of `Native CSS Nesting & Selector Performance`."
      },
      {
        "line": "&:hover { border-color: #2451e6; }",
        "explanation": "Executes or declares `&:hover { border-color: #2451e6; }` as part of `Native CSS Nesting & Selector Performance`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Native CSS Nesting & Selector Performance`."
      }
    ],
    "whenAndWhere": [
      "Use Native CSS Nesting & Selector Performance when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Native CSS Nesting & Selector Performance for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Native CSS Nesting & Selector Performance` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"pill-box\"><div class=\"pill-title\">Native Nested Component</div></div>",
      "css": ".pill-box {\n  border: 1px solid #cbd5e1;\n  padding: 10px;\n  & .pill-title { color: #2451e6; font-weight: 700; }\n  &:hover { border-color: #2451e6; }\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Native CSS Nesting & Selector Performance` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Native CSS Nesting & Selector Performance",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Native CSS Nesting & Selector Performance",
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
        "wrongCode": "body div.wrap main section ul li a span { color: red; }",
        "whyItFails": "Overly deep descendant chains lock CSS to rigid HTML markup.",
        "correctedCode": ".nav-label { color: #b91c1c; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Native CSS Nesting & Selector Performance -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Native CSS Nesting & Selector Performance inside the starter workspace.",
          "hints": [
            "Recall the core role of Native CSS Nesting & Selector Performance: CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**.",
            "Check the syntax key tokens: Native CSS Nesting & Selector Performance.",
            "Begin with: .pill-box {",
            "Full working snippet:\n.pill-box {\n  border: 1px solid #cbd5e1;\n  padding: 10px;\n  & .pill-title { color: #2451e6; font-weight: 700; }\n  &:hover { border-color: #2451e6; }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".pill-box",
            "description": "Rendered output includes a valid target element for Native CSS Nesting & Selector Performance."
          },
          "solutionSnippet": ".pill-box {\n  border: 1px solid #cbd5e1;\n  padding: 10px;\n  & .pill-title { color: #2451e6; font-weight: 700; }\n  &:hover { border-color: #2451e6; }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Native CSS Nesting & Selector Performance and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"pill-box\"><div class=\"pill-title\">Native Nested Component</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".pill-box",
            "description": "Structure or style constraint verified for Native CSS Nesting & Selector Performance."
          },
          "solutionSnippet": ".pill-box {\n  border: 1px solid #cbd5e1;\n  padding: 10px;\n  & .pill-title { color: #2451e6; font-weight: 700; }\n  &:hover { border-color: #2451e6; }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Native CSS Nesting & Selector Performance` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Native CSS Nesting & Selector Performance` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".pill-box",
          "description": "Rendered output includes a valid target element for Native CSS Nesting & Selector Performance."
        },
        {
          "kind": "dom-exists",
          "selector": ".pill-box",
          "description": "Structure or style constraint verified for Native CSS Nesting & Selector Performance."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"pill-box\"><div class=\"pill-title\">Native Nested Component</div></div>",
        "css": ".pill-box {\n  border: 1px solid #cbd5e1;\n  padding: 10px;\n  & .pill-title { color: #2451e6; font-weight: 700; }\n  &:hover { border-color: #2451e6; }\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Native CSS Nesting & Selector Performance and state its primary syntax or role.",
          "modelAnswer": "CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**."
        },
        {
          "marks": 5,
          "question": "Explain why Native CSS Nesting & Selector Performance exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Evaluating right-to-left means short class selectors like `.card-title` beat deep `.page div ul li span` chains. Example: `.pill-box {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Native CSS Nesting & Selector Performance` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Native CSS Nesting & Selector Performance in one sentence?",
          "answer": "CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**."
        },
        {
          "question": "What common bug happens with Native CSS Nesting & Selector Performance and how do you fix it?",
          "answer": "Overly deep descendant chains lock CSS to rigid HTML markup."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**.",
        "Why: Evaluating right-to-left means short class selectors like `.card-title` beat deep `.page div ul li span` chains.",
        "Watch out: Overly deep descendant chains lock CSS to rigid HTML markup."
      ],
      "keySyntax": [
        ".pill-box {",
        "border: 1px solid #cbd5e1;",
        "padding: 10px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Native CSS Nesting & Selector Performance.",
          "answer": "CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**."
        },
        {
          "prompt": "Fix this mistake: `body div.wrap main section ul li a span { color: red; }`",
          "answer": ".nav-label { color: #b91c1c; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Native CSS Nesting & Selector Performance`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent refer",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: CSS Nesting nests sub-selectors inside a parent block (using `&` for compound states like `&:hover` or parent references) while browsers evaluate selectors **right-to-left**. (Evaluating right-to-left means short class selectors like `.card-title` beat deep `.page div ul li span` chains.)"
    }
  }
];
