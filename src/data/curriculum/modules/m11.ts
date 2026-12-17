import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m11-l01",
    "moduleId": "m11",
    "order": 1,
    "title": "Normal Document Flow & `display: block | inline | inline-block | none`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "normal"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Display defines whether a box starts a new line, accepts explicit width/height, or disappears completely.",
    "definition": "`block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence.",
    "whyItExists": "Choosing `inline-block` or `flex` instead of `inline` fixes ignored padding/width bugs on styled links.",
    "syntax": {
      "code": ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }",
      "language": "css",
      "highlights": [
        "Normal Document Flow & `display: block | inline | inline-block | none`"
      ]
    },
    "lineByLine": [
      {
        "line": ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }",
        "explanation": "Executes or declares `.tag-ib { display: inline-block; width: 140px; paddi` as part of `Normal Document Flow & `display: block | inline | inline-block | none``."
      }
    ],
    "whenAndWhere": [
      "Use Normal Document Flow & `display: block | inline | inline-block | none` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Normal Document Flow & `display: block | inline | inline-block | none` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Normal Document Flow & `display: block | inline | inline-block | none`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<span class=\"tag-ib\">inline-block honors width!</span>",
      "css": ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Normal Document Flow & `display: block | inline | inline-block | none`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Normal Document Flow & `display: block | inline | inline-block | none`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Normal Document Flow & `display: block | inline | inline-block | none`",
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
        "wrongCode": "span { width: 200px; height: 40px; }",
        "whyItFails": "`<span>` defaults to `display: inline`, ignoring `width` and `height` completely.",
        "correctedCode": "span { display: inline-block; width: 200px; height: 40px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Normal Document Flow & `display: block | inline | inline-block | none` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Normal Document Flow & `display: block | inline | inline-block | none` inside the starter workspace.",
          "hints": [
            "Recall the core role of Normal Document Flow & `display: block | inline | inline-block | none`: `block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence.",
            "Check the syntax key tokens: Normal Document Flow & `display: block | inline | inline-block | none`.",
            "Begin with: .tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }",
            "Full working snippet:\n.tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag-ib",
            "description": "Rendered output includes a valid target element for Normal Document Flow & `display: block | inline | inline-block | none`."
          },
          "solutionSnippet": ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Normal Document Flow & `display: block | inline | inline-block | none` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<span class=\"tag-ib\">inline-block honors width!</span>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag-ib",
            "description": "Structure or style constraint verified for Normal Document Flow & `display: block | inline | inline-block | none`."
          },
          "solutionSnippet": ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Normal Document Flow & `display: block | inline | inline-block | none`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Normal Document Flow & `display: block | inline | inline-block | none`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".tag-ib",
          "description": "Rendered output includes a valid target element for Normal Document Flow & `display: block | inline | inline-block | none`."
        },
        {
          "kind": "dom-exists",
          "selector": ".tag-ib",
          "description": "Structure or style constraint verified for Normal Document Flow & `display: block | inline | inline-block | none`."
        }
      ],
      "sampleSolution": {
        "html": "<span class=\"tag-ib\">inline-block honors width!</span>",
        "css": ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Normal Document Flow & `display: block | inline | inline-block | none` and state its primary syntax or role.",
          "modelAnswer": "`block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence."
        },
        {
          "marks": 5,
          "question": "Explain why Normal Document Flow & `display: block | inline | inline-block | none` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Choosing `inline-block` or `flex` instead of `inline` fixes ignored padding/width bugs on styled links. Example: `.tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Normal Document Flow & `display: block | inline | inline-block | none`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Normal Document Flow & `display: block | inline | inline-block | none` in one sentence?",
          "answer": "`block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence."
        },
        {
          "question": "What common bug happens with Normal Document Flow & `display: block | inline | inline-block | none` and how do you fix it?",
          "answer": "`<span>` defaults to `display: inline`, ignoring `width` and `height` completely."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence.",
        "Why: Choosing `inline-block` or `flex` instead of `inline` fixes ignored padding/width bugs on styled links.",
        "Watch out: `<span>` defaults to `display: inline`, ignoring `width` and `height` completely."
      ],
      "keySyntax": [
        ".tag-ib { display: inline-block; width: 140px; padding: 8px; background: #ebf0fe; border: 1px solid #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Normal Document Flow & `display: block | inline | inline-block | none`.",
          "answer": "`block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence."
        },
        {
          "prompt": "Fix this mistake: `span { width: 200px; height: 40px; }`",
          "answer": "span { display: inline-block; width: 200px; height: 40px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Normal Document Flow & `display: block | inline | inline-block | none``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-b",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `block` stacks vertically full-width; `inline` wraps inside text ignoring width/height/top-bottom margin; `inline-block` flows inline while honoring dimensions; `none` removes layout and accessibility presence. (Choosing `inline-block` or `flex` instead of `inline` fixes ignored padding/width bugs on styled links.)"
    }
  },
  {
    "id": "m11-l02",
    "moduleId": "m11",
    "order": 2,
    "title": "`display: none` vs `visibility: hidden` vs `opacity: 0`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l01"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "`display:"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Hiding an element takes different forms depending on whether space, clicks, or screen readers should stay active.",
    "definition": "`display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable.",
    "whyItExists": "Invisible clickable overlays (`opacity: 0` over an iframe) are the primary mechanism behind Clickjacking attacks!",
    "syntax": {
      "code": ".keep-space { visibility: hidden; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }",
      "language": "css",
      "highlights": [
        "`display: none` vs `visibility: hidden` vs `opacity: 0`"
      ]
    },
    "lineByLine": [
      {
        "line": ".keep-space { visibility: hidden; }",
        "explanation": "Executes or declares `.keep-space { visibility: hidden; }` as part of ``display: none` vs `visibility: hidden` vs `opacity: 0``."
      },
      {
        "line": ".sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }",
        "explanation": "Executes or declares `.sr-only { position: absolute; width: 1px; height: 1` as part of ``display: none` vs `visibility: hidden` vs `opacity: 0``."
      }
    ],
    "whenAndWhere": [
      "Use `display: none` vs `visibility: hidden` vs `opacity: 0` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `display: none` vs `visibility: hidden` vs `opacity: 0` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``display: none` vs `visibility: hidden` vs `opacity: 0`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Visible <span class=\"keep-space\">Reserved Hole</span> End</p>",
      "css": ".keep-space { visibility: hidden; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }",
      "js": "",
      "description": "Modify the code tabs to observe how ``display: none` vs `visibility: hidden` vs `opacity: 0`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`display: none` vs `visibility: hidden` vs `opacity: 0`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `display: none` vs `visibility: hidden` vs `opacity: 0`",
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
        "wrongCode": ".secret-btn { opacity: 0; } /* expecting it to be disabled */",
        "whyItFails": "Users can still Tab to and click `opacity: 0` controls—and display:none is never authorization.",
        "correctedCode": "Remove unauthorized DOM server-side and use `hidden`/`disabled` honestly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `display: none` vs `visibility: hidden` vs `opacity: 0` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `display: none` vs `visibility: hidden` vs `opacity: 0` inside the starter workspace.",
          "hints": [
            "Recall the core role of `display: none` vs `visibility: hidden` vs `opacity: 0`: `display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable.",
            "Check the syntax key tokens: `display: none` vs `visibility: hidden` vs `opacity: 0`.",
            "Begin with: .keep-space { visibility: hidden; }",
            "Full working snippet:\n.keep-space { visibility: hidden; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".keep-space",
            "description": "Rendered output includes a valid target element for `display: none` vs `visibility: hidden` vs `opacity: 0`."
          },
          "solutionSnippet": ".keep-space { visibility: hidden; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `display: none` vs `visibility: hidden` vs `opacity: 0` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Visible <span class=\"keep-space\">Reserved Hole</span> End</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".keep-space",
            "description": "Structure or style constraint verified for `display: none` vs `visibility: hidden` vs `opacity: 0`."
          },
          "solutionSnippet": ".keep-space { visibility: hidden; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``display: none` vs `visibility: hidden` vs `opacity: 0`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``display: none` vs `visibility: hidden` vs `opacity: 0`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".keep-space",
          "description": "Rendered output includes a valid target element for `display: none` vs `visibility: hidden` vs `opacity: 0`."
        },
        {
          "kind": "dom-exists",
          "selector": ".keep-space",
          "description": "Structure or style constraint verified for `display: none` vs `visibility: hidden` vs `opacity: 0`."
        }
      ],
      "sampleSolution": {
        "html": "<p>Visible <span class=\"keep-space\">Reserved Hole</span> End</p>",
        "css": ".keep-space { visibility: hidden; }\n.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `display: none` vs `visibility: hidden` vs `opacity: 0` and state its primary syntax or role.",
          "modelAnswer": "`display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable."
        },
        {
          "marks": 5,
          "question": "Explain why `display: none` vs `visibility: hidden` vs `opacity: 0` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Invisible clickable overlays (`opacity: 0` over an iframe) are the primary mechanism behind Clickjacking attacks! Example: `.keep-space { visibility: hidden; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``display: none` vs `visibility: hidden` vs `opacity: 0`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `display: none` vs `visibility: hidden` vs `opacity: 0` in one sentence?",
          "answer": "`display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable."
        },
        {
          "question": "What common bug happens with `display: none` vs `visibility: hidden` vs `opacity: 0` and how do you fix it?",
          "answer": "Users can still Tab to and click `opacity: 0` controls—and display:none is never authorization."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable.",
        "Why: Invisible clickable overlays (`opacity: 0` over an iframe) are the primary mechanism behind Clickjacking attacks!",
        "Watch out: Users can still Tab to and click `opacity: 0` controls—and display:none is never authorization."
      ],
      "keySyntax": [
        ".keep-space { visibility: hidden; }",
        ".sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `display: none` vs `visibility: hidden` vs `opacity: 0`.",
          "answer": "`display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable."
        },
        {
          "prompt": "Fix this mistake: `.secret-btn { opacity: 0; } /* expecting it to be disabled */`",
          "answer": "Remove unauthorized DOM server-side and use `hidden`/`disabled` honestly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``display: none` vs `visibility: hidden` vs `opacity: 0``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opa",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `display: none` strips box and a11y presence; `visibility: hidden` preserves layout space cleanly unclickable; `opacity: 0` keeps element both clickable and focusable. (Invisible clickable overlays (`opacity: 0` over an iframe) are the primary mechanism behind Clickjacking attacks!)"
    }
  },
  {
    "id": "m11-l03",
    "moduleId": "m11",
    "order": 3,
    "title": "`position: static` vs `position: relative`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l02"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "`position:"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Static elements sit in normal flow; `relative` nudges an element visually while keeping its original flow footprint AND creating an anchor for `absolute` children.",
    "definition": "`position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block.",
    "whyItExists": "Most `absolute` badge overlays attach cleanly inside a `position: relative` card.",
    "syntax": {
      "code": ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }\n.nudge { position: relative; top: 3px; color: #2451e6; }",
      "language": "css",
      "highlights": [
        "`position: static` vs `position: relative`"
      ]
    },
    "lineByLine": [
      {
        "line": ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }",
        "explanation": "Executes or declares `.card { position: relative; border: 1px solid #cbd5e` as part of ``position: static` vs `position: relative``."
      },
      {
        "line": ".nudge { position: relative; top: 3px; color: #2451e6; }",
        "explanation": "Executes or declares `.nudge { position: relative; top: 3px; color: #2451e` as part of ``position: static` vs `position: relative``."
      }
    ],
    "whenAndWhere": [
      "Use `position: static` vs `position: relative` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `position: static` vs `position: relative` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``position: static` vs `position: relative`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card\">Card with <span class=\"nudge\">nudged label</span></div>",
      "css": ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }\n.nudge { position: relative; top: 3px; color: #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``position: static` vs `position: relative`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`position: static` vs `position: relative`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `position: static` vs `position: relative`",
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
        "wrongCode": ".static-box { top: 20px; }",
        "whyItFails": "Offsets (`top`, `left`, `inset`) do nothing on `position: static`.",
        "correctedCode": ".box { position: relative; top: 20px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `position: static` vs `position: relative` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `position: static` vs `position: relative` inside the starter workspace.",
          "hints": [
            "Recall the core role of `position: static` vs `position: relative`: `position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block.",
            "Check the syntax key tokens: `position: static` vs `position: relative`.",
            "Begin with: .card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }",
            "Full working snippet:\n.card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }\n.nudge { position: relative; top: 3px; color: #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Rendered output includes a valid target element for `position: static` vs `position: relative`."
          },
          "solutionSnippet": ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }\n.nudge { position: relative; top: 3px; color: #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `position: static` vs `position: relative` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card\">Card with <span class=\"nudge\">nudged label</span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Structure or style constraint verified for `position: static` vs `position: relative`."
          },
          "solutionSnippet": ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }\n.nudge { position: relative; top: 3px; color: #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``position: static` vs `position: relative`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``position: static` vs `position: relative`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Rendered output includes a valid target element for `position: static` vs `position: relative`."
        },
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Structure or style constraint verified for `position: static` vs `position: relative`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card\">Card with <span class=\"nudge\">nudged label</span></div>",
        "css": ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }\n.nudge { position: relative; top: 3px; color: #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `position: static` vs `position: relative` and state its primary syntax or role.",
          "modelAnswer": "`position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block."
        },
        {
          "marks": 5,
          "question": "Explain why `position: static` vs `position: relative` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Most `absolute` badge overlays attach cleanly inside a `position: relative` card. Example: `.card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``position: static` vs `position: relative`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `position: static` vs `position: relative` in one sentence?",
          "answer": "`position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block."
        },
        {
          "question": "What common bug happens with `position: static` vs `position: relative` and how do you fix it?",
          "answer": "Offsets (`top`, `left`, `inset`) do nothing on `position: static`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block.",
        "Why: Most `absolute` badge overlays attach cleanly inside a `position: relative` card.",
        "Watch out: Offsets (`top`, `left`, `inset`) do nothing on `position: static`."
      ],
      "keySyntax": [
        ".card { position: relative; border: 1px solid #cbd5e1; padding: 18px; width: 240px; }",
        ".nudge { position: relative; top: 3px; color: #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `position: static` vs `position: relative`.",
          "answer": "`position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block."
        },
        {
          "prompt": "Fix this mistake: `.static-box { top: 20px; }`",
          "answer": ".box { position: relative; top: 20px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``position: static` vs `position: relative``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving fl"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `position: static` (default) ignores offsets; `position: relative` shifts relative to normal position preserving flow space and acting as a containing block. (Most `absolute` badge overlays attach cleanly inside a `position: relative` card.)"
    },
    "labId": "lab-positioning"
  },
  {
    "id": "m11-l04",
    "moduleId": "m11",
    "order": 4,
    "title": "`position: absolute` & Containing Blocks",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l03"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "`position:"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "An absolutely positioned element leaves normal flow and snaps to its nearest non-static ancestor (or the document root if none).",
    "definition": "`position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block.",
    "whyItExists": "Transformed (`transform`) or `filter`ed parents also capture `fixed` or `absolute` children unexpectedly.",
    "syntax": {
      "code": ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }\n.corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
      "language": "css",
      "highlights": [
        "`position: absolute` & Containing Blocks"
      ]
    },
    "lineByLine": [
      {
        "line": ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }",
        "explanation": "Executes or declares `.rel-card { position: relative; padding: 16px; borde` as part of ``position: absolute` & Containing Blocks`."
      },
      {
        "line": ".corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
        "explanation": "Executes or declares `.corner-badge { position: absolute; top: -10px; righ` as part of ``position: absolute` & Containing Blocks`."
      }
    ],
    "whenAndWhere": [
      "Use `position: absolute` & Containing Blocks when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `position: absolute` & Containing Blocks for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``position: absolute` & Containing Blocks` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"rel-card\"><span class=\"corner-badge\">NEW</span>Pinned to parent corner</div>",
      "css": ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }\n.corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``position: absolute` & Containing Blocks` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`position: absolute` & Containing Blocks",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `position: absolute` & Containing Blocks",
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
        "wrongCode": ".badge { position: absolute; top: 0; right: 0; } /* forgot position: relative on card! */",
        "whyItFails": "Badge flies up to the top-right corner of the whole browser page.",
        "correctedCode": ".card { position: relative; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `position: absolute` & Containing Blocks -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `position: absolute` & Containing Blocks inside the starter workspace.",
          "hints": [
            "Recall the core role of `position: absolute` & Containing Blocks: `position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block.",
            "Check the syntax key tokens: `position: absolute` & Containing Blocks.",
            "Begin with: .rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }",
            "Full working snippet:\n.rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }\n.corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".corner-badge",
            "description": "Rendered output includes a valid target element for `position: absolute` & Containing Blocks."
          },
          "solutionSnippet": ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }\n.corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `position: absolute` & Containing Blocks and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"rel-card\"><span class=\"corner-badge\">NEW</span>Pinned to parent corner</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".corner-badge",
            "description": "Structure or style constraint verified for `position: absolute` & Containing Blocks."
          },
          "solutionSnippet": ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }\n.corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``position: absolute` & Containing Blocks` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``position: absolute` & Containing Blocks` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".corner-badge",
          "description": "Rendered output includes a valid target element for `position: absolute` & Containing Blocks."
        },
        {
          "kind": "dom-exists",
          "selector": ".corner-badge",
          "description": "Structure or style constraint verified for `position: absolute` & Containing Blocks."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"rel-card\"><span class=\"corner-badge\">NEW</span>Pinned to parent corner</div>",
        "css": ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }\n.corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `position: absolute` & Containing Blocks and state its primary syntax or role.",
          "modelAnswer": "`position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block."
        },
        {
          "marks": 5,
          "question": "Explain why `position: absolute` & Containing Blocks exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Transformed (`transform`) or `filter`ed parents also capture `fixed` or `absolute` children unexpectedly. Example: `.rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``position: absolute` & Containing Blocks` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `position: absolute` & Containing Blocks in one sentence?",
          "answer": "`position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block."
        },
        {
          "question": "What common bug happens with `position: absolute` & Containing Blocks and how do you fix it?",
          "answer": "Badge flies up to the top-right corner of the whole browser page."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block.",
        "Why: Transformed (`transform`) or `filter`ed parents also capture `fixed` or `absolute` children unexpectedly.",
        "Watch out: Badge flies up to the top-right corner of the whole browser page."
      ],
      "keySyntax": [
        ".rel-card { position: relative; padding: 16px; border: 1px solid #cbd5e1; width: 240px; margin-top: 10px; }",
        ".corner-badge { position: absolute; top: -10px; right: 10px; background: #2451e6; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `position: absolute` & Containing Blocks.",
          "answer": "`position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block."
        },
        {
          "prompt": "Fix this mistake: `.badge { position: absolute; top: 0; right: 0; } /* forgot position: relative on card! */`",
          "answer": ".card { position: relative; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``position: absolute` & Containing Blocks`?",
      "options": [
        "`position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) aga",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `position: absolute` removes the box from flow and resolves offsets (`top`, `right`, `bottom`, `left`, `inset`) against its nearest ancestor containing block. (Transformed (`transform`) or `filter`ed parents also capture `fixed` or `absolute` children unexpectedly.)"
    },
    "labId": "lab-positioning"
  },
  {
    "id": "m11-l05",
    "moduleId": "m11",
    "order": 5,
    "title": "`position: fixed`, `position: sticky` & `inset` Shorthand",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l04"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "`position:"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Keep navigation bars pinned at top with `sticky` without blocking flow, or anchor modals full-screen with `fixed; inset: 0`.",
    "definition": "`fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`.",
    "whyItExists": "A parent with `overflow: hidden` breaks `position: sticky` silently!",
    "syntax": {
      "code": ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }",
      "language": "css",
      "highlights": [
        "`position: fixed`, `position: sticky` & `inset` Shorthand"
      ]
    },
    "lineByLine": [
      {
        "line": ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }",
        "explanation": "Executes or declares `.sticky-head { position: sticky; top: 0; background:` as part of ``position: fixed`, `position: sticky` & `inset` Shorthand`."
      }
    ],
    "whenAndWhere": [
      "Use `position: fixed`, `position: sticky` & `inset` Shorthand when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `position: fixed`, `position: sticky` & `inset` Shorthand for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``position: fixed`, `position: sticky` & `inset` Shorthand` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div style=\"height:120px;overflow:auto;border:1px solid #ccc\"><div class=\"sticky-head\">Sticky Header</div><p>Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</p></div>",
      "css": ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``position: fixed`, `position: sticky` & `inset` Shorthand` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`position: fixed`, `position: sticky` & `inset` Shorthand",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `position: fixed`, `position: sticky` & `inset` Shorthand",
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
        "wrongCode": ".main { overflow: hidden; } header { position: sticky; top: 0; }",
        "whyItFails": "`overflow: hidden` on an ancestor disables sticky pinning (prefer `overflow: clip`).",
        "correctedCode": "Remove `overflow: hidden` on ancestors or switch to `overflow: clip`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `position: fixed`, `position: sticky` & `inset` Shorthand -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `position: fixed`, `position: sticky` & `inset` Shorthand inside the starter workspace.",
          "hints": [
            "Recall the core role of `position: fixed`, `position: sticky` & `inset` Shorthand: `fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`.",
            "Check the syntax key tokens: `position: fixed`, `position: sticky` & `inset` Shorthand.",
            "Begin with: .sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }",
            "Full working snippet:\n.sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".sticky-head",
            "description": "Rendered output includes a valid target element for `position: fixed`, `position: sticky` & `inset` Shorthand."
          },
          "solutionSnippet": ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `position: fixed`, `position: sticky` & `inset` Shorthand and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div style=\"height:120px;overflow:auto;border:1px solid #ccc\"><div class=\"sticky-head\">Sticky Header</div><p>Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".sticky-head",
            "description": "Structure or style constraint verified for `position: fixed`, `position: sticky` & `inset` Shorthand."
          },
          "solutionSnippet": ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``position: fixed`, `position: sticky` & `inset` Shorthand` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``position: fixed`, `position: sticky` & `inset` Shorthand` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".sticky-head",
          "description": "Rendered output includes a valid target element for `position: fixed`, `position: sticky` & `inset` Shorthand."
        },
        {
          "kind": "dom-exists",
          "selector": ".sticky-head",
          "description": "Structure or style constraint verified for `position: fixed`, `position: sticky` & `inset` Shorthand."
        }
      ],
      "sampleSolution": {
        "html": "<div style=\"height:120px;overflow:auto;border:1px solid #ccc\"><div class=\"sticky-head\">Sticky Header</div><p>Line 1<br>Line 2<br>Line 3<br>Line 4<br>Line 5<br>Line 6</p></div>",
        "css": ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `position: fixed`, `position: sticky` & `inset` Shorthand and state its primary syntax or role.",
          "modelAnswer": "`fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`."
        },
        {
          "marks": 5,
          "question": "Explain why `position: fixed`, `position: sticky` & `inset` Shorthand exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "A parent with `overflow: hidden` breaks `position: sticky` silently! Example: `.sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``position: fixed`, `position: sticky` & `inset` Shorthand` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `position: fixed`, `position: sticky` & `inset` Shorthand in one sentence?",
          "answer": "`fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`."
        },
        {
          "question": "What common bug happens with `position: fixed`, `position: sticky` & `inset` Shorthand and how do you fix it?",
          "answer": "`overflow: hidden` on an ancestor disables sticky pinning (prefer `overflow: clip`)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`.",
        "Why: A parent with `overflow: hidden` breaks `position: sticky` silently!",
        "Watch out: `overflow: hidden` on an ancestor disables sticky pinning (prefer `overflow: clip`)."
      ],
      "keySyntax": [
        ".sticky-head { position: sticky; top: 0; background: #ebf0fe; padding: 8px; border-bottom: 1px solid #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `position: fixed`, `position: sticky` & `inset` Shorthand.",
          "answer": "`fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`."
        },
        {
          "prompt": "Fix this mistake: `.main { overflow: hidden; } header { position: sticky; top: 0; }`",
          "answer": "Remove `overflow: hidden` on ancestors or switch to `overflow: clip`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``position: fixed`, `position: sticky` & `inset` Shorthand`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` ins",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `fixed` anchors to the viewport across scroll; `sticky` flows normally until reaching a threshold like `top: 0` inside its parent; `inset: 0` sets all four physical edges to `0`. (A parent with `overflow: hidden` breaks `position: sticky` silently!)"
    }
  },
  {
    "id": "m11-l06",
    "moduleId": "m11",
    "order": 6,
    "title": "`z-index` & Stacking Contexts Explained",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l05"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "`z-index`"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Why does `z-index: 99999` sometimes sit BEHIND a `z-index: 2` sibling? Stacking contexts!",
    "definition": "A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order.",
    "whyItExists": "Debugging `z-index` means checking ancestors for `opacity < 1` or `transform` and adding `isolation: isolate` intentionally.",
    "syntax": {
      "code": ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }\n.ctx-a .kid { position: relative; z-index: 9999; }\n.ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }",
      "language": "css",
      "highlights": [
        "`z-index` & Stacking Contexts Explained"
      ]
    },
    "lineByLine": [
      {
        "line": ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }",
        "explanation": "Executes or declares `.ctx-a { position: relative; z-index: 1; background:` as part of ``z-index` & Stacking Contexts Explained`."
      },
      {
        "line": ".ctx-a .kid { position: relative; z-index: 9999; }",
        "explanation": "Executes or declares `.ctx-a .kid { position: relative; z-index: 9999; }` as part of ``z-index` & Stacking Contexts Explained`."
      },
      {
        "line": ".ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }",
        "explanation": "Executes or declares `.ctx-b { position: relative; z-index: 2; margin-top:` as part of ``z-index` & Stacking Contexts Explained`."
      }
    ],
    "whenAndWhere": [
      "Use `z-index` & Stacking Contexts Explained when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `z-index` & Stacking Contexts Explained for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``z-index` & Stacking Contexts Explained` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"ctx-a\"><span class=\"kid\">Ctx A (z:1, kid z:9999)</span></div><div class=\"ctx-b\">Ctx B (z:2) sits on top!</div>",
      "css": ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }\n.ctx-a .kid { position: relative; z-index: 9999; }\n.ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``z-index` & Stacking Contexts Explained` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`z-index` & Stacking Contexts Explained",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `z-index` & Stacking Contexts Explained",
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
        "wrongCode": ".modal-backdrop { z-index: 999999; } /* inside a transformed card */",
        "whyItFails": "Trapped inside parent's stacking context.",
        "correctedCode": "Render modals in `<dialog>` (Top Layer) or at root context with named `--z-modal` tokens."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `z-index` & Stacking Contexts Explained -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `z-index` & Stacking Contexts Explained inside the starter workspace.",
          "hints": [
            "Recall the core role of `z-index` & Stacking Contexts Explained: A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order.",
            "Check the syntax key tokens: `z-index` & Stacking Contexts Explained.",
            "Begin with: .ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }",
            "Full working snippet:\n.ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }\n.ctx-a .kid { position: relative; z-index: 9999; }\n.ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".ctx-b",
            "description": "Rendered output includes a valid target element for `z-index` & Stacking Contexts Explained."
          },
          "solutionSnippet": ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }\n.ctx-a .kid { position: relative; z-index: 9999; }\n.ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `z-index` & Stacking Contexts Explained and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"ctx-a\"><span class=\"kid\">Ctx A (z:1, kid z:9999)</span></div><div class=\"ctx-b\">Ctx B (z:2) sits on top!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".ctx-b",
            "description": "Structure or style constraint verified for `z-index` & Stacking Contexts Explained."
          },
          "solutionSnippet": ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }\n.ctx-a .kid { position: relative; z-index: 9999; }\n.ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``z-index` & Stacking Contexts Explained` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``z-index` & Stacking Contexts Explained` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".ctx-b",
          "description": "Rendered output includes a valid target element for `z-index` & Stacking Contexts Explained."
        },
        {
          "kind": "dom-exists",
          "selector": ".ctx-b",
          "description": "Structure or style constraint verified for `z-index` & Stacking Contexts Explained."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"ctx-a\"><span class=\"kid\">Ctx A (z:1, kid z:9999)</span></div><div class=\"ctx-b\">Ctx B (z:2) sits on top!</div>",
        "css": ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }\n.ctx-a .kid { position: relative; z-index: 9999; }\n.ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `z-index` & Stacking Contexts Explained and state its primary syntax or role.",
          "modelAnswer": "A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order."
        },
        {
          "marks": 5,
          "question": "Explain why `z-index` & Stacking Contexts Explained exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Debugging `z-index` means checking ancestors for `opacity < 1` or `transform` and adding `isolation: isolate` intentionally. Example: `.ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``z-index` & Stacking Contexts Explained` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `z-index` & Stacking Contexts Explained in one sentence?",
          "answer": "A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order."
        },
        {
          "question": "What common bug happens with `z-index` & Stacking Contexts Explained and how do you fix it?",
          "answer": "Trapped inside parent's stacking context."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order.",
        "Why: Debugging `z-index` means checking ancestors for `opacity < 1` or `transform` and adding `isolation: isolate` intentionally.",
        "Watch out: Trapped inside parent's stacking context."
      ],
      "keySyntax": [
        ".ctx-a { position: relative; z-index: 1; background: #2451e6; color: #fff; padding: 12px; width: 160px; }",
        ".ctx-a .kid { position: relative; z-index: 9999; }",
        ".ctx-b { position: relative; z-index: 2; margin-top: -12px; margin-left: 40px; background: #0f766e; color: #fff; padding: 12px; width: 160px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `z-index` & Stacking Contexts Explained.",
          "answer": "A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order."
        },
        {
          "prompt": "Fix this mistake: `.modal-backdrop { z-index: 999999; } /* inside a transformed card */`",
          "answer": "Render modals in `<dialog>` (Top Layer) or at root context with named `--z-modal` tokens."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``z-index` & Stacking Contexts Explained`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: A stacking context groups descendants into one paint layer (`position + z-index != auto`, `opacity < 1`, `transform`, `filter`, `isolation: isolate`); children can never paint outside their parent's context order. (Debugging `z-index` means checking ancestors for `opacity < 1` or `transform` and adding `isolation: isolate` intentionally.)"
    },
    "labId": "lab-stacking-context"
  },
  {
    "id": "m11-l07",
    "moduleId": "m11",
    "order": 7,
    "title": "Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l06"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "modern"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Top-layer elements render automatically above every `z-index` in the page without escape hacks.",
    "definition": "Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively.",
    "whyItExists": "Check `caniuse` / `@supports (anchor-name: --x)` before shipping anchor positioning broadly.",
    "syntax": {
      "code": "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>\n<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>",
      "language": "css",
      "highlights": [
        "Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning"
      ]
    },
    "lineByLine": [
      {
        "line": "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>",
        "explanation": "Executes or declares `<button popovertarget=\"pop-demo\">Open Popover (Top L` as part of `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning`."
      },
      {
        "line": "<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>",
        "explanation": "Executes or declares `<div id=\"pop-demo\" popover style=\"padding:10px;borde` as part of `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning`."
      }
    ],
    "whenAndWhere": [
      "Use Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button popovertarget=\"pop-demo\">Open Top-Layer Popover</button><div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">Top-layer element floats cleanly above everything!</div>",
      "css": "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>\n<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>",
      "js": "",
      "description": "Modify the code tabs to observe how `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning",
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
        "wrongCode": "/* Fighting z-index: 100000 vs 100001 across tooltips inside overflow-hidden cards */",
        "whyItFails": "Overflow clipping cuts off absolute tooltips cleanly avoided by Top Layer.",
        "correctedCode": "Use `[popover]` or `<dialog>` Top Layer."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning inside the starter workspace.",
          "hints": [
            "Recall the core role of Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning: Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively.",
            "Check the syntax key tokens: Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning.",
            "Begin with: <button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>",
            "Full working snippet:\n<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>\n<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[popover]",
            "description": "Rendered output includes a valid target element for Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning."
          },
          "solutionSnippet": "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>\n<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button popovertarget=\"pop-demo\">Open Top-Layer Popover</button><div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">Top-layer element floats cleanly above everything!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[popover]",
            "description": "Structure or style constraint verified for Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning."
          },
          "solutionSnippet": "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>\n<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "[popover]",
          "description": "Rendered output includes a valid target element for Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning."
        },
        {
          "kind": "dom-exists",
          "selector": "[popover]",
          "description": "Structure or style constraint verified for Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning."
        }
      ],
      "sampleSolution": {
        "html": "<button popovertarget=\"pop-demo\">Open Top-Layer Popover</button><div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">Top-layer element floats cleanly above everything!</div>",
        "css": "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>\n<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning and state its primary syntax or role.",
          "modelAnswer": "Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively."
        },
        {
          "marks": 5,
          "question": "Explain why Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Check `caniuse` / `@supports (anchor-name: --x)` before shipping anchor positioning broadly. Example: `<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning in one sentence?",
          "answer": "Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively."
        },
        {
          "question": "What common bug happens with Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning and how do you fix it?",
          "answer": "Overflow clipping cuts off absolute tooltips cleanly avoided by Top Layer."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively.",
        "Why: Check `caniuse` / `@supports (anchor-name: --x)` before shipping anchor positioning broadly.",
        "Watch out: Overflow clipping cuts off absolute tooltips cleanly avoided by Top Layer."
      ],
      "keySyntax": [
        "<button popovertarget=\"pop-demo\">Open Popover (Top Layer)</button>",
        "<div id=\"pop-demo\" popover style=\"padding:10px;border:1px solid #2451e6\">No z-index needed!</div>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning.",
          "answer": "Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively."
        },
        {
          "prompt": "Fix this mistake: `/* Fighting z-index: 100000 vs 100001 across tooltips inside overflow-hidden cards */`",
          "answer": "Use `[popover]` or `<dialog>` Top Layer."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Browsers place `dialog.showModal()` and `[popover]` in the dedicated Top Layer, ignoring ancestor `overflow: hidden` and `z-index`; CSS Anchor Positioning (`anchor-name`, `position-anchor`) tethers tooltips natively. (Check `caniuse` / `@supports (anchor-name: --x)` before shipping anchor positioning broadly.)"
    },
    "standardClarification": "MDN Baseline note: CSS Anchor Positioning (`anchor-name`, `position-anchor`) is emerging; wrap progressive enhancements in `@supports (anchor-name: --x)`."
  },
  {
    "id": "m11-l08",
    "moduleId": "m11",
    "order": 8,
    "title": "Floats (`float`), `clear` & Modern Layout Role",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l07"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "floats"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Floats once hacked multi-column pages, yet today Flexbox and Grid own layout while `float` wraps prose around images.",
    "definition": "`float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing.",
    "whyItExists": "Wrap text around articles cleanly using `float` + `shape-outside: circle(50%)`, never whole navbars.",
    "syntax": {
      "code": ".wrap { display: flow-root; }\n.badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }",
      "language": "css",
      "highlights": [
        "Floats (`float`), `clear` & Modern Layout Role"
      ]
    },
    "lineByLine": [
      {
        "line": ".wrap { display: flow-root; }",
        "explanation": "Executes or declares `.wrap { display: flow-root; }` as part of `Floats (`float`), `clear` & Modern Layout Role`."
      },
      {
        "line": ".badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }",
        "explanation": "Executes or declares `.badge-fl { float: left; width: 48px; height: 48px; ` as part of `Floats (`float`), `clear` & Modern Layout Role`."
      }
    ],
    "whenAndWhere": [
      "Use Floats (`float`), `clear` & Modern Layout Role when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Floats (`float`), `clear` & Modern Layout Role for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Floats (`float`), `clear` & Modern Layout Role` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"wrap\"><div class=\"badge-fl\">IMG</div><p>Article prose flows neatly around the floated block while parent wraps cleanly via flow-root.</p></div>",
      "css": ".wrap { display: flow-root; }\n.badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Floats (`float`), `clear` & Modern Layout Role` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Floats (`float`), `clear` & Modern Layout Role",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Floats (`float`), `clear` & Modern Layout Role",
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
        "wrongCode": ".nav-item { float: left; } .row::after { clear: both; } /* building entire site layout with floats */",
        "whyItFails": "Brittle clearfix heights and poor vertical centering compared to Flexbox.",
        "correctedCode": "Use `display: flex; align-items: center;` for navbars and keep `float` strictly for text-wrapping media."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Floats (`float`), `clear` & Modern Layout Role -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Floats (`float`), `clear` & Modern Layout Role inside the starter workspace.",
          "hints": [
            "Recall the core role of Floats (`float`), `clear` & Modern Layout Role: `float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing.",
            "Check the syntax key tokens: Floats (`float`), `clear` & Modern Layout Role.",
            "Begin with: .wrap { display: flow-root; }",
            "Full working snippet:\n.wrap { display: flow-root; }\n.badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".badge-fl",
            "description": "Rendered output includes a valid target element for Floats (`float`), `clear` & Modern Layout Role."
          },
          "solutionSnippet": ".wrap { display: flow-root; }\n.badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Floats (`float`), `clear` & Modern Layout Role and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"wrap\"><div class=\"badge-fl\">IMG</div><p>Article prose flows neatly around the floated block while parent wraps cleanly via flow-root.</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".badge-fl",
            "description": "Structure or style constraint verified for Floats (`float`), `clear` & Modern Layout Role."
          },
          "solutionSnippet": ".wrap { display: flow-root; }\n.badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Floats (`float`), `clear` & Modern Layout Role` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Floats (`float`), `clear` & Modern Layout Role` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".badge-fl",
          "description": "Rendered output includes a valid target element for Floats (`float`), `clear` & Modern Layout Role."
        },
        {
          "kind": "dom-exists",
          "selector": ".badge-fl",
          "description": "Structure or style constraint verified for Floats (`float`), `clear` & Modern Layout Role."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"wrap\"><div class=\"badge-fl\">IMG</div><p>Article prose flows neatly around the floated block while parent wraps cleanly via flow-root.</p></div>",
        "css": ".wrap { display: flow-root; }\n.badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Floats (`float`), `clear` & Modern Layout Role and state its primary syntax or role.",
          "modelAnswer": "`float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing."
        },
        {
          "marks": 5,
          "question": "Explain why Floats (`float`), `clear` & Modern Layout Role exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Wrap text around articles cleanly using `float` + `shape-outside: circle(50%)`, never whole navbars. Example: `.wrap { display: flow-root; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Floats (`float`), `clear` & Modern Layout Role` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Floats (`float`), `clear` & Modern Layout Role in one sentence?",
          "answer": "`float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing."
        },
        {
          "question": "What common bug happens with Floats (`float`), `clear` & Modern Layout Role and how do you fix it?",
          "answer": "Brittle clearfix heights and poor vertical centering compared to Flexbox."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing.",
        "Why: Wrap text around articles cleanly using `float` + `shape-outside: circle(50%)`, never whole navbars.",
        "Watch out: Brittle clearfix heights and poor vertical centering compared to Flexbox."
      ],
      "keySyntax": [
        ".wrap { display: flow-root; }",
        ".badge-fl { float: left; width: 48px; height: 48px; background: #2451e6; color: #fff; margin: 0 12px 6px 0; display: grid; place-items: center; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Floats (`float`), `clear` & Modern Layout Role.",
          "answer": "`float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing."
        },
        {
          "prompt": "Fix this mistake: `.nav-item { float: left; } .row::after { clear: both; } /* building entire site layout with floats */`",
          "answer": "Use `display: flex; align-items: center;` for navbars and keep `float` strictly for text-wrapping media."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Floats (`float`), `clear` & Modern Layout Role`?",
      "options": [
        "`float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: f",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `float: left|right` shifts an element aside so inline text wraps; `clear: both` drops below floats, and `display: flow-root` keeps parents from collapsing. (Wrap text around articles cleanly using `float` + `shape-outside: circle(50%)`, never whole navbars.)"
    }
  },
  {
    "id": "m11-l09",
    "moduleId": "m11",
    "order": 9,
    "title": "Centering Techniques Comparison",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l08"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "centering"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Centering a child cleanly inside a box takes 2 lines in Grid or Flexbox rather than `top: 50%; transform` hacks.",
    "definition": "Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`.",
    "whyItExists": "Clean, zero-overflow centering works across any dynamic content size.",
    "syntax": {
      "code": ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }",
      "language": "css",
      "highlights": [
        "Centering Techniques Comparison"
      ]
    },
    "lineByLine": [
      {
        "line": ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }",
        "explanation": "Executes or declares `.center-stage { display: grid; place-items: center; ` as part of `Centering Techniques Comparison`."
      }
    ],
    "whenAndWhere": [
      "Use Centering Techniques Comparison when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Centering Techniques Comparison for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Centering Techniques Comparison` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"center-stage\"><span style=\"background:#2451e6;color:#fff;padding:8px 14px;border-radius:6px\">Centered Both Ways</span></div>",
      "css": ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Centering Techniques Comparison` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Centering Techniques Comparison",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Centering Techniques Comparison",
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
        "wrongCode": ".child { position: absolute; top: 50%; left: 50%; } /* missing translate(-50%,-50%) */",
        "whyItFails": "Aligns the top-left corner to center instead of the element's center.",
        "correctedCode": "Prefer `display: grid; place-items: center;` on the parent container."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Centering Techniques Comparison -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Centering Techniques Comparison inside the starter workspace.",
          "hints": [
            "Recall the core role of Centering Techniques Comparison: Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`.",
            "Check the syntax key tokens: Centering Techniques Comparison.",
            "Begin with: .center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }",
            "Full working snippet:\n.center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".center-stage",
            "description": "Rendered output includes a valid target element for Centering Techniques Comparison."
          },
          "solutionSnippet": ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Centering Techniques Comparison and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"center-stage\"><span style=\"background:#2451e6;color:#fff;padding:8px 14px;border-radius:6px\">Centered Both Ways</span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".center-stage",
            "description": "Structure or style constraint verified for Centering Techniques Comparison."
          },
          "solutionSnippet": ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Centering Techniques Comparison` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Centering Techniques Comparison` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".center-stage",
          "description": "Rendered output includes a valid target element for Centering Techniques Comparison."
        },
        {
          "kind": "dom-exists",
          "selector": ".center-stage",
          "description": "Structure or style constraint verified for Centering Techniques Comparison."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"center-stage\"><span style=\"background:#2451e6;color:#fff;padding:8px 14px;border-radius:6px\">Centered Both Ways</span></div>",
        "css": ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Centering Techniques Comparison and state its primary syntax or role.",
          "modelAnswer": "Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`."
        },
        {
          "marks": 5,
          "question": "Explain why Centering Techniques Comparison exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Clean, zero-overflow centering works across any dynamic content size. Example: `.center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Centering Techniques Comparison` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Centering Techniques Comparison in one sentence?",
          "answer": "Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`."
        },
        {
          "question": "What common bug happens with Centering Techniques Comparison and how do you fix it?",
          "answer": "Aligns the top-left corner to center instead of the element's center."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`.",
        "Why: Clean, zero-overflow centering works across any dynamic content size.",
        "Watch out: Aligns the top-left corner to center instead of the element's center."
      ],
      "keySyntax": [
        ".center-stage { display: grid; place-items: center; min-height: 120px; background: #f1f5f9; border-radius: 8px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Centering Techniques Comparison.",
          "answer": "Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`."
        },
        {
          "prompt": "Fix this mistake: `.child { position: absolute; top: 50%; left: 50%; } /* missing translate(-50%,-50%) */`",
          "answer": "Prefer `display: grid; place-items: center;` on the parent container."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Centering Techniques Comparison`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: cent",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Block centering uses `margin-inline: auto` on a constrained width; 2D center uses `display: grid; place-items: center;` or `display: flex; justify-content: center; align-items: center;`. (Clean, zero-overflow centering works across any dynamic content size.)"
    }
  },
  {
    "id": "m11-l10",
    "moduleId": "m11",
    "order": 10,
    "title": "Positioning Lab: Sticky Nav + Badge Card",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m11-l09"
    ],
    "bookRef": {
      "chapters": [
        14
      ],
      "pages": "108-114"
    },
    "tags": [
      "css",
      "positioning"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Integrate `sticky` navigation, `relative` card anchor, and `absolute` notification badge cleanly.",
    "definition": "Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference.",
    "whyItExists": "Frequent practical UI pattern tested in coursework.",
    "syntax": {
      "code": ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }\n.item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
      "language": "css",
      "highlights": [
        "Positioning Lab: Sticky Nav + Badge Card"
      ]
    },
    "lineByLine": [
      {
        "line": ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }",
        "explanation": "Executes or declares `.item-card { position: relative; border: 1px solid #` as part of `Positioning Lab: Sticky Nav + Badge Card`."
      },
      {
        "line": ".item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
        "explanation": "Executes or declares `.item-badge { position: absolute; inset: -8px 12px a` as part of `Positioning Lab: Sticky Nav + Badge Card`."
      }
    ],
    "whenAndWhere": [
      "Use Positioning Lab: Sticky Nav + Badge Card when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Positioning Lab: Sticky Nav + Badge Card for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Positioning Lab: Sticky Nav + Badge Card` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"item-card\" style=\"margin-top:12px\"><span class=\"item-badge\">3 Due</span>Positioned Card Recipe</div>",
      "css": ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }\n.item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Positioning Lab: Sticky Nav + Badge Card` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Positioning Lab: Sticky Nav + Badge Card",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Positioning Lab: Sticky Nav + Badge Card",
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
        "wrongCode": ".item-badge { position: fixed; top: 0; right: 0; } /* when meant for a card */",
        "whyItFails": "Sticks badge to browser viewport edge rather than the card.",
        "correctedCode": "Use `position: relative` on card + `position: absolute` on badge."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Positioning Lab: Sticky Nav + Badge Card -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Positioning Lab: Sticky Nav + Badge Card inside the starter workspace.",
          "hints": [
            "Recall the core role of Positioning Lab: Sticky Nav + Badge Card: Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference.",
            "Check the syntax key tokens: Positioning Lab: Sticky Nav + Badge Card.",
            "Begin with: .item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }",
            "Full working snippet:\n.item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }\n.item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".item-badge",
            "description": "Rendered output includes a valid target element for Positioning Lab: Sticky Nav + Badge Card."
          },
          "solutionSnippet": ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }\n.item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Positioning Lab: Sticky Nav + Badge Card and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"item-card\" style=\"margin-top:12px\"><span class=\"item-badge\">3 Due</span>Positioned Card Recipe</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".item-badge",
            "description": "Structure or style constraint verified for Positioning Lab: Sticky Nav + Badge Card."
          },
          "solutionSnippet": ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }\n.item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Positioning Lab: Sticky Nav + Badge Card` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Positioning Lab: Sticky Nav + Badge Card` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".item-badge",
          "description": "Rendered output includes a valid target element for Positioning Lab: Sticky Nav + Badge Card."
        },
        {
          "kind": "dom-exists",
          "selector": ".item-badge",
          "description": "Structure or style constraint verified for Positioning Lab: Sticky Nav + Badge Card."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"item-card\" style=\"margin-top:12px\"><span class=\"item-badge\">3 Due</span>Positioned Card Recipe</div>",
        "css": ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }\n.item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Positioning Lab: Sticky Nav + Badge Card and state its primary syntax or role.",
          "modelAnswer": "Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference."
        },
        {
          "marks": 5,
          "question": "Explain why Positioning Lab: Sticky Nav + Badge Card exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Frequent practical UI pattern tested in coursework. Example: `.item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Positioning Lab: Sticky Nav + Badge Card` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Positioning Lab: Sticky Nav + Badge Card in one sentence?",
          "answer": "Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference."
        },
        {
          "question": "What common bug happens with Positioning Lab: Sticky Nav + Badge Card and how do you fix it?",
          "answer": "Sticks badge to browser viewport edge rather than the card."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference.",
        "Why: Frequent practical UI pattern tested in coursework.",
        "Watch out: Sticks badge to browser viewport edge rather than the card."
      ],
      "keySyntax": [
        ".item-card { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px; }",
        ".item-badge { position: absolute; inset: -8px 12px auto auto; background: #b91c1c; color: #fff; font-size: 11px; padding: 2px 8px; border-radius: 99px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Positioning Lab: Sticky Nav + Badge Card.",
          "answer": "Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference."
        },
        {
          "prompt": "Fix this mistake: `.item-badge { position: fixed; top: 0; right: 0; } /* when meant for a card */`",
          "answer": "Use `position: relative` on card + `position: absolute` on badge."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Positioning Lab: Sticky Nav + Badge Card`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout inte",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Combining `sticky` headers with `relative`/`absolute` badge anchors creates modern interfaces with zero layout interference. (Frequent practical UI pattern tested in coursework.)"
    }
  }
];
