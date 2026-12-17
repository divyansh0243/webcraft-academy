import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m07-l01",
    "moduleId": "m07",
    "order": 1,
    "title": "What Is CSS & Rule Syntax (`selector { property: value; }`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "what"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Cascading Style Sheets describe colors, fonts, spacing, and layouts while keeping semantic HTML untouched.",
    "definition": "A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules.",
    "whyItExists": "Fault-tolerant parsing lets modern browsers adopt new features incrementally while older browsers skip unrecognized declarations.",
    "syntax": {
      "code": "h1 {\n  color: #2451e6;\n  font-size: 1.75rem;\n}",
      "language": "css",
      "highlights": [
        "What Is CSS & Rule Syntax (`selector { property: value; }`)"
      ]
    },
    "lineByLine": [
      {
        "line": "h1 {",
        "explanation": "Executes or declares `h1 {` as part of `What Is CSS & Rule Syntax (`selector { property: value; }`)`."
      },
      {
        "line": "color: #2451e6;",
        "explanation": "Executes or declares `color: #2451e6;` as part of `What Is CSS & Rule Syntax (`selector { property: value; }`)`."
      },
      {
        "line": "font-size: 1.75rem;",
        "explanation": "Executes or declares `font-size: 1.75rem;` as part of `What Is CSS & Rule Syntax (`selector { property: value; }`)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `What Is CSS & Rule Syntax (`selector { property: value; }`)`."
      }
    ],
    "whenAndWhere": [
      "Use What Is CSS & Rule Syntax (`selector { property: value; }`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing What Is CSS & Rule Syntax (`selector { property: value; }`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `What Is CSS & Rule Syntax (`selector { property: value; }`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<h1>Styled Heading</h1><p>Inspect computed style in DevTools.</p>",
      "css": "h1 {\n  color: #2451e6;\n  font-size: 1.75rem;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `What Is CSS & Rule Syntax (`selector { property: value; }`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "What Is CSS & Rule Syntax (`selector { property: value; }`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built What Is CSS & Rule Syntax (`selector { property: value; }`)",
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
        "wrongCode": "h1 { color: #2451e6 font-size: 28px; }",
        "whyItFails": "Omitting the trailing semicolon merges two declarations and discards both lines silently.",
        "correctedCode": "h1 { color: #2451e6; font-size: 28px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: What Is CSS & Rule Syntax (`selector { property: value; }`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for What Is CSS & Rule Syntax (`selector { property: value; }`) inside the starter workspace.",
          "hints": [
            "Recall the core role of What Is CSS & Rule Syntax (`selector { property: value; }`): A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules.",
            "Check the syntax key tokens: What Is CSS & Rule Syntax (`selector { property: value; }`).",
            "Begin with: h1 {",
            "Full working snippet:\nh1 {\n  color: #2451e6;\n  font-size: 1.75rem;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h1",
            "description": "Rendered output includes a valid target element for What Is CSS & Rule Syntax (`selector { property: value; }`)."
          },
          "solutionSnippet": "h1 {\n  color: #2451e6;\n  font-size: 1.75rem;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for What Is CSS & Rule Syntax (`selector { property: value; }`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<h1>Styled Heading</h1><p>Inspect computed style in DevTools.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h1",
            "description": "Structure or style constraint verified for What Is CSS & Rule Syntax (`selector { property: value; }`)."
          },
          "solutionSnippet": "h1 {\n  color: #2451e6;\n  font-size: 1.75rem;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `What Is CSS & Rule Syntax (`selector { property: value; }`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `What Is CSS & Rule Syntax (`selector { property: value; }`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Rendered output includes a valid target element for What Is CSS & Rule Syntax (`selector { property: value; }`)."
        },
        {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Structure or style constraint verified for What Is CSS & Rule Syntax (`selector { property: value; }`)."
        }
      ],
      "sampleSolution": {
        "html": "<h1>Styled Heading</h1><p>Inspect computed style in DevTools.</p>",
        "css": "h1 {\n  color: #2451e6;\n  font-size: 1.75rem;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define What Is CSS & Rule Syntax (`selector { property: value; }`) and state its primary syntax or role.",
          "modelAnswer": "A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules."
        },
        {
          "marks": 5,
          "question": "Explain why What Is CSS & Rule Syntax (`selector { property: value; }`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Fault-tolerant parsing lets modern browsers adopt new features incrementally while older browsers skip unrecognized declarations. Example: `h1 {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `What Is CSS & Rule Syntax (`selector { property: value; }`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is What Is CSS & Rule Syntax (`selector { property: value; }`) in one sentence?",
          "answer": "A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules."
        },
        {
          "question": "What common bug happens with What Is CSS & Rule Syntax (`selector { property: value; }`) and how do you fix it?",
          "answer": "Omitting the trailing semicolon merges two declarations and discards both lines silently."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules.",
        "Why: Fault-tolerant parsing lets modern browsers adopt new features incrementally while older browsers skip unrecognized declarations.",
        "Watch out: Omitting the trailing semicolon merges two declarations and discards both lines silently."
      ],
      "keySyntax": [
        "h1 {",
        "color: #2451e6;",
        "font-size: 1.75rem;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of What Is CSS & Rule Syntax (`selector { property: value; }`).",
          "answer": "A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules."
        },
        {
          "prompt": "Fix this mistake: `h1 { color: #2451e6 font-size: 28px; }`",
          "answer": "h1 { color: #2451e6; font-size: 28px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `What Is CSS & Rule Syntax (`selector { property: value; }`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid prop",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: A CSS ruleset pairs a selector targeting DOM elements with a declaration block `{ property: value; }`; invalid properties or typos are ignored silently without halting later rules. (Fault-tolerant parsing lets modern browsers adopt new features incrementally while older browsers skip unrecognized declarations.)"
    }
  },
  {
    "id": "m07-l02",
    "moduleId": "m07",
    "order": 2,
    "title": "Inline, Internal `<style>` & External `<link>` CSS",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l01"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "inline,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Three ways exist to attach CSS, trading maintainability, caching, and Content Security Policy (CSP) safety.",
    "definition": "External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element.",
    "whyItExists": "A strict CSP (`style-src 'self'`) blocks `<style>` and `style=\"\"` tags to defeat CSS injection attacks.",
    "syntax": {
      "code": "<link rel=\"stylesheet\" href=\"style.css\">\n<p class=\"lead\">Prefer external stylesheets for caching and strict CSP safety.</p>",
      "language": "css",
      "highlights": [
        "Inline, Internal `<style>` & External `<link>` CSS"
      ]
    },
    "lineByLine": [
      {
        "line": "<link rel=\"stylesheet\" href=\"style.css\">",
        "explanation": "Executes or declares `<link rel=\"stylesheet\" href=\"style.css\">` as part of `Inline, Internal `<style>` & External `<link>` CSS`."
      },
      {
        "line": "<p class=\"lead\">Prefer external stylesheets for caching and strict CSP safety.</p>",
        "explanation": "Executes or declares `<p class=\"lead\">Prefer external stylesheets for cach` as part of `Inline, Internal `<style>` & External `<link>` CSS`."
      }
    ],
    "whenAndWhere": [
      "Use Inline, Internal `<style>` & External `<link>` CSS when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Inline, Internal `<style>` & External `<link>` CSS for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Inline, Internal `<style>` & External `<link>` CSS` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"demo\">\n  <h2>Inline, Internal `<style>` & External `<link>` CSS</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
      "css": ".lead { border-left: 3px solid #2451e6; padding-left: 10px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Inline, Internal `<style>` & External `<link>` CSS` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Inline, Internal `<style>` & External `<link>` CSS",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Inline, Internal `<style>` & External `<link>` CSS",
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
        "wrongCode": "<p style=\"color:red;font-size:18px\">Repeated inline styles on 50 items</p>",
        "whyItFails": "Unmaintainable duplication, cannot use `:hover` or media queries, blocked by strict CSP.",
        "correctedCode": "<p class=\"alert-text\">Styled via external stylesheet class</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Inline, Internal `<style>` & External `<link>` CSS -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Inline, Internal `<style>` & External `<link>` CSS inside the starter workspace.",
          "hints": [
            "Recall the core role of Inline, Internal `<style>` & External `<link>` CSS: External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element.",
            "Check the syntax key tokens: Inline, Internal `<style>` & External `<link>` CSS.",
            "Begin with: <link rel=\"stylesheet\" href=\"style.css\">",
            "Full working snippet:\n<link rel=\"stylesheet\" href=\"style.css\">\n<p class=\"lead\">Prefer external stylesheets for caching and strict CSP safety.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".lead",
            "description": "Rendered output includes a valid target element for Inline, Internal `<style>` & External `<link>` CSS."
          },
          "solutionSnippet": "<link rel=\"stylesheet\" href=\"style.css\">\n<p class=\"lead\">Prefer external stylesheets for caching and strict CSP safety.</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Inline, Internal `<style>` & External `<link>` CSS and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"demo\">\n  <h2>Inline, Internal `<style>` & External `<link>` CSS</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".lead",
            "description": "Structure or style constraint verified for Inline, Internal `<style>` & External `<link>` CSS."
          },
          "solutionSnippet": ".lead { border-left: 3px solid #2451e6; padding-left: 10px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Inline, Internal `<style>` & External `<link>` CSS` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Inline, Internal `<style>` & External `<link>` CSS` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".lead",
          "description": "Rendered output includes a valid target element for Inline, Internal `<style>` & External `<link>` CSS."
        },
        {
          "kind": "dom-exists",
          "selector": ".lead",
          "description": "Structure or style constraint verified for Inline, Internal `<style>` & External `<link>` CSS."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"demo\">\n  <h2>Inline, Internal `<style>` & External `<link>` CSS</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
        "css": ".lead { border-left: 3px solid #2451e6; padding-left: 10px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Inline, Internal `<style>` & External `<link>` CSS and state its primary syntax or role.",
          "modelAnswer": "External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element."
        },
        {
          "marks": 5,
          "question": "Explain why Inline, Internal `<style>` & External `<link>` CSS exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "A strict CSP (`style-src 'self'`) blocks `<style>` and `style=\"\"` tags to defeat CSS injection attacks. Example: `<link rel=\"stylesheet\" href=\"style.css\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Inline, Internal `<style>` & External `<link>` CSS` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Inline, Internal `<style>` & External `<link>` CSS in one sentence?",
          "answer": "External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element."
        },
        {
          "question": "What common bug happens with Inline, Internal `<style>` & External `<link>` CSS and how do you fix it?",
          "answer": "Unmaintainable duplication, cannot use `:hover` or media queries, blocked by strict CSP."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element.",
        "Why: A strict CSP (`style-src 'self'`) blocks `<style>` and `style=\"\"` tags to defeat CSS injection attacks.",
        "Watch out: Unmaintainable duplication, cannot use `:hover` or media queries, blocked by strict CSP."
      ],
      "keySyntax": [
        "<link rel=\"stylesheet\" href=\"style.css\">",
        "<p class=\"lead\">Prefer external stylesheets for caching and strict CSP safety.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Inline, Internal `<style>` & External `<link>` CSS.",
          "answer": "External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element."
        },
        {
          "prompt": "Fix this mistake: `<p style=\"color:red;font-size:18px\">Repeated inline styles on 50 items</p>`",
          "answer": "<p class=\"alert-text\">Styled via external stylesheet class</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Inline, Internal `<style>` & External `<link>` CSS`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: External stylesheets via `<link rel=\"stylesheet\" href=\"style.css\">` enable browser caching across pages and strict CSP compliance; `<style>` scopes to one page; inline `style=\"\"` applies high-weight styles to one element. (A strict CSP (`style-src 'self'`) blocks `<style>` and `style=\"\"` tags to defeat CSS injection attacks.)"
    }
  },
  {
    "id": "m07-l03",
    "moduleId": "m07",
    "order": 3,
    "title": "The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l02"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "the"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "When multiple CSS rules target the same property on one element, the Cascade resolves the single winner deterministically.",
    "definition": "The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins).",
    "whyItExists": "Debugging crossed-out rules in DevTools becomes trivial once Cascade order is understood.",
    "syntax": {
      "code": "p { color: #64748b; }\n.highlight { color: #0f766e; }\n#main-note { color: #2451e6; }",
      "language": "css",
      "highlights": [
        "The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)"
      ]
    },
    "lineByLine": [
      {
        "line": "p { color: #64748b; }",
        "explanation": "Executes or declares `p { color: #64748b; }` as part of `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)`."
      },
      {
        "line": ".highlight { color: #0f766e; }",
        "explanation": "Executes or declares `.highlight { color: #0f766e; }` as part of `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)`."
      }
    ],
    "whenAndWhere": [
      "Use The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"main-note\" class=\"highlight\">ID rule (1,0,0) wins over Class (0,1,0) and Type (0,0,1).</p>",
      "css": "p { color: #64748b; }\n.highlight { color: #0f766e; }\n#main-note { color: #2451e6; }",
      "js": "",
      "description": "Modify the code tabs to observe how `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)",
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
        "wrongCode": ".btn { color: red !important; } /* starting !important wars */",
        "whyItFails": "Forces every downstream author to escalate with higher specificity + `!important`.",
        "correctedCode": "@layer components { .btn { color: red; } }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) inside the starter workspace.",
          "hints": [
            "Recall the core role of The CSS Cascade Algorithm (Origin, Layer, Specificity, Order): The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins).",
            "Check the syntax key tokens: The CSS Cascade Algorithm (Origin, Layer, Specificity, Order).",
            "Begin with: p { color: #64748b; }",
            "Full working snippet:\np { color: #64748b; }\n.highlight { color: #0f766e; }\n#main-note { color: #2451e6; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#main-note",
            "description": "Rendered output includes a valid target element for The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)."
          },
          "solutionSnippet": "p { color: #64748b; }\n.highlight { color: #0f766e; }\n#main-note { color: #2451e6; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"main-note\" class=\"highlight\">ID rule (1,0,0) wins over Class (0,1,0) and Type (0,0,1).</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#main-note",
            "description": "Structure or style constraint verified for The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)."
          },
          "solutionSnippet": "p { color: #64748b; }\n.highlight { color: #0f766e; }\n#main-note { color: #2451e6; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#main-note",
          "description": "Rendered output includes a valid target element for The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)."
        },
        {
          "kind": "dom-exists",
          "selector": "#main-note",
          "description": "Structure or style constraint verified for The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"main-note\" class=\"highlight\">ID rule (1,0,0) wins over Class (0,1,0) and Type (0,0,1).</p>",
        "css": "p { color: #64748b; }\n.highlight { color: #0f766e; }\n#main-note { color: #2451e6; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) and state its primary syntax or role.",
          "modelAnswer": "The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins)."
        },
        {
          "marks": 5,
          "question": "Explain why The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Debugging crossed-out rules in DevTools becomes trivial once Cascade order is understood. Example: `p { color: #64748b; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) in one sentence?",
          "answer": "The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins)."
        },
        {
          "question": "What common bug happens with The CSS Cascade Algorithm (Origin, Layer, Specificity, Order) and how do you fix it?",
          "answer": "Forces every downstream author to escalate with higher specificity + `!important`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins).",
        "Why: Debugging crossed-out rules in DevTools becomes trivial once Cascade order is understood.",
        "Watch out: Forces every downstream author to escalate with higher specificity + `!important`."
      ],
      "keySyntax": [
        "p { color: #64748b; }",
        ".highlight { color: #0f766e; }",
        "#main-note { color: #2451e6; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of The CSS Cascade Algorithm (Origin, Layer, Specificity, Order).",
          "answer": "The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins)."
        },
        {
          "prompt": "Fix this mistake: `.btn { color: red !important; } /* starting !important wars */`",
          "answer": "@layer components { .btn { color: red; } }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selec"
      ],
      "correctIndex": 3,
      "explanation": "Correct: The Cascade evaluates: (1) Origin & importance (`!important` flips order), (2) Cascade Layers (`@layer`), (3) Selector Specificity, and (4) Source Order (later declaration wins). (Debugging crossed-out rules in DevTools becomes trivial once Cascade order is understood.)"
    },
    "labId": "lab-specificity"
  },
  {
    "id": "m07-l04",
    "moduleId": "m07",
    "order": 4,
    "title": "Specificity Weighting `(ID, Class, Type)` & `:where()`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l03"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "specificity"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Specificity assigns a three-column tuple `(a, b, c)` comparing IDs, then classes/attributes/pseudo-classes, then element types/pseudo-elements.",
    "definition": "Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight.",
    "whyItExists": "Keeping specificity flat via classes (`0,1,0`) prevents brittle selector bloat.",
    "syntax": {
      "code": "#nav .item a { color: #2451e6; } /* (1,1,1) */\n.item a      { color: #0f766e; } /* (0,1,1) */\n:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */",
      "language": "css",
      "highlights": [
        "Specificity Weighting `(ID, Class, Type)` & `:where()`"
      ]
    },
    "lineByLine": [
      {
        "line": ".item a      { color: #0f766e; } /* (0,1,1) */",
        "explanation": "Executes or declares `.item a      { color: #0f766e; } /* (0,1,1) */` as part of `Specificity Weighting `(ID, Class, Type)` & `:where()``."
      },
      {
        "line": ":where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */",
        "explanation": "Executes or declares `:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed` as part of `Specificity Weighting `(ID, Class, Type)` & `:where()``."
      }
    ],
    "whenAndWhere": [
      "Use Specificity Weighting `(ID, Class, Type)` & `:where()` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Specificity Weighting `(ID, Class, Type)` & `:where()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Specificity Weighting `(ID, Class, Type)` & `:where()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div id=\"nav\"><span class=\"item\"><a href=\"#\">Specificity Target Link</a></span></div>",
      "css": "#nav .item a { color: #2451e6; } /* (1,1,1) */\n.item a      { color: #0f766e; } /* (0,1,1) */\n:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */",
      "js": "",
      "description": "Modify the code tabs to observe how `Specificity Weighting `(ID, Class, Type)` & `:where()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Specificity Weighting `(ID, Class, Type)` & `:where()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Specificity Weighting `(ID, Class, Type)` & `:where()`",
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
        "wrongCode": "div#main ul.nav li.item a.link.active { color: blue; }",
        "whyItFails": "Over-qualified `(1,4,4)` selectors cannot be overridden cleanly later.",
        "correctedCode": ".nav-link--active { color: #2451e6; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Specificity Weighting `(ID, Class, Type)` & `:where()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Specificity Weighting `(ID, Class, Type)` & `:where()` inside the starter workspace.",
          "hints": [
            "Recall the core role of Specificity Weighting `(ID, Class, Type)` & `:where()`: Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight.",
            "Check the syntax key tokens: Specificity Weighting `(ID, Class, Type)` & `:where()`.",
            "Begin with: #nav .item a { color: #2451e6; } /* (1,1,1) */",
            "Full working snippet:\n#nav .item a { color: #2451e6; } /* (1,1,1) */\n.item a      { color: #0f766e; } /* (0,1,1) */\n:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#nav .item a",
            "description": "Rendered output includes a valid target element for Specificity Weighting `(ID, Class, Type)` & `:where()`."
          },
          "solutionSnippet": "#nav .item a { color: #2451e6; } /* (1,1,1) */\n.item a      { color: #0f766e; } /* (0,1,1) */\n:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Specificity Weighting `(ID, Class, Type)` & `:where()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div id=\"nav\"><span class=\"item\"><a href=\"#\">Specificity Target Link</a></span></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#nav .item a",
            "description": "Structure or style constraint verified for Specificity Weighting `(ID, Class, Type)` & `:where()`."
          },
          "solutionSnippet": "#nav .item a { color: #2451e6; } /* (1,1,1) */\n.item a      { color: #0f766e; } /* (0,1,1) */\n:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Specificity Weighting `(ID, Class, Type)` & `:where()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Specificity Weighting `(ID, Class, Type)` & `:where()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#nav .item a",
          "description": "Rendered output includes a valid target element for Specificity Weighting `(ID, Class, Type)` & `:where()`."
        },
        {
          "kind": "dom-exists",
          "selector": "#nav .item a",
          "description": "Structure or style constraint verified for Specificity Weighting `(ID, Class, Type)` & `:where()`."
        }
      ],
      "sampleSolution": {
        "html": "<div id=\"nav\"><span class=\"item\"><a href=\"#\">Specificity Target Link</a></span></div>",
        "css": "#nav .item a { color: #2451e6; } /* (1,1,1) */\n.item a      { color: #0f766e; } /* (0,1,1) */\n:where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Specificity Weighting `(ID, Class, Type)` & `:where()` and state its primary syntax or role.",
          "modelAnswer": "Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight."
        },
        {
          "marks": 5,
          "question": "Explain why Specificity Weighting `(ID, Class, Type)` & `:where()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Keeping specificity flat via classes (`0,1,0`) prevents brittle selector bloat. Example: `#nav .item a { color: #2451e6; } /* (1,1,1) */`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Specificity Weighting `(ID, Class, Type)` & `:where()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Specificity Weighting `(ID, Class, Type)` & `:where()` in one sentence?",
          "answer": "Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight."
        },
        {
          "question": "What common bug happens with Specificity Weighting `(ID, Class, Type)` & `:where()` and how do you fix it?",
          "answer": "Over-qualified `(1,4,4)` selectors cannot be overridden cleanly later."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight.",
        "Why: Keeping specificity flat via classes (`0,1,0`) prevents brittle selector bloat.",
        "Watch out: Over-qualified `(1,4,4)` selectors cannot be overridden cleanly later."
      ],
      "keySyntax": [
        "#nav .item a { color: #2451e6; } /* (1,1,1) */",
        ".item a      { color: #0f766e; } /* (0,1,1) */",
        ":where(#nav) a { color: #b45309; } /* (0,0,1) zeroed ID weight! */"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Specificity Weighting `(ID, Class, Type)` & `:where()`.",
          "answer": "Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight."
        },
        {
          "prompt": "Fix this mistake: `div#main ul.nav li.item a.link.active { color: blue; }`",
          "answer": ".nav-link--active { color: #2451e6; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Specificity Weighting `(ID, Class, Type)` & `:where()``?",
      "options": [
        "Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Specificity tuple `(ID, Class/Attr/Pseudo-class, Type/Pseudo-element)` compares left-to-right: `(1,0,0)` beats `(0,99,0)`; `*` and combinators add zero weight, while `:where()` zeroes its argument weight. (Keeping specificity flat via classes (`0,1,0`) prevents brittle selector bloat.)"
    },
    "labId": "lab-specificity"
  },
  {
    "id": "m07-l05",
    "moduleId": "m07",
    "order": 5,
    "title": "Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l04"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "inheritance"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Text properties flow down automatically from parent to child, while box properties like `border` and `padding` never inherit by default.",
    "definition": "Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults.",
    "whyItExists": "Writing `font: inherit` on form controls ensures `<button>` and `<input>` adopt body typography.",
    "syntax": {
      "code": "body { color: #1e293b; }\na { color: inherit; border-bottom: 1px solid currentColor; }",
      "language": "css",
      "highlights": [
        "Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)"
      ]
    },
    "lineByLine": [
      {
        "line": "body { color: #1e293b; }",
        "explanation": "Executes or declares `body { color: #1e293b; }` as part of `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)`."
      },
      {
        "line": "a { color: inherit; border-bottom: 1px solid currentColor; }",
        "explanation": "Executes or declares `a { color: inherit; border-bottom: 1px solid current` as part of `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)`."
      }
    ],
    "whenAndWhere": [
      "Use Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div style=\"color:#0f766e\">Parent color <a href=\"#\">Inherited link</a></div>",
      "css": "body { color: #1e293b; }\na { color: inherit; border-bottom: 1px solid currentColor; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)",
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
        "wrongCode": "all: initial; /* wiping default display block back to inline unexpectedly */",
        "whyItFails": "`initial` resets `display` of headings/divs to `inline` rather than restoring browser defaults (`revert`).",
        "correctedCode": "all: revert;"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`): Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults.",
            "Check the syntax key tokens: Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`).",
            "Begin with: body { color: #1e293b; }",
            "Full working snippet:\nbody { color: #1e293b; }\na { color: inherit; border-bottom: 1px solid currentColor; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a",
            "description": "Rendered output includes a valid target element for Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)."
          },
          "solutionSnippet": "body { color: #1e293b; }\na { color: inherit; border-bottom: 1px solid currentColor; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div style=\"color:#0f766e\">Parent color <a href=\"#\">Inherited link</a></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a",
            "description": "Structure or style constraint verified for Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)."
          },
          "solutionSnippet": "body { color: #1e293b; }\na { color: inherit; border-bottom: 1px solid currentColor; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "a",
          "description": "Rendered output includes a valid target element for Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)."
        },
        {
          "kind": "dom-exists",
          "selector": "a",
          "description": "Structure or style constraint verified for Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)."
        }
      ],
      "sampleSolution": {
        "html": "<div style=\"color:#0f766e\">Parent color <a href=\"#\">Inherited link</a></div>",
        "css": "body { color: #1e293b; }\na { color: inherit; border-bottom: 1px solid currentColor; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) and state its primary syntax or role.",
          "modelAnswer": "Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults."
        },
        {
          "marks": 5,
          "question": "Explain why Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Writing `font: inherit` on form controls ensures `<button>` and `<input>` adopt body typography. Example: `body { color: #1e293b; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) in one sentence?",
          "answer": "Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults."
        },
        {
          "question": "What common bug happens with Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`) and how do you fix it?",
          "answer": "`initial` resets `display` of headings/divs to `inline` rather than restoring browser defaults (`revert`)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults.",
        "Why: Writing `font: inherit` on form controls ensures `<button>` and `<input>` adopt body typography.",
        "Watch out: `initial` resets `display` of headings/divs to `inline` rather than restoring browser defaults (`revert`)."
      ],
      "keySyntax": [
        "body { color: #1e293b; }",
        "a { color: inherit; border-bottom: 1px solid currentColor; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`).",
          "answer": "Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults."
        },
        {
          "prompt": "Fix this mistake: `all: initial; /* wiping default display block back to inline unexpectedly */`",
          "answer": "all: revert;"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec de",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Keywords override cascade inheritance explicitly: `inherit` takes parent computed value, `initial` restores spec default, `unset` acts as `inherit` if inherited else `initial`, and `revert` restores user-agent defaults. (Writing `font: inherit` on form controls ensures `<button>` and `<input>` adopt body typography.)"
    }
  },
  {
    "id": "m07-l06",
    "moduleId": "m07",
    "order": 6,
    "title": "CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l05"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Picking fixed pixels vs font-relative `rem`/`em` or dynamic viewport units determines whether pages scale when users adjust browser text size.",
    "definition": "`px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height.",
    "whyItExists": "Setting `html { font-size: 100%; }` + `rem` satisfies WCAG 1.4.4 200% text resize cleanly.",
    "syntax": {
      "code": ".prose {\n  font-size: 1.05rem;\n  max-width: 60ch;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}",
      "language": "css",
      "highlights": [
        "CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`"
      ]
    },
    "lineByLine": [
      {
        "line": ".prose {",
        "explanation": "Executes or declares `.prose {` as part of `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``."
      },
      {
        "line": "font-size: 1.05rem;",
        "explanation": "Executes or declares `font-size: 1.05rem;` as part of `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``."
      },
      {
        "line": "max-width: 60ch;",
        "explanation": "Executes or declares `max-width: 60ch;` as part of `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``."
      },
      {
        "line": "padding: 1rem;",
        "explanation": "Executes or declares `padding: 1rem;` as part of `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``."
      },
      {
        "line": "border: 1px solid #cbd5e1;",
        "explanation": "Executes or declares `border: 1px solid #cbd5e1;` as part of `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``."
      }
    ],
    "whenAndWhere": [
      "Use CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<article class=\"prose\">Readable 60ch line measure with rem padding.</article>",
      "css": ".prose {\n  font-size: 1.05rem;\n  max-width: 60ch;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`",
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
        "wrongCode": "html { font-size: 62.5%; } p { font-size: 16px; }",
        "whyItFails": "Mixing hardcoded `px` text overrides user accessibility preferences.",
        "correctedCode": "p { font-size: 1rem; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`: `px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height.",
            "Check the syntax key tokens: CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`.",
            "Begin with: .prose {",
            "Full working snippet:\n.prose {\n  font-size: 1.05rem;\n  max-width: 60ch;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".prose",
            "description": "Rendered output includes a valid target element for CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`."
          },
          "solutionSnippet": ".prose {\n  font-size: 1.05rem;\n  max-width: 60ch;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<article class=\"prose\">Readable 60ch line measure with rem padding.</article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".prose",
            "description": "Structure or style constraint verified for CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`."
          },
          "solutionSnippet": ".prose {\n  font-size: 1.05rem;\n  max-width: 60ch;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".prose",
          "description": "Rendered output includes a valid target element for CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`."
        },
        {
          "kind": "dom-exists",
          "selector": ".prose",
          "description": "Structure or style constraint verified for CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`."
        }
      ],
      "sampleSolution": {
        "html": "<article class=\"prose\">Readable 60ch line measure with rem padding.</article>",
        "css": ".prose {\n  font-size: 1.05rem;\n  max-width: 60ch;\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` and state its primary syntax or role.",
          "modelAnswer": "`px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Setting `html { font-size: 100%; }` + `rem` satisfies WCAG 1.4.4 200% text resize cleanly. Example: `.prose {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` in one sentence?",
          "answer": "`px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height."
        },
        {
          "question": "What common bug happens with CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh` and how do you fix it?",
          "answer": "Mixing hardcoded `px` text overrides user accessibility preferences."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height.",
        "Why: Setting `html { font-size: 100%; }` + `rem` satisfies WCAG 1.4.4 200% text resize cleanly.",
        "Watch out: Mixing hardcoded `px` text overrides user accessibility preferences."
      ],
      "keySyntax": [
        ".prose {",
        "font-size: 1.05rem;",
        "max-width: 60ch;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`.",
          "answer": "`px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height."
        },
        {
          "prompt": "Fix this mistake: `html { font-size: 62.5%; } p { font-size: 16px; }`",
          "answer": "p { font-size: 1rem; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `px` defines 1/96in hairline units; `rem` scales relative to root `<html>` font size (default 16px), `em` to local font size, `ch` to zero-glyph width (65ch reading width), and `dvh` tracks dynamic mobile viewport height. (Setting `html { font-size: 100%; }` + `rem` satisfies WCAG 1.4.4 200% text resize cleanly.)"
    },
    "labId": "lab-css-units"
  },
  {
    "id": "m07-l07",
    "moduleId": "m07",
    "order": 7,
    "title": "CSS Custom Properties (Variables) & Dynamic Theming",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l06"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Custom properties (`--brand: #2451e6`) declare cascade-aware design tokens readable everywhere with `var(--brand)`.",
    "definition": "Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`.",
    "whyItExists": "Changing `--accent` in `:root` updates an entire interface instantly without rebuilding.",
    "syntax": {
      "code": ":root { --accent: #2451e6; --bg: #faf9f6; }\n.theme-btn {\n  background: var(--accent);\n  color: var(--btn-fg, #ffffff);\n  padding: 8px 14px;\n  border: 0;\n  border-radius: 6px;\n}",
      "language": "css",
      "highlights": [
        "CSS Custom Properties (Variables) & Dynamic Theming"
      ]
    },
    "lineByLine": [
      {
        "line": ":root { --accent: #2451e6; --bg: #faf9f6; }",
        "explanation": "Executes or declares `:root { --accent: #2451e6; --bg: #faf9f6; }` as part of `CSS Custom Properties (Variables) & Dynamic Theming`."
      },
      {
        "line": ".theme-btn {",
        "explanation": "Executes or declares `.theme-btn {` as part of `CSS Custom Properties (Variables) & Dynamic Theming`."
      },
      {
        "line": "background: var(--accent);",
        "explanation": "Executes or declares `background: var(--accent);` as part of `CSS Custom Properties (Variables) & Dynamic Theming`."
      },
      {
        "line": "color: var(--btn-fg, #ffffff);",
        "explanation": "Executes or declares `color: var(--btn-fg, #ffffff);` as part of `CSS Custom Properties (Variables) & Dynamic Theming`."
      },
      {
        "line": "padding: 8px 14px;",
        "explanation": "Executes or declares `padding: 8px 14px;` as part of `CSS Custom Properties (Variables) & Dynamic Theming`."
      },
      {
        "line": "border: 0;",
        "explanation": "Executes or declares `border: 0;` as part of `CSS Custom Properties (Variables) & Dynamic Theming`."
      }
    ],
    "whenAndWhere": [
      "Use CSS Custom Properties (Variables) & Dynamic Theming when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Custom Properties (Variables) & Dynamic Theming for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Custom Properties (Variables) & Dynamic Theming` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button class=\"theme-btn\">Token-Styled Button</button>",
      "css": ":root { --accent: #2451e6; --bg: #faf9f6; }\n.theme-btn {\n  background: var(--accent);\n  color: var(--btn-fg, #ffffff);\n  padding: 8px 14px;\n  border: 0;\n  border-radius: 6px;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Custom Properties (Variables) & Dynamic Theming` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Custom Properties (Variables) & Dynamic Theming",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Custom Properties (Variables) & Dynamic Theming",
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
        "wrongCode": ":root { --gap: 16px; } .box { margin: --gap; }",
        "whyItFails": "Reading custom properties requires the `var(...)` wrapper.",
        "correctedCode": ".box { margin: var(--gap); }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Custom Properties (Variables) & Dynamic Theming -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Custom Properties (Variables) & Dynamic Theming inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Custom Properties (Variables) & Dynamic Theming: Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`.",
            "Check the syntax key tokens: CSS Custom Properties (Variables) & Dynamic Theming.",
            "Begin with: :root { --accent: #2451e6; --bg: #faf9f6; }",
            "Full working snippet:\n:root { --accent: #2451e6; --bg: #faf9f6; }\n.theme-btn {\n  background: var(--accent);\n  color: var(--btn-fg, #ffffff);\n  padding: 8px 14px;\n  border: 0;\n  border-radius: 6px;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".theme-btn",
            "description": "Rendered output includes a valid target element for CSS Custom Properties (Variables) & Dynamic Theming."
          },
          "solutionSnippet": ":root { --accent: #2451e6; --bg: #faf9f6; }\n.theme-btn {\n  background: var(--accent);\n  color: var(--btn-fg, #ffffff);\n  padding: 8px 14px;\n  border: 0;\n  border-radius: 6px;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Custom Properties (Variables) & Dynamic Theming and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button class=\"theme-btn\">Token-Styled Button</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".theme-btn",
            "description": "Structure or style constraint verified for CSS Custom Properties (Variables) & Dynamic Theming."
          },
          "solutionSnippet": ":root { --accent: #2451e6; --bg: #faf9f6; }\n.theme-btn {\n  background: var(--accent);\n  color: var(--btn-fg, #ffffff);\n  padding: 8px 14px;\n  border: 0;\n  border-radius: 6px;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Custom Properties (Variables) & Dynamic Theming` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Custom Properties (Variables) & Dynamic Theming` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".theme-btn",
          "description": "Rendered output includes a valid target element for CSS Custom Properties (Variables) & Dynamic Theming."
        },
        {
          "kind": "dom-exists",
          "selector": ".theme-btn",
          "description": "Structure or style constraint verified for CSS Custom Properties (Variables) & Dynamic Theming."
        }
      ],
      "sampleSolution": {
        "html": "<button class=\"theme-btn\">Token-Styled Button</button>",
        "css": ":root { --accent: #2451e6; --bg: #faf9f6; }\n.theme-btn {\n  background: var(--accent);\n  color: var(--btn-fg, #ffffff);\n  padding: 8px 14px;\n  border: 0;\n  border-radius: 6px;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Custom Properties (Variables) & Dynamic Theming and state its primary syntax or role.",
          "modelAnswer": "Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Custom Properties (Variables) & Dynamic Theming exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Changing `--accent` in `:root` updates an entire interface instantly without rebuilding. Example: `:root { --accent: #2451e6; --bg: #faf9f6; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Custom Properties (Variables) & Dynamic Theming` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Custom Properties (Variables) & Dynamic Theming in one sentence?",
          "answer": "Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`."
        },
        {
          "question": "What common bug happens with CSS Custom Properties (Variables) & Dynamic Theming and how do you fix it?",
          "answer": "Reading custom properties requires the `var(...)` wrapper."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`.",
        "Why: Changing `--accent` in `:root` updates an entire interface instantly without rebuilding.",
        "Watch out: Reading custom properties requires the `var(...)` wrapper."
      ],
      "keySyntax": [
        ":root { --accent: #2451e6; --bg: #faf9f6; }",
        ".theme-btn {",
        "background: var(--accent);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Custom Properties (Variables) & Dynamic Theming.",
          "answer": "Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`."
        },
        {
          "prompt": "Fix this mistake: `:root { --gap: 16px; } .box { margin: --gap; }`",
          "answer": ".box { margin: var(--gap); }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Custom Properties (Variables) & Dynamic Theming`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across ligh"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Custom properties inherit through the DOM, accept fallback values `var(--x, fallback)`, and update live across light/dark themes or via JavaScript `setProperty`. (Changing `--accent` in `:root` updates an entire interface instantly without rebuilding.)"
    }
  },
  {
    "id": "m07-l08",
    "moduleId": "m07",
    "order": 8,
    "title": "CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l07"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Modern math functions mix incompatible units cleanly (`calc(100% - 2rem)`) and compute fluid typography (`clamp`) without media queries.",
    "definition": "`calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits.",
    "whyItExists": "`clamp(1.25rem, 1rem + 2vw, 2.25rem)` guarantees readable headlines from 320px phones to 4K monitors while keeping zoom functional.",
    "syntax": {
      "code": ".fluid-box {\n  width: min(100% - 2rem, 480px);\n  font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);\n  padding: calc(0.5rem + 8px);\n  background: #ebf0fe;\n}",
      "language": "css",
      "highlights": [
        "CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`"
      ]
    },
    "lineByLine": [
      {
        "line": ".fluid-box {",
        "explanation": "Executes or declares `.fluid-box {` as part of `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``."
      },
      {
        "line": "width: min(100% - 2rem, 480px);",
        "explanation": "Executes or declares `width: min(100% - 2rem, 480px);` as part of `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``."
      },
      {
        "line": "font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);",
        "explanation": "Executes or declares `font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);` as part of `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``."
      },
      {
        "line": "padding: calc(0.5rem + 8px);",
        "explanation": "Executes or declares `padding: calc(0.5rem + 8px);` as part of `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``."
      },
      {
        "line": "background: #ebf0fe;",
        "explanation": "Executes or declares `background: #ebf0fe;` as part of `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``."
      }
    ],
    "whenAndWhere": [
      "Use CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"fluid-box\">Fluid & bounded container via min() and clamp()</div>",
      "css": ".fluid-box {\n  width: min(100% - 2rem, 480px);\n  font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);\n  padding: calc(0.5rem + 8px);\n  background: #ebf0fe;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`",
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
        "wrongCode": "h1 { font-size: 4vw; } /* no min/max floor! */",
        "whyItFails": "Tiny 12px headings on mobile, huge 80px headings on ultrawide screens, ignores browser zoom.",
        "correctedCode": "h1 { font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem); }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`: `calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits.",
            "Check the syntax key tokens: CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`.",
            "Begin with: .fluid-box {",
            "Full working snippet:\n.fluid-box {\n  width: min(100% - 2rem, 480px);\n  font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);\n  padding: calc(0.5rem + 8px);\n  background: #ebf0fe;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".fluid-box",
            "description": "Rendered output includes a valid target element for CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`."
          },
          "solutionSnippet": ".fluid-box {\n  width: min(100% - 2rem, 480px);\n  font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);\n  padding: calc(0.5rem + 8px);\n  background: #ebf0fe;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"fluid-box\">Fluid & bounded container via min() and clamp()</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".fluid-box",
            "description": "Structure or style constraint verified for CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`."
          },
          "solutionSnippet": ".fluid-box {\n  width: min(100% - 2rem, 480px);\n  font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);\n  padding: calc(0.5rem + 8px);\n  background: #ebf0fe;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".fluid-box",
          "description": "Rendered output includes a valid target element for CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`."
        },
        {
          "kind": "dom-exists",
          "selector": ".fluid-box",
          "description": "Structure or style constraint verified for CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"fluid-box\">Fluid & bounded container via min() and clamp()</div>",
        "css": ".fluid-box {\n  width: min(100% - 2rem, 480px);\n  font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);\n  padding: calc(0.5rem + 8px);\n  background: #ebf0fe;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` and state its primary syntax or role.",
          "modelAnswer": "`calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`clamp(1.25rem, 1rem + 2vw, 2.25rem)` guarantees readable headlines from 320px phones to 4K monitors while keeping zoom functional. Example: `.fluid-box {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` in one sentence?",
          "answer": "`calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits."
        },
        {
          "question": "What common bug happens with CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()` and how do you fix it?",
          "answer": "Tiny 12px headings on mobile, huge 80px headings on ultrawide screens, ignores browser zoom."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits.",
        "Why: `clamp(1.25rem, 1rem + 2vw, 2.25rem)` guarantees readable headlines from 320px phones to 4K monitors while keeping zoom functional.",
        "Watch out: Tiny 12px headings on mobile, huge 80px headings on ultrawide screens, ignores browser zoom."
      ],
      "keySyntax": [
        ".fluid-box {",
        "width: min(100% - 2rem, 480px);",
        "font-size: clamp(1.1rem, 0.9rem + 1vw, 1.75rem);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`.",
          "answer": "`calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits."
        },
        {
          "prompt": "Fix this mistake: `h1 { font-size: 4vw; } /* no min/max floor! */`",
          "answer": "h1 { font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem); }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()``?",
      "options": [
        "`calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrain",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `calc()` evaluates mixed-unit arithmetic; `min()`/`max()` select extreme bounds; `clamp(min, ideal, max)` constrains fluid sizes between safe floor and ceiling limits. (`clamp(1.25rem, 1rem + 2vw, 2.25rem)` guarantees readable headlines from 320px phones to 4K monitors while keeping zoom functional.)"
    }
  },
  {
    "id": "m07-l09",
    "moduleId": "m07",
    "order": 9,
    "title": "Shorthand Reset Traps & Cascade `@import`/`@supports` Rules",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l08"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "shorthand"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Writing a CSS shorthand resets omitted sub-properties back to their initial values unless placed carefully.",
    "definition": "Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives.",
    "whyItExists": "Setting `background: #fff;` after `background-image: url(...)` wipes out the background image silently.",
    "syntax": {
      "code": ".card {\n  background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;\n  padding: 12px 16px;\n  border: 1px solid #cbd5e1;\n}",
      "language": "css",
      "highlights": [
        "Shorthand Reset Traps & Cascade `@import`/`@supports` Rules"
      ]
    },
    "lineByLine": [
      {
        "line": ".card {",
        "explanation": "Executes or declares `.card {` as part of `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules`."
      },
      {
        "line": "background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;",
        "explanation": "Executes or declares `background: linear-gradient(135deg, #ebf0fe, #f8fafc` as part of `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules`."
      },
      {
        "line": "padding: 12px 16px;",
        "explanation": "Executes or declares `padding: 12px 16px;` as part of `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules`."
      },
      {
        "line": "border: 1px solid #cbd5e1;",
        "explanation": "Executes or declares `border: 1px solid #cbd5e1;` as part of `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules`."
      }
    ],
    "whenAndWhere": [
      "Use Shorthand Reset Traps & Cascade `@import`/`@supports` Rules when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Shorthand Reset Traps & Cascade `@import`/`@supports` Rules for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card\">Combined background shorthand preserves gradient + fallback color.</div>",
      "css": ".card {\n  background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;\n  padding: 12px 16px;\n  border: 1px solid #cbd5e1;\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Shorthand Reset Traps & Cascade `@import`/`@supports` Rules",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Shorthand Reset Traps & Cascade `@import`/`@supports` Rules",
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
        "wrongCode": ".hero { background-image: url(hero.jpg); background: #1e293b; }",
        "whyItFails": "`background: #1e293b` resets `background-image` back to `none`.",
        "correctedCode": ".hero { background: url(hero.jpg) center / cover no-repeat, #1e293b; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Shorthand Reset Traps & Cascade `@import`/`@supports` Rules -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Shorthand Reset Traps & Cascade `@import`/`@supports` Rules inside the starter workspace.",
          "hints": [
            "Recall the core role of Shorthand Reset Traps & Cascade `@import`/`@supports` Rules: Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives.",
            "Check the syntax key tokens: Shorthand Reset Traps & Cascade `@import`/`@supports` Rules.",
            "Begin with: .card {",
            "Full working snippet:\n.card {\n  background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;\n  padding: 12px 16px;\n  border: 1px solid #cbd5e1;\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Rendered output includes a valid target element for Shorthand Reset Traps & Cascade `@import`/`@supports` Rules."
          },
          "solutionSnippet": ".card {\n  background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;\n  padding: 12px 16px;\n  border: 1px solid #cbd5e1;\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Shorthand Reset Traps & Cascade `@import`/`@supports` Rules and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card\">Combined background shorthand preserves gradient + fallback color.</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Structure or style constraint verified for Shorthand Reset Traps & Cascade `@import`/`@supports` Rules."
          },
          "solutionSnippet": ".card {\n  background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;\n  padding: 12px 16px;\n  border: 1px solid #cbd5e1;\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Rendered output includes a valid target element for Shorthand Reset Traps & Cascade `@import`/`@supports` Rules."
        },
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Structure or style constraint verified for Shorthand Reset Traps & Cascade `@import`/`@supports` Rules."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card\">Combined background shorthand preserves gradient + fallback color.</div>",
        "css": ".card {\n  background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;\n  padding: 12px 16px;\n  border: 1px solid #cbd5e1;\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Shorthand Reset Traps & Cascade `@import`/`@supports` Rules and state its primary syntax or role.",
          "modelAnswer": "Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives."
        },
        {
          "marks": 5,
          "question": "Explain why Shorthand Reset Traps & Cascade `@import`/`@supports` Rules exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Setting `background: #fff;` after `background-image: url(...)` wipes out the background image silently. Example: `.card {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Shorthand Reset Traps & Cascade `@import`/`@supports` Rules in one sentence?",
          "answer": "Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives."
        },
        {
          "question": "What common bug happens with Shorthand Reset Traps & Cascade `@import`/`@supports` Rules and how do you fix it?",
          "answer": "`background: #1e293b` resets `background-image` back to `none`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives.",
        "Why: Setting `background: #fff;` after `background-image: url(...)` wipes out the background image silently.",
        "Watch out: `background: #1e293b` resets `background-image` back to `none`."
      ],
      "keySyntax": [
        ".card {",
        "background: linear-gradient(135deg, #ebf0fe, #f8fafc) #ffffff;",
        "padding: 12px 16px;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Shorthand Reset Traps & Cascade `@import`/`@supports` Rules.",
          "answer": "Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives."
        },
        {
          "prompt": "Fix this mistake: `.hero { background-image: url(hero.jpg); background: #1e293b; }`",
          "answer": ".hero { background: url(hero.jpg) center / cover no-repeat, #1e293b; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Shorthand Reset Traps & Cascade `@import`/`@supports` Rules`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Shorthands (`margin`, `padding`, `font`, `background`, `border`) reset unspecified sub-keys; at-rules (`@media`, `@supports`, `@layer`, `@keyframes`) apply conditional or structural directives. (Setting `background: #fff;` after `background-image: url(...)` wipes out the background image silently.)"
    }
  },
  {
    "id": "m07-l10",
    "moduleId": "m07",
    "order": 10,
    "title": "Source Order & Computed Style Resolution Stages",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l09"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "source"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every CSS property travels a 6-stage resolution path before pixels hit the GPU.",
    "definition": "Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel.",
    "whyItExists": "Understanding why `2em` computes to `32px` while `width: 50%` becomes used `240px` unlocks DevTools mastery.",
    "syntax": {
      "code": ".parent { font-size: 16px; }\n.child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }",
      "language": "css",
      "highlights": [
        "Source Order & Computed Style Resolution Stages"
      ]
    },
    "lineByLine": [
      {
        "line": ".parent { font-size: 16px; }",
        "explanation": "Executes or declares `.parent { font-size: 16px; }` as part of `Source Order & Computed Style Resolution Stages`."
      },
      {
        "line": ".child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }",
        "explanation": "Executes or declares `.child { font-size: 1.25rem; border-left: 4px solid ` as part of `Source Order & Computed Style Resolution Stages`."
      }
    ],
    "whenAndWhere": [
      "Use Source Order & Computed Style Resolution Stages when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Source Order & Computed Style Resolution Stages for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Source Order & Computed Style Resolution Stages` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"parent\"><p class=\"child\">Resolved to 20px computed font-size.</p></div>",
      "css": ".parent { font-size: 16px; }\n.child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Source Order & Computed Style Resolution Stages` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Source Order & Computed Style Resolution Stages",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Source Order & Computed Style Resolution Stages",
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
        "wrongCode": "/* Expecting source order to beat higher selector specificity */",
        "whyItFails": "Source order is tie-breaker #4—only evaluated after origin, layers, and specificity tie.",
        "correctedCode": "Match or refine specificity cleanly when ordering override rules."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Source Order & Computed Style Resolution Stages -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Source Order & Computed Style Resolution Stages inside the starter workspace.",
          "hints": [
            "Recall the core role of Source Order & Computed Style Resolution Stages: Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel.",
            "Check the syntax key tokens: Source Order & Computed Style Resolution Stages.",
            "Begin with: .parent { font-size: 16px; }",
            "Full working snippet:\n.parent { font-size: 16px; }\n.child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".child",
            "description": "Rendered output includes a valid target element for Source Order & Computed Style Resolution Stages."
          },
          "solutionSnippet": ".parent { font-size: 16px; }\n.child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Source Order & Computed Style Resolution Stages and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"parent\"><p class=\"child\">Resolved to 20px computed font-size.</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".child",
            "description": "Structure or style constraint verified for Source Order & Computed Style Resolution Stages."
          },
          "solutionSnippet": ".parent { font-size: 16px; }\n.child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Source Order & Computed Style Resolution Stages` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Source Order & Computed Style Resolution Stages` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".child",
          "description": "Rendered output includes a valid target element for Source Order & Computed Style Resolution Stages."
        },
        {
          "kind": "dom-exists",
          "selector": ".child",
          "description": "Structure or style constraint verified for Source Order & Computed Style Resolution Stages."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"parent\"><p class=\"child\">Resolved to 20px computed font-size.</p></div>",
        "css": ".parent { font-size: 16px; }\n.child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Source Order & Computed Style Resolution Stages and state its primary syntax or role.",
          "modelAnswer": "Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel."
        },
        {
          "marks": 5,
          "question": "Explain why Source Order & Computed Style Resolution Stages exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Understanding why `2em` computes to `32px` while `width: 50%` becomes used `240px` unlocks DevTools mastery. Example: `.parent { font-size: 16px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Source Order & Computed Style Resolution Stages` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Source Order & Computed Style Resolution Stages in one sentence?",
          "answer": "Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel."
        },
        {
          "question": "What common bug happens with Source Order & Computed Style Resolution Stages and how do you fix it?",
          "answer": "Source order is tie-breaker #4—only evaluated after origin, layers, and specificity tie."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel.",
        "Why: Understanding why `2em` computes to `32px` while `width: 50%` becomes used `240px` unlocks DevTools mastery.",
        "Watch out: Source order is tie-breaker #4—only evaluated after origin, layers, and specificity tie."
      ],
      "keySyntax": [
        ".parent { font-size: 16px; }",
        ".child { font-size: 1.25rem; border-left: 4px solid #2451e6; padding-left: 10px; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Source Order & Computed Style Resolution Stages.",
          "answer": "Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel."
        },
        {
          "prompt": "Fix this mistake: `/* Expecting source order to beat higher selector specificity */`",
          "answer": "Match or refine specificity cleanly when ordering override rules."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Source Order & Computed Style Resolution Stages`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspe",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Browsers resolve values through Declared -> Cascaded -> Specified -> Computed -> Used -> Actual pixel stages, inspectable live inside the DevTools Computed panel. (Understanding why `2em` computes to `32px` while `width: 50%` becomes used `240px` unlocks DevTools mastery.)"
    }
  },
  {
    "id": "m07-l11",
    "moduleId": "m07",
    "order": 11,
    "title": "Cascade Debugging Playbook & Valid CSS Comments",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l10"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "cascade"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Notice CSS supports block `/* comments */` ONLY—`//` comments invalidate the next rule!",
    "definition": "Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200.",
    "whyItExists": "A single missing closing `}` silently swallows every rule below it.",
    "syntax": {
      "code": "/* Valid CSS comment */\n.status-ok { color: #15803d; font-weight: 600; }",
      "language": "css",
      "highlights": [
        "Cascade Debugging Playbook & Valid CSS Comments"
      ]
    },
    "lineByLine": [
      {
        "line": ".status-ok { color: #15803d; font-weight: 600; }",
        "explanation": "Executes or declares `.status-ok { color: #15803d; font-weight: 600; }` as part of `Cascade Debugging Playbook & Valid CSS Comments`."
      }
    ],
    "whenAndWhere": [
      "Use Cascade Debugging Playbook & Valid CSS Comments when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Cascade Debugging Playbook & Valid CSS Comments for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Cascade Debugging Playbook & Valid CSS Comments` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p class=\"status-ok\">Valid comment & declaration syntax</p>",
      "css": "/* Valid CSS comment */\n.status-ok { color: #15803d; font-weight: 600; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Cascade Debugging Playbook & Valid CSS Comments` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Cascade Debugging Playbook & Valid CSS Comments",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Cascade Debugging Playbook & Valid CSS Comments",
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
        "wrongCode": "// Inline JS comment breaks CSS rule below!\n.box { color: red; }",
        "whyItFails": "CSS treats `// ...` as malformed selector syntax, discarding `.box`.",
        "correctedCode": "/* Valid CSS comment */\n.box { color: #b91c1c; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Cascade Debugging Playbook & Valid CSS Comments -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Cascade Debugging Playbook & Valid CSS Comments inside the starter workspace.",
          "hints": [
            "Recall the core role of Cascade Debugging Playbook & Valid CSS Comments: Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200.",
            "Check the syntax key tokens: Cascade Debugging Playbook & Valid CSS Comments.",
            "Begin with: /* Valid CSS comment */",
            "Full working snippet:\n/* Valid CSS comment */\n.status-ok { color: #15803d; font-weight: 600; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".status-ok",
            "description": "Rendered output includes a valid target element for Cascade Debugging Playbook & Valid CSS Comments."
          },
          "solutionSnippet": "/* Valid CSS comment */\n.status-ok { color: #15803d; font-weight: 600; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Cascade Debugging Playbook & Valid CSS Comments and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p class=\"status-ok\">Valid comment & declaration syntax</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".status-ok",
            "description": "Structure or style constraint verified for Cascade Debugging Playbook & Valid CSS Comments."
          },
          "solutionSnippet": "/* Valid CSS comment */\n.status-ok { color: #15803d; font-weight: 600; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Cascade Debugging Playbook & Valid CSS Comments` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Cascade Debugging Playbook & Valid CSS Comments` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".status-ok",
          "description": "Rendered output includes a valid target element for Cascade Debugging Playbook & Valid CSS Comments."
        },
        {
          "kind": "dom-exists",
          "selector": ".status-ok",
          "description": "Structure or style constraint verified for Cascade Debugging Playbook & Valid CSS Comments."
        }
      ],
      "sampleSolution": {
        "html": "<p class=\"status-ok\">Valid comment & declaration syntax</p>",
        "css": "/* Valid CSS comment */\n.status-ok { color: #15803d; font-weight: 600; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Cascade Debugging Playbook & Valid CSS Comments and state its primary syntax or role.",
          "modelAnswer": "Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200."
        },
        {
          "marks": 5,
          "question": "Explain why Cascade Debugging Playbook & Valid CSS Comments exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "A single missing closing `}` silently swallows every rule below it. Example: `/* Valid CSS comment */`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Cascade Debugging Playbook & Valid CSS Comments` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Cascade Debugging Playbook & Valid CSS Comments in one sentence?",
          "answer": "Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200."
        },
        {
          "question": "What common bug happens with Cascade Debugging Playbook & Valid CSS Comments and how do you fix it?",
          "answer": "CSS treats `// ...` as malformed selector syntax, discarding `.box`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200.",
        "Why: A single missing closing `}` silently swallows every rule below it.",
        "Watch out: CSS treats `// ...` as malformed selector syntax, discarding `.box`."
      ],
      "keySyntax": [
        "/* Valid CSS comment */",
        ".status-ok { color: #15803d; font-weight: 600; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Cascade Debugging Playbook & Valid CSS Comments.",
          "answer": "Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200."
        },
        {
          "prompt": "Fix this mistake: `// Inline JS comment breaks CSS rule below!\n.box { color: red; }`",
          "answer": "/* Valid CSS comment */\n.box { color: #b91c1c; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Cascade Debugging Playbook & Valid CSS Comments`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolo"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Effective CSS debugging inspects Elements -> Styles (strikethroughs) and Computed panels, validates braces/semicolons, and checks DevTools Network `text/css` status 200. (A single missing closing `}` silently swallows every rule below it.)"
    }
  },
  {
    "id": "m07-l12",
    "moduleId": "m07",
    "order": 12,
    "title": "CSS Specificity Simulator Capstone",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m07-l11"
    ],
    "bookRef": {
      "chapters": [
        9
      ],
      "pages": "68-76"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combine rulesets of competing weights to predict and verify winning declarations cleanly.",
    "definition": "Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets.",
    "whyItExists": "Frequent B.Tech written exam and viva problem type.",
    "syntax": {
      "code": ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */\n.wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */",
      "language": "css",
      "highlights": [
        "CSS Specificity Simulator Capstone"
      ]
    },
    "lineByLine": [
      {
        "line": ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */",
        "explanation": "Executes or declares `:where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */` as part of `CSS Specificity Simulator Capstone`."
      },
      {
        "line": ".wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */",
        "explanation": "Executes or declares `.wrap .msg.priority { color: #15803d; } /* (0,2,0) <` as part of `CSS Specificity Simulator Capstone`."
      }
    ],
    "whenAndWhere": [
      "Use CSS Specificity Simulator Capstone when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Specificity Simulator Capstone for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Specificity Simulator Capstone` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div id=\"wrap\" class=\"wrap\"><p class=\"msg priority\">I evaluate green (0,2,0) because :where() zeroes #wrap!</p></div>",
      "css": ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */\n.wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Specificity Simulator Capstone` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Specificity Simulator Capstone",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Specificity Simulator Capstone",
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
        "wrongCode": "#wrap div p.msg.priority { color: green; }",
        "whyItFails": "Unnecessary over-qualification creates `(1,2,2)` specificity debt.",
        "correctedCode": ".msg--priority { color: #15803d; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Specificity Simulator Capstone -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Specificity Simulator Capstone inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Specificity Simulator Capstone: Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets.",
            "Check the syntax key tokens: CSS Specificity Simulator Capstone.",
            "Begin with: :where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */",
            "Full working snippet:\n:where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */\n.wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".msg.priority",
            "description": "Rendered output includes a valid target element for CSS Specificity Simulator Capstone."
          },
          "solutionSnippet": ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */\n.wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Specificity Simulator Capstone and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div id=\"wrap\" class=\"wrap\"><p class=\"msg priority\">I evaluate green (0,2,0) because :where() zeroes #wrap!</p></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".msg.priority",
            "description": "Structure or style constraint verified for CSS Specificity Simulator Capstone."
          },
          "solutionSnippet": ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */\n.wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Specificity Simulator Capstone` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Specificity Simulator Capstone` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".msg.priority",
          "description": "Rendered output includes a valid target element for CSS Specificity Simulator Capstone."
        },
        {
          "kind": "dom-exists",
          "selector": ".msg.priority",
          "description": "Structure or style constraint verified for CSS Specificity Simulator Capstone."
        }
      ],
      "sampleSolution": {
        "html": "<div id=\"wrap\" class=\"wrap\"><p class=\"msg priority\">I evaluate green (0,2,0) because :where() zeroes #wrap!</p></div>",
        "css": ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */\n.wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Specificity Simulator Capstone and state its primary syntax or role.",
          "modelAnswer": "Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Specificity Simulator Capstone exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Frequent B.Tech written exam and viva problem type. Example: `:where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Specificity Simulator Capstone` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Specificity Simulator Capstone in one sentence?",
          "answer": "Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets."
        },
        {
          "question": "What common bug happens with CSS Specificity Simulator Capstone and how do you fix it?",
          "answer": "Unnecessary over-qualification creates `(1,2,2)` specificity debt."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets.",
        "Why: Frequent B.Tech written exam and viva problem type.",
        "Watch out: Unnecessary over-qualification creates `(1,2,2)` specificity debt."
      ],
      "keySyntax": [
        ":where(#wrap) .msg { color: #b91c1c; } /* (0,1,0) */",
        ".wrap .msg.priority { color: #15803d; } /* (0,2,0) <- wins! */"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Specificity Simulator Capstone.",
          "answer": "Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets."
        },
        {
          "prompt": "Fix this mistake: `#wrap div p.msg.priority { color: green; }`",
          "answer": ".msg--priority { color: #15803d; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Specificity Simulator Capstone`?",
      "options": [
        "Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Predicting cascade winners across `:where()`, classes, attributes, and IDs prevents brittle `!important` escalation in multi-developer stylesheets. (Frequent B.Tech written exam and viva problem type.)"
    },
    "labId": "lab-cascade"
  }
];
