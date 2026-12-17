import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m04-l01",
    "moduleId": "m04",
    "order": 1,
    "title": "Unordered Lists (`<ul>` & `<li>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "unordered"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Whenever items share a set with no mandatory rank order—features, ingredients, navigation links—use an unordered list.",
    "definition": "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements.",
    "whyItExists": "Screen readers announce list size ('list, 4 items') automatically, improving scannability.",
    "syntax": {
      "code": "<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>",
      "language": "html",
      "highlights": [
        "Unordered Lists (`<ul>` & `<li>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<ul>",
        "explanation": "Executes or declares `<ul>` as part of `Unordered Lists (`<ul>` & `<li>`)`."
      },
      {
        "line": "<li>Semantic HTML5</li>",
        "explanation": "Executes or declares `<li>Semantic HTML5</li>` as part of `Unordered Lists (`<ul>` & `<li>`)`."
      },
      {
        "line": "<li>CSS Layout</li>",
        "explanation": "Executes or declares `<li>CSS Layout</li>` as part of `Unordered Lists (`<ul>` & `<li>`)`."
      },
      {
        "line": "<li>DOM Scripting</li>",
        "explanation": "Executes or declares `<li>DOM Scripting</li>` as part of `Unordered Lists (`<ul>` & `<li>`)`."
      },
      {
        "line": "</ul>",
        "explanation": "Executes or declares `</ul>` as part of `Unordered Lists (`<ul>` & `<li>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Unordered Lists (`<ul>` & `<li>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Unordered Lists (`<ul>` & `<li>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Unordered Lists (`<ul>` & `<li>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Unordered Lists (`<ul>` & `<li>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Unordered Lists (`<ul>` & `<li>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Unordered Lists (`<ul>` & `<li>`)",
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
        "wrongCode": "<ul><h3>Topics</h3><li>HTML</li></ul>",
        "whyItFails": "Only `<li>` (or script-supporting elements) may be direct children of `<ul>`/`<ol>`.",
        "correctedCode": "<h3>Topics</h3><ul><li>HTML</li></ul>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Unordered Lists (`<ul>` & `<li>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Unordered Lists (`<ul>` & `<li>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Unordered Lists (`<ul>` & `<li>`): `<ul>` represents an unordered bullet list whose direct children must be `<li>` elements.",
            "Check the syntax key tokens: Unordered Lists (`<ul>` & `<li>`).",
            "Begin with: <ul>",
            "Full working snippet:\n<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "ul > li",
            "description": "Rendered output includes a valid target element for Unordered Lists (`<ul>` & `<li>`)."
          },
          "solutionSnippet": "<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Unordered Lists (`<ul>` & `<li>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "ul > li",
            "description": "Structure or style constraint verified for Unordered Lists (`<ul>` & `<li>`)."
          },
          "solutionSnippet": "<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Unordered Lists (`<ul>` & `<li>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Unordered Lists (`<ul>` & `<li>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "ul > li",
          "description": "Rendered output includes a valid target element for Unordered Lists (`<ul>` & `<li>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "ul > li",
          "description": "Structure or style constraint verified for Unordered Lists (`<ul>` & `<li>`)."
        }
      ],
      "sampleSolution": {
        "html": "<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Unordered Lists (`<ul>` & `<li>`) and state its primary syntax or role.",
          "modelAnswer": "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements."
        },
        {
          "marks": 5,
          "question": "Explain why Unordered Lists (`<ul>` & `<li>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Screen readers announce list size ('list, 4 items') automatically, improving scannability. Example: `<ul>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Unordered Lists (`<ul>` & `<li>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Unordered Lists (`<ul>` & `<li>`) in one sentence?",
          "answer": "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements."
        },
        {
          "question": "What common bug happens with Unordered Lists (`<ul>` & `<li>`) and how do you fix it?",
          "answer": "Only `<li>` (or script-supporting elements) may be direct children of `<ul>`/`<ol>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements.",
        "Why: Screen readers announce list size ('list, 4 items') automatically, improving scannability.",
        "Watch out: Only `<li>` (or script-supporting elements) may be direct children of `<ul>`/`<ol>`."
      ],
      "keySyntax": [
        "<ul>",
        "<li>Semantic HTML5</li>",
        "<li>CSS Layout</li>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Unordered Lists (`<ul>` & `<li>`).",
          "answer": "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements."
        },
        {
          "prompt": "Fix this mistake: `<ul><h3>Topics</h3><li>HTML</li></ul>`",
          "answer": "<h3>Topics</h3><ul><li>HTML</li></ul>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Unordered Lists (`<ul>` & `<li>`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<ul>` represents an unordered bullet list whose direct children must be `<li>` elements. (Screen readers announce list size ('list, 4 items') automatically, improving scannability.)"
    }
  },
  {
    "id": "m04-l02",
    "moduleId": "m04",
    "order": 2,
    "title": "Ordered Lists (`<ol>`, `start`, `type`, `reversed`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l01"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "ordered"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "When sequence matters—execution steps, rankings, lab procedures—use an ordered list so the browser tracks numbering.",
    "definition": "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes.",
    "whyItExists": "Hardcoding `1. Step` inside `<p>` tags requires manual renumbering whenever items move.",
    "syntax": {
      "code": "<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>",
      "language": "html",
      "highlights": [
        "Ordered Lists (`<ol>`, `start`, `type`, `reversed`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<ol start=\"3\" type=\"1\">",
        "explanation": "Executes or declares `<ol start=\"3\" type=\"1\">` as part of `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)`."
      },
      {
        "line": "<li>Parse CSS rules</li>",
        "explanation": "Executes or declares `<li>Parse CSS rules</li>` as part of `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)`."
      },
      {
        "line": "<li>Build Render Tree</li>",
        "explanation": "Executes or declares `<li>Build Render Tree</li>` as part of `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)`."
      },
      {
        "line": "<li>Compute Layout</li>",
        "explanation": "Executes or declares `<li>Compute Layout</li>` as part of `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)`."
      },
      {
        "line": "</ol>",
        "explanation": "Executes or declares `</ol>` as part of `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)`."
      }
    ],
    "whenAndWhere": [
      "Use Ordered Lists (`<ol>`, `start`, `type`, `reversed`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Ordered Lists (`<ol>`, `start`, `type`, `reversed`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Ordered Lists (`<ol>`, `start`, `type`, `reversed`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Ordered Lists (`<ol>`, `start`, `type`, `reversed`)",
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
        "wrongCode": "<p>1. First step<br>2. Second step</p>",
        "whyItFails": "Loses list semantics and automatic numbering.",
        "correctedCode": "<ol><li>First step</li><li>Second step</li></ol>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Ordered Lists (`<ol>`, `start`, `type`, `reversed`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Ordered Lists (`<ol>`, `start`, `type`, `reversed`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Ordered Lists (`<ol>`, `start`, `type`, `reversed`): `<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes.",
            "Check the syntax key tokens: Ordered Lists (`<ol>`, `start`, `type`, `reversed`).",
            "Begin with: <ol start=\"3\" type=\"1\">",
            "Full working snippet:\n<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "ol > li",
            "description": "Rendered output includes a valid target element for Ordered Lists (`<ol>`, `start`, `type`, `reversed`)."
          },
          "solutionSnippet": "<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Ordered Lists (`<ol>`, `start`, `type`, `reversed`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "ol > li",
            "description": "Structure or style constraint verified for Ordered Lists (`<ol>`, `start`, `type`, `reversed`)."
          },
          "solutionSnippet": "<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "ol > li",
          "description": "Rendered output includes a valid target element for Ordered Lists (`<ol>`, `start`, `type`, `reversed`)."
        },
        {
          "kind": "dom-exists",
          "selector": "ol > li",
          "description": "Structure or style constraint verified for Ordered Lists (`<ol>`, `start`, `type`, `reversed`)."
        }
      ],
      "sampleSolution": {
        "html": "<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Ordered Lists (`<ol>`, `start`, `type`, `reversed`) and state its primary syntax or role.",
          "modelAnswer": "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes."
        },
        {
          "marks": 5,
          "question": "Explain why Ordered Lists (`<ol>`, `start`, `type`, `reversed`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Hardcoding `1. Step` inside `<p>` tags requires manual renumbering whenever items move. Example: `<ol start=\"3\" type=\"1\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Ordered Lists (`<ol>`, `start`, `type`, `reversed`) in one sentence?",
          "answer": "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes."
        },
        {
          "question": "What common bug happens with Ordered Lists (`<ol>`, `start`, `type`, `reversed`) and how do you fix it?",
          "answer": "Loses list semantics and automatic numbering."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes.",
        "Why: Hardcoding `1. Step` inside `<p>` tags requires manual renumbering whenever items move.",
        "Watch out: Loses list semantics and automatic numbering."
      ],
      "keySyntax": [
        "<ol start=\"3\" type=\"1\">",
        "<li>Parse CSS rules</li>",
        "<li>Build Render Tree</li>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Ordered Lists (`<ol>`, `start`, `type`, `reversed`).",
          "answer": "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes."
        },
        {
          "prompt": "Fix this mistake: `<p>1. First step<br>2. Second step</p>`",
          "answer": "<ol><li>First step</li><li>Second step</li></ol>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Ordered Lists (`<ol>`, `start`, `type`, `reversed`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `v",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes. (Hardcoding `1. Step` inside `<p>` tags requires manual renumbering whenever items move.)"
    }
  },
  {
    "id": "m04-l03",
    "moduleId": "m04",
    "order": 3,
    "title": "Description Lists (`<dl>`, `<dt>`, `<dd>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l02"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "description"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Glossaries, exam specs, and key-value metadata belong in description lists rather than ad-hoc bold spans.",
    "definition": "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables.",
    "whyItExists": "Preserves clear term-definition pairing cleanly without table overhead.",
    "syntax": {
      "code": "<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>",
      "language": "html",
      "highlights": [
        "Description Lists (`<dl>`, `<dt>`, `<dd>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<dl>",
        "explanation": "Executes or declares `<dl>` as part of `Description Lists (`<dl>`, `<dt>`, `<dd>`)`."
      },
      {
        "line": "<dt>DOM</dt>",
        "explanation": "Executes or declares `<dt>DOM</dt>` as part of `Description Lists (`<dl>`, `<dt>`, `<dd>`)`."
      },
      {
        "line": "<dd>Document Object Model tree built by the HTML parser.</dd>",
        "explanation": "Executes or declares `<dd>Document Object Model tree built by the HTML par` as part of `Description Lists (`<dl>`, `<dt>`, `<dd>`)`."
      },
      {
        "line": "<dt>CSSOM</dt>",
        "explanation": "Executes or declares `<dt>CSSOM</dt>` as part of `Description Lists (`<dl>`, `<dt>`, `<dd>`)`."
      },
      {
        "line": "<dd>CSS Object Model mapping computed style rules.</dd>",
        "explanation": "Executes or declares `<dd>CSS Object Model mapping computed style rules.</` as part of `Description Lists (`<dl>`, `<dt>`, `<dd>`)`."
      },
      {
        "line": "</dl>",
        "explanation": "Executes or declares `</dl>` as part of `Description Lists (`<dl>`, `<dt>`, `<dd>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Description Lists (`<dl>`, `<dt>`, `<dd>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Description Lists (`<dl>`, `<dt>`, `<dd>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Description Lists (`<dl>`, `<dt>`, `<dd>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Description Lists (`<dl>`, `<dt>`, `<dd>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Description Lists (`<dl>`, `<dt>`, `<dd>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Description Lists (`<dl>`, `<dt>`, `<dd>`)",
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
        "wrongCode": "<p><strong>DOM</strong> - Tree</p>",
        "whyItFails": "Missing semantic key-value association.",
        "correctedCode": "<dl><dt>DOM</dt><dd>Document tree</dd></dl>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Description Lists (`<dl>`, `<dt>`, `<dd>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Description Lists (`<dl>`, `<dt>`, `<dd>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Description Lists (`<dl>`, `<dt>`, `<dd>`): `<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables.",
            "Check the syntax key tokens: Description Lists (`<dl>`, `<dt>`, `<dd>`).",
            "Begin with: <dl>",
            "Full working snippet:\n<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "dl dt",
            "description": "Rendered output includes a valid target element for Description Lists (`<dl>`, `<dt>`, `<dd>`)."
          },
          "solutionSnippet": "<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Description Lists (`<dl>`, `<dt>`, `<dd>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "dl dd",
            "description": "Structure or style constraint verified for Description Lists (`<dl>`, `<dt>`, `<dd>`)."
          },
          "solutionSnippet": "<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Description Lists (`<dl>`, `<dt>`, `<dd>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Description Lists (`<dl>`, `<dt>`, `<dd>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "dl dt",
          "description": "Rendered output includes a valid target element for Description Lists (`<dl>`, `<dt>`, `<dd>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "dl dd",
          "description": "Structure or style constraint verified for Description Lists (`<dl>`, `<dt>`, `<dd>`)."
        }
      ],
      "sampleSolution": {
        "html": "<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Description Lists (`<dl>`, `<dt>`, `<dd>`) and state its primary syntax or role.",
          "modelAnswer": "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables."
        },
        {
          "marks": 5,
          "question": "Explain why Description Lists (`<dl>`, `<dt>`, `<dd>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Preserves clear term-definition pairing cleanly without table overhead. Example: `<dl>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Description Lists (`<dl>`, `<dt>`, `<dd>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Description Lists (`<dl>`, `<dt>`, `<dd>`) in one sentence?",
          "answer": "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables."
        },
        {
          "question": "What common bug happens with Description Lists (`<dl>`, `<dt>`, `<dd>`) and how do you fix it?",
          "answer": "Missing semantic key-value association."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables.",
        "Why: Preserves clear term-definition pairing cleanly without table overhead.",
        "Watch out: Missing semantic key-value association."
      ],
      "keySyntax": [
        "<dl>",
        "<dt>DOM</dt>",
        "<dd>Document Object Model tree built by the HTML parser.</dd>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Description Lists (`<dl>`, `<dt>`, `<dd>`).",
          "answer": "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables."
        },
        {
          "prompt": "Fix this mistake: `<p><strong>DOM</strong> - Tree</p>`",
          "answer": "<dl><dt>DOM</dt><dd>Document tree</dd></dl>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Description Lists (`<dl>`, `<dt>`, `<dd>`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value ta"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables. (Preserves clear term-definition pairing cleanly without table overhead.)"
    }
  },
  {
    "id": "m04-l04",
    "moduleId": "m04",
    "order": 4,
    "title": "Nested Lists & Multi-Level Navigation Menus",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l03"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "nested"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Sub-menus and outlined syllabi nest one list directly inside the parent `<li>` of an outer list.",
    "definition": "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`.",
    "whyItExists": "Placing an inner `<ul>` outside `<li>` creates invalid HTML that collapses improperly in screen readers.",
    "syntax": {
      "code": "<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>",
      "language": "html",
      "highlights": [
        "Nested Lists & Multi-Level Navigation Menus"
      ]
    },
    "lineByLine": [
      {
        "line": "<nav aria-label=\"Course menu\">",
        "explanation": "Executes or declares `<nav aria-label=\"Course menu\">` as part of `Nested Lists & Multi-Level Navigation Menus`."
      },
      {
        "line": "<ul>",
        "explanation": "Executes or declares `<ul>` as part of `Nested Lists & Multi-Level Navigation Menus`."
      },
      {
        "line": "<li><a href=\"#html\">HTML</a>",
        "explanation": "Executes or declares `<li><a href=\"#html\">HTML</a>` as part of `Nested Lists & Multi-Level Navigation Menus`."
      },
      {
        "line": "<ul>",
        "explanation": "Executes or declares `<ul>` as part of `Nested Lists & Multi-Level Navigation Menus`."
      },
      {
        "line": "<li><a href=\"#forms\">Forms</a></li>",
        "explanation": "Executes or declares `<li><a href=\"#forms\">Forms</a></li>` as part of `Nested Lists & Multi-Level Navigation Menus`."
      },
      {
        "line": "<li><a href=\"#tables\">Tables</a></li>",
        "explanation": "Executes or declares `<li><a href=\"#tables\">Tables</a></li>` as part of `Nested Lists & Multi-Level Navigation Menus`."
      }
    ],
    "whenAndWhere": [
      "Use Nested Lists & Multi-Level Navigation Menus when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Nested Lists & Multi-Level Navigation Menus for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Nested Lists & Multi-Level Navigation Menus` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Nested Lists & Multi-Level Navigation Menus` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Nested Lists & Multi-Level Navigation Menus",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Nested Lists & Multi-Level Navigation Menus",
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
        "wrongCode": "<ul><li>HTML</li><ul><li>Forms</li></ul></ul>",
        "whyItFails": "`<ul>` cannot be a direct child of another `<ul>`.",
        "correctedCode": "<ul><li>HTML<ul><li>Forms</li></ul></li></ul>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Nested Lists & Multi-Level Navigation Menus -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Nested Lists & Multi-Level Navigation Menus inside the starter workspace.",
          "hints": [
            "Recall the core role of Nested Lists & Multi-Level Navigation Menus: A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`.",
            "Check the syntax key tokens: Nested Lists & Multi-Level Navigation Menus.",
            "Begin with: <nav aria-label=\"Course menu\">",
            "Full working snippet:\n<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "li > ul > li",
            "description": "Rendered output includes a valid target element for Nested Lists & Multi-Level Navigation Menus."
          },
          "solutionSnippet": "<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Nested Lists & Multi-Level Navigation Menus and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "li > ul > li",
            "description": "Structure or style constraint verified for Nested Lists & Multi-Level Navigation Menus."
          },
          "solutionSnippet": "<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Nested Lists & Multi-Level Navigation Menus` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Nested Lists & Multi-Level Navigation Menus` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "li > ul > li",
          "description": "Rendered output includes a valid target element for Nested Lists & Multi-Level Navigation Menus."
        },
        {
          "kind": "dom-exists",
          "selector": "li > ul > li",
          "description": "Structure or style constraint verified for Nested Lists & Multi-Level Navigation Menus."
        }
      ],
      "sampleSolution": {
        "html": "<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Nested Lists & Multi-Level Navigation Menus and state its primary syntax or role.",
          "modelAnswer": "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`."
        },
        {
          "marks": 5,
          "question": "Explain why Nested Lists & Multi-Level Navigation Menus exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Placing an inner `<ul>` outside `<li>` creates invalid HTML that collapses improperly in screen readers. Example: `<nav aria-label=\"Course menu\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Nested Lists & Multi-Level Navigation Menus` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Nested Lists & Multi-Level Navigation Menus in one sentence?",
          "answer": "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`."
        },
        {
          "question": "What common bug happens with Nested Lists & Multi-Level Navigation Menus and how do you fix it?",
          "answer": "`<ul>` cannot be a direct child of another `<ul>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`.",
        "Why: Placing an inner `<ul>` outside `<li>` creates invalid HTML that collapses improperly in screen readers.",
        "Watch out: `<ul>` cannot be a direct child of another `<ul>`."
      ],
      "keySyntax": [
        "<nav aria-label=\"Course menu\">",
        "<ul>",
        "<li><a href=\"#html\">HTML</a>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Nested Lists & Multi-Level Navigation Menus.",
          "answer": "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`."
        },
        {
          "prompt": "Fix this mistake: `<ul><li>HTML</li><ul><li>Forms</li></ul></ul>`",
          "answer": "<ul><li>HTML<ul><li>Forms</li></ul></li></ul>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Nested Lists & Multi-Level Navigation Menus`?",
      "options": [
        "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a si",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`. (Placing an inner `<ul>` outside `<li>` creates invalid HTML that collapses improperly in screen readers.)"
    }
  },
  {
    "id": "m04-l05",
    "moduleId": "m04",
    "order": 5,
    "title": "Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l04"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "data"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Tables organize two-dimensional tabular data (timetables, marksheets) into rows and columns—never full-page visual layouts.",
    "definition": "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`).",
    "whyItExists": "Using `border-collapse: collapse` merges double borders while `<caption>` titles the table for assistive tools.",
    "syntax": {
      "code": "<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>",
      "language": "html",
      "highlights": [
        "Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<table>",
        "explanation": "Executes or declares `<table>` as part of `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)`."
      },
      {
        "line": "<caption>CSE106 Internal Marks</caption>",
        "explanation": "Executes or declares `<caption>CSE106 Internal Marks</caption>` as part of `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)`."
      },
      {
        "line": "<tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>",
        "explanation": "Executes or declares `<tr><th scope=\"col\">Student</th><th scope=\"col\">Scor` as part of `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)`."
      },
      {
        "line": "<tr><td>Aman</td><td>92</td></tr>",
        "explanation": "Executes or declares `<tr><td>Aman</td><td>92</td></tr>` as part of `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)`."
      },
      {
        "line": "</table>",
        "explanation": "Executes or declares `</table>` as part of `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; } th { background: #f1f5f9; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)",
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
        "wrongCode": "<table><tr><td><b>Course</b></td><td><b>Credits</b></td></tr></table>",
        "whyItFails": "Uses `<td>` + `<b>` instead of semantic `<th scope=\"col\">` headers.",
        "correctedCode": "<table><tr><th scope=\"col\">Course</th><th scope=\"col\">Credits</th></tr></table>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`): `<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`).",
            "Check the syntax key tokens: Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`).",
            "Begin with: <table>",
            "Full working snippet:\n<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "table caption",
            "description": "Rendered output includes a valid target element for Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)."
          },
          "solutionSnippet": "<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "th[scope]",
            "description": "Structure or style constraint verified for Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)."
          },
          "solutionSnippet": "<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "table caption",
          "description": "Rendered output includes a valid target element for Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "th[scope]",
          "description": "Structure or style constraint verified for Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)."
        }
      ],
      "sampleSolution": {
        "html": "<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>",
        "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; } th { background: #f1f5f9; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) and state its primary syntax or role.",
          "modelAnswer": "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`)."
        },
        {
          "marks": 5,
          "question": "Explain why Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `border-collapse: collapse` merges double borders while `<caption>` titles the table for assistive tools. Example: `<table>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) in one sentence?",
          "answer": "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`)."
        },
        {
          "question": "What common bug happens with Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`) and how do you fix it?",
          "answer": "Uses `<td>` + `<b>` instead of semantic `<th scope=\"col\">` headers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`).",
        "Why: Using `border-collapse: collapse` merges double borders while `<caption>` titles the table for assistive tools.",
        "Watch out: Uses `<td>` + `<b>` instead of semantic `<th scope=\"col\">` headers."
      ],
      "keySyntax": [
        "<table>",
        "<caption>CSE106 Internal Marks</caption>",
        "<tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`).",
          "answer": "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`)."
        },
        {
          "prompt": "Fix this mistake: `<table><tr><td><b>Course</b></td><td><b>Credits</b></td></tr></table>`",
          "answer": "<table><tr><th scope=\"col\">Course</th><th scope=\"col\">Credits</th></tr></table>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`). (Using `border-collapse: collapse` merges double borders while `<caption>` titles the table for assistive tools.)"
    }
  },
  {
    "id": "m04-l06",
    "moduleId": "m04",
    "order": 6,
    "title": "Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l05"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "row"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Grouping table header, body, and summary footer rows enables sticky headers, repeated print headers, and clear totals.",
    "definition": "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly.",
    "whyItExists": "Separating sections helps browsers paginate long marksheets and lets screen readers navigate headers separately.",
    "syntax": {
      "code": "<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>",
      "language": "html",
      "highlights": [
        "Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<table>",
        "explanation": "Executes or declares `<table>` as part of `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``."
      },
      {
        "line": "<caption>Semester Fee Breakdown</caption>",
        "explanation": "Executes or declares `<caption>Semester Fee Breakdown</caption>` as part of `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``."
      },
      {
        "line": "<colgroup><col><col style=\"background:#f8fafc\"></colgroup>",
        "explanation": "Executes or declares `<colgroup><col><col style=\"background:#f8fafc\"></col` as part of `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``."
      },
      {
        "line": "<thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>",
        "explanation": "Executes or declares `<thead><tr><th scope=\"col\">Item</th><th scope=\"col\">` as part of `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``."
      },
      {
        "line": "<tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>",
        "explanation": "Executes or declares `<tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>` as part of `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``."
      },
      {
        "line": "<tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>",
        "explanation": "Executes or declares `<tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td><` as part of `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``."
      }
    ],
    "whenAndWhere": [
      "Use Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`",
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
        "wrongCode": "<table><tr>Header</td></tr></table>",
        "whyItFails": "Bare text or orphan cells directly inside `<table>` get ejected above the table by parser error recovery.",
        "correctedCode": "<table><thead><tr><th>Header</th></tr></thead><tbody><tr><td>Data</td></tr></tbody></table>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` inside the starter workspace.",
          "hints": [
            "Recall the core role of Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`: `<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly.",
            "Check the syntax key tokens: Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`.",
            "Begin with: <table>",
            "Full working snippet:\n<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "thead",
            "description": "Rendered output includes a valid target element for Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`."
          },
          "solutionSnippet": "<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "tfoot",
            "description": "Structure or style constraint verified for Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`."
          },
          "solutionSnippet": "<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "thead",
          "description": "Rendered output includes a valid target element for Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`."
        },
        {
          "kind": "dom-exists",
          "selector": "tfoot",
          "description": "Structure or style constraint verified for Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`."
        }
      ],
      "sampleSolution": {
        "html": "<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>",
        "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` and state its primary syntax or role.",
          "modelAnswer": "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Separating sections helps browsers paginate long marksheets and lets screen readers navigate headers separately. Example: `<table>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` in one sentence?",
          "answer": "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly."
        },
        {
          "question": "What common bug happens with Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>` and how do you fix it?",
          "answer": "Bare text or orphan cells directly inside `<table>` get ejected above the table by parser error recovery."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly.",
        "Why: Separating sections helps browsers paginate long marksheets and lets screen readers navigate headers separately.",
        "Watch out: Bare text or orphan cells directly inside `<table>` get ejected above the table by parser error recovery."
      ],
      "keySyntax": [
        "<table>",
        "<caption>Semester Fee Breakdown</caption>",
        "<colgroup><col><col style=\"background:#f8fafc\"></colgroup>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`.",
          "answer": "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly."
        },
        {
          "prompt": "Fix this mistake: `<table><tr>Header</td></tr></table>`",
          "answer": "<table><thead><tr><th>Header</th></tr></thead><tbody><tr><td>Data</td></tr></tbody></table>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly. (Separating sections helps browsers paginate long marksheets and lets screen readers navigate headers separately.)"
    }
  },
  {
    "id": "m04-l07",
    "moduleId": "m04",
    "order": 7,
    "title": "Merging Cells with `colspan` & `rowspan` (University Timetable)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l06"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "merging"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Double-period lab slots and merged timetable banners span multiple columns or rows using `colspan` and `rowspan`.",
    "definition": "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows.",
    "whyItExists": "Counting merged slots accurately prevents shifted, ragged table columns.",
    "syntax": {
      "code": "<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>",
      "language": "html",
      "highlights": [
        "Merging Cells with `colspan` & `rowspan` (University Timetable)"
      ]
    },
    "lineByLine": [
      {
        "line": "<table>",
        "explanation": "Executes or declares `<table>` as part of `Merging Cells with `colspan` & `rowspan` (University Timetable)`."
      },
      {
        "line": "<caption>Monday Timetable</caption>",
        "explanation": "Executes or declares `<caption>Monday Timetable</caption>` as part of `Merging Cells with `colspan` & `rowspan` (University Timetable)`."
      },
      {
        "line": "<thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>",
        "explanation": "Executes or declares `<thead><tr><th>Time</th><th>09:30</th><th>10:30</th>` as part of `Merging Cells with `colspan` & `rowspan` (University Timetable)`."
      },
      {
        "line": "<tbody>",
        "explanation": "Executes or declares `<tbody>` as part of `Merging Cells with `colspan` & `rowspan` (University Timetable)`."
      },
      {
        "line": "<tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>",
        "explanation": "Executes or declares `<tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web De` as part of `Merging Cells with `colspan` & `rowspan` (University Timetable)`."
      },
      {
        "line": "<tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>",
        "explanation": "Executes or declares `<tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1<` as part of `Merging Cells with `colspan` & `rowspan` (University Timetable)`."
      }
    ],
    "whenAndWhere": [
      "Use Merging Cells with `colspan` & `rowspan` (University Timetable) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Merging Cells with `colspan` & `rowspan` (University Timetable) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Merging Cells with `colspan` & `rowspan` (University Timetable)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #94a3b8; padding: 8px; text-align: center; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Merging Cells with `colspan` & `rowspan` (University Timetable)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Merging Cells with `colspan` & `rowspan` (University Timetable)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Merging Cells with `colspan` & `rowspan` (University Timetable)",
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
        "wrongCode": "<tr><td>A</td><td colspan=\"2\">Span</td><td>Extra overflow cell</td></tr>",
        "whyItFails": "Adding unadjusted cells after `colspan=\"2\"` creates 4 columns inside a 3-column grid.",
        "correctedCode": "<tr><td>A</td><td colspan=\"2\">Span</td></tr>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Merging Cells with `colspan` & `rowspan` (University Timetable) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Merging Cells with `colspan` & `rowspan` (University Timetable) inside the starter workspace.",
          "hints": [
            "Recall the core role of Merging Cells with `colspan` & `rowspan` (University Timetable): `colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows.",
            "Check the syntax key tokens: Merging Cells with `colspan` & `rowspan` (University Timetable).",
            "Begin with: <table>",
            "Full working snippet:\n<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "td[colspan]",
            "description": "Rendered output includes a valid target element for Merging Cells with `colspan` & `rowspan` (University Timetable)."
          },
          "solutionSnippet": "<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Merging Cells with `colspan` & `rowspan` (University Timetable) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "td[colspan]",
            "description": "Structure or style constraint verified for Merging Cells with `colspan` & `rowspan` (University Timetable)."
          },
          "solutionSnippet": "<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Merging Cells with `colspan` & `rowspan` (University Timetable)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Merging Cells with `colspan` & `rowspan` (University Timetable)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "td[colspan]",
          "description": "Rendered output includes a valid target element for Merging Cells with `colspan` & `rowspan` (University Timetable)."
        },
        {
          "kind": "dom-exists",
          "selector": "td[colspan]",
          "description": "Structure or style constraint verified for Merging Cells with `colspan` & `rowspan` (University Timetable)."
        }
      ],
      "sampleSolution": {
        "html": "<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>",
        "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #94a3b8; padding: 8px; text-align: center; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Merging Cells with `colspan` & `rowspan` (University Timetable) and state its primary syntax or role.",
          "modelAnswer": "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows."
        },
        {
          "marks": 5,
          "question": "Explain why Merging Cells with `colspan` & `rowspan` (University Timetable) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Counting merged slots accurately prevents shifted, ragged table columns. Example: `<table>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Merging Cells with `colspan` & `rowspan` (University Timetable)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Merging Cells with `colspan` & `rowspan` (University Timetable) in one sentence?",
          "answer": "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows."
        },
        {
          "question": "What common bug happens with Merging Cells with `colspan` & `rowspan` (University Timetable) and how do you fix it?",
          "answer": "Adding unadjusted cells after `colspan=\"2\"` creates 4 columns inside a 3-column grid."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows.",
        "Why: Counting merged slots accurately prevents shifted, ragged table columns.",
        "Watch out: Adding unadjusted cells after `colspan=\"2\"` creates 4 columns inside a 3-column grid."
      ],
      "keySyntax": [
        "<table>",
        "<caption>Monday Timetable</caption>",
        "<thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Merging Cells with `colspan` & `rowspan` (University Timetable).",
          "answer": "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows."
        },
        {
          "prompt": "Fix this mistake: `<tr><td>A</td><td colspan=\"2\">Span</td><td>Extra overflow cell</td></tr>`",
          "answer": "<tr><td>A</td><td colspan=\"2\">Span</td></tr>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Merging Cells with `colspan` & `rowspan` (University Timetable)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitti"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows. (Counting merged slots accurately prevents shifted, ragged table columns.)"
    },
    "labId": "lab-table-merger"
  },
  {
    "id": "m04-l08",
    "moduleId": "m04",
    "order": 8,
    "title": "Accessible Tables (`scope`, `headers`/`id`) & CSV Security",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l07"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "accessible"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Complex marksheets and schedules require unambiguous header associations plus safe escaping when rendering or exporting CSVs.",
    "definition": "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`.",
    "whyItExists": "Database rows shown in tables are prime XSS targets if inserted via `innerHTML`, and CSV exports require prefixing `=`, `+`, `-`, `@` against formula injection.",
    "syntax": {
      "code": "<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>",
      "language": "html",
      "highlights": [
        "Accessible Tables (`scope`, `headers`/`id`) & CSV Security"
      ]
    },
    "lineByLine": [
      {
        "line": "<table>",
        "explanation": "Executes or declares `<table>` as part of `Accessible Tables (`scope`, `headers`/`id`) & CSV Security`."
      },
      {
        "line": "<caption>Student Marks</caption>",
        "explanation": "Executes or declares `<caption>Student Marks</caption>` as part of `Accessible Tables (`scope`, `headers`/`id`) & CSV Security`."
      },
      {
        "line": "<thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>",
        "explanation": "Executes or declares `<thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HT` as part of `Accessible Tables (`scope`, `headers`/`id`) & CSV Security`."
      },
      {
        "line": "<tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>",
        "explanation": "Executes or declares `<tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><t` as part of `Accessible Tables (`scope`, `headers`/`id`) & CSV Security`."
      },
      {
        "line": "</table>",
        "explanation": "Executes or declares `</table>` as part of `Accessible Tables (`scope`, `headers`/`id`) & CSV Security`."
      }
    ],
    "whenAndWhere": [
      "Use Accessible Tables (`scope`, `headers`/`id`) & CSV Security when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Accessible Tables (`scope`, `headers`/`id`) & CSV Security for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Accessible Tables (`scope`, `headers`/`id`) & CSV Security` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Accessible Tables (`scope`, `headers`/`id`) & CSV Security` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Accessible Tables (`scope`, `headers`/`id`) & CSV Security",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Accessible Tables (`scope`, `headers`/`id`) & CSV Security",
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
        "wrongCode": "td.innerHTML = row.studentName;",
        "whyItFails": "Stored `<img onerror=...>` inside a student name executes in the viewer's browser.",
        "correctedCode": "td.textContent = row.studentName;"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Accessible Tables (`scope`, `headers`/`id`) & CSV Security -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Accessible Tables (`scope`, `headers`/`id`) & CSV Security inside the starter workspace.",
          "hints": [
            "Recall the core role of Accessible Tables (`scope`, `headers`/`id`) & CSV Security: `scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`.",
            "Check the syntax key tokens: Accessible Tables (`scope`, `headers`/`id`) & CSV Security.",
            "Begin with: <table>",
            "Full working snippet:\n<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "th[scope='row']",
            "description": "Rendered output includes a valid target element for Accessible Tables (`scope`, `headers`/`id`) & CSV Security."
          },
          "solutionSnippet": "<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Accessible Tables (`scope`, `headers`/`id`) & CSV Security and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "th[scope='row']",
            "description": "Structure or style constraint verified for Accessible Tables (`scope`, `headers`/`id`) & CSV Security."
          },
          "solutionSnippet": "<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Accessible Tables (`scope`, `headers`/`id`) & CSV Security` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Accessible Tables (`scope`, `headers`/`id`) & CSV Security` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "th[scope='row']",
          "description": "Rendered output includes a valid target element for Accessible Tables (`scope`, `headers`/`id`) & CSV Security."
        },
        {
          "kind": "dom-exists",
          "selector": "th[scope='row']",
          "description": "Structure or style constraint verified for Accessible Tables (`scope`, `headers`/`id`) & CSV Security."
        }
      ],
      "sampleSolution": {
        "html": "<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>",
        "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Accessible Tables (`scope`, `headers`/`id`) & CSV Security and state its primary syntax or role.",
          "modelAnswer": "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`."
        },
        {
          "marks": 5,
          "question": "Explain why Accessible Tables (`scope`, `headers`/`id`) & CSV Security exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Database rows shown in tables are prime XSS targets if inserted via `innerHTML`, and CSV exports require prefixing `=`, `+`, `-`, `@` against formula injection. Example: `<table>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Accessible Tables (`scope`, `headers`/`id`) & CSV Security` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Accessible Tables (`scope`, `headers`/`id`) & CSV Security in one sentence?",
          "answer": "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`."
        },
        {
          "question": "What common bug happens with Accessible Tables (`scope`, `headers`/`id`) & CSV Security and how do you fix it?",
          "answer": "Stored `<img onerror=...>` inside a student name executes in the viewer's browser."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`.",
        "Why: Database rows shown in tables are prime XSS targets if inserted via `innerHTML`, and CSV exports require prefixing `=`, `+`, `-`, `@` against formula injection.",
        "Watch out: Stored `<img onerror=...>` inside a student name executes in the viewer's browser."
      ],
      "keySyntax": [
        "<table>",
        "<caption>Student Marks</caption>",
        "<thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Accessible Tables (`scope`, `headers`/`id`) & CSV Security.",
          "answer": "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`."
        },
        {
          "prompt": "Fix this mistake: `td.innerHTML = row.studentName;`",
          "answer": "td.textContent = row.studentName;"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Accessible Tables (`scope`, `headers`/`id`) & CSV Security`?",
      "options": [
        "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `heade",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`. (Database rows shown in tables are prime XSS targets if inserted via `innerHTML`, and CSV exports require prefixing `=`, `+`, `-`, `@` against formula injection.)"
    }
  },
  {
    "id": "m04-l09",
    "moduleId": "m04",
    "order": 9,
    "title": "Responsive Data Tables on Mobile Viewports",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l08"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "responsive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Wide comparison tables overflow narrow 320px phone screens horizontally unless wrapped or transformed cleanly.",
    "definition": "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`.",
    "whyItExists": "Prevents whole-page horizontal scrolling (WCAG 1.4.10 Reflow) without cropping table columns.",
    "syntax": {
      "code": "<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>",
      "language": "html",
      "highlights": [
        "Responsive Data Tables on Mobile Viewports"
      ]
    },
    "lineByLine": [
      {
        "line": "<div style=\"overflow-x:auto\">",
        "explanation": "Executes or declares `<div style=\"overflow-x:auto\">` as part of `Responsive Data Tables on Mobile Viewports`."
      },
      {
        "line": "<table style=\"min-width:500px;border-collapse:collapse\">",
        "explanation": "Executes or declares `<table style=\"min-width:500px;border-collapse:collap` as part of `Responsive Data Tables on Mobile Viewports`."
      },
      {
        "line": "<caption>Course Comparison</caption>",
        "explanation": "Executes or declares `<caption>Course Comparison</caption>` as part of `Responsive Data Tables on Mobile Viewports`."
      },
      {
        "line": "<thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>",
        "explanation": "Executes or declares `<thead><tr><th>Track</th><th>Hours</th><th>Exam</th>` as part of `Responsive Data Tables on Mobile Viewports`."
      },
      {
        "line": "<tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>",
        "explanation": "Executes or declares `<tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</` as part of `Responsive Data Tables on Mobile Viewports`."
      },
      {
        "line": "</table>",
        "explanation": "Executes or declares `</table>` as part of `Responsive Data Tables on Mobile Viewports`."
      }
    ],
    "whenAndWhere": [
      "Use Responsive Data Tables on Mobile Viewports when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Responsive Data Tables on Mobile Viewports for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Responsive Data Tables on Mobile Viewports` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Responsive Data Tables on Mobile Viewports` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Responsive Data Tables on Mobile Viewports",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Responsive Data Tables on Mobile Viewports",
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
        "wrongCode": "table { width: 900px; } /* directly on body with no scroll wrapper */",
        "whyItFails": "Forces the entire mobile viewport to scroll sideways and clips text.",
        "correctedCode": ".wrap { overflow-x: auto; max-width: 100%; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Responsive Data Tables on Mobile Viewports -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Responsive Data Tables on Mobile Viewports inside the starter workspace.",
          "hints": [
            "Recall the core role of Responsive Data Tables on Mobile Viewports: Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`.",
            "Check the syntax key tokens: Responsive Data Tables on Mobile Viewports.",
            "Begin with: <div style=\"overflow-x:auto\">",
            "Full working snippet:\n<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div table",
            "description": "Rendered output includes a valid target element for Responsive Data Tables on Mobile Viewports."
          },
          "solutionSnippet": "<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Responsive Data Tables on Mobile Viewports and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div table",
            "description": "Structure or style constraint verified for Responsive Data Tables on Mobile Viewports."
          },
          "solutionSnippet": "<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Responsive Data Tables on Mobile Viewports` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Responsive Data Tables on Mobile Viewports` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "div table",
          "description": "Rendered output includes a valid target element for Responsive Data Tables on Mobile Viewports."
        },
        {
          "kind": "dom-exists",
          "selector": "div table",
          "description": "Structure or style constraint verified for Responsive Data Tables on Mobile Viewports."
        }
      ],
      "sampleSolution": {
        "html": "<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Responsive Data Tables on Mobile Viewports and state its primary syntax or role.",
          "modelAnswer": "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`."
        },
        {
          "marks": 5,
          "question": "Explain why Responsive Data Tables on Mobile Viewports exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Prevents whole-page horizontal scrolling (WCAG 1.4.10 Reflow) without cropping table columns. Example: `<div style=\"overflow-x:auto\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Responsive Data Tables on Mobile Viewports` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Responsive Data Tables on Mobile Viewports in one sentence?",
          "answer": "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`."
        },
        {
          "question": "What common bug happens with Responsive Data Tables on Mobile Viewports and how do you fix it?",
          "answer": "Forces the entire mobile viewport to scroll sideways and clips text."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`.",
        "Why: Prevents whole-page horizontal scrolling (WCAG 1.4.10 Reflow) without cropping table columns.",
        "Watch out: Forces the entire mobile viewport to scroll sideways and clips text."
      ],
      "keySyntax": [
        "<div style=\"overflow-x:auto\">",
        "<table style=\"min-width:500px;border-collapse:collapse\">",
        "<caption>Course Comparison</caption>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Responsive Data Tables on Mobile Viewports.",
          "answer": "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`."
        },
        {
          "prompt": "Fix this mistake: `table { width: 900px; } /* directly on body with no scroll wrapper */`",
          "answer": ".wrap { overflow-x: auto; max-width: 100%; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Responsive Data Tables on Mobile Viewports`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpo",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`. (Prevents whole-page horizontal scrolling (WCAG 1.4.10 Reflow) without cropping table columns.)"
    }
  },
  {
    "id": "m04-l10",
    "moduleId": "m04",
    "order": 10,
    "title": "Lists & Tables Project: Academic Marksheet & Course Catalog",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m04-l09"
    ],
    "bookRef": {
      "chapters": [
        6
      ],
      "pages": "46-51"
    },
    "tags": [
      "html",
      "lists"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combine nested navigation lists, semantic table groups, `colspan` summaries, and responsive wrappers in one academic document.",
    "definition": "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers.",
    "whyItExists": "Demonstrates practical university examination table mastery cleanly.",
    "syntax": {
      "code": "<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>",
      "language": "html",
      "highlights": [
        "Lists & Tables Project: Academic Marksheet & Course Catalog"
      ]
    },
    "lineByLine": [
      {
        "line": "<div class=\"wrap\">",
        "explanation": "Executes or declares `<div class=\"wrap\">` as part of `Lists & Tables Project: Academic Marksheet & Course Catalog`."
      },
      {
        "line": "<table>",
        "explanation": "Executes or declares `<table>` as part of `Lists & Tables Project: Academic Marksheet & Course Catalog`."
      },
      {
        "line": "<caption>Term Gradesheet</caption>",
        "explanation": "Executes or declares `<caption>Term Gradesheet</caption>` as part of `Lists & Tables Project: Academic Marksheet & Course Catalog`."
      },
      {
        "line": "<thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>",
        "explanation": "Executes or declares `<thead><tr><th scope=\"col\">Code</th><th scope=\"col\">` as part of `Lists & Tables Project: Academic Marksheet & Course Catalog`."
      },
      {
        "line": "<tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>",
        "explanation": "Executes or declares `<tbody><tr><td>CSE106</td><td>Web Design</td><td>A+<` as part of `Lists & Tables Project: Academic Marksheet & Course Catalog`."
      },
      {
        "line": "<tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>",
        "explanation": "Executes or declares `<tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>` as part of `Lists & Tables Project: Academic Marksheet & Course Catalog`."
      }
    ],
    "whenAndWhere": [
      "Use Lists & Tables Project: Academic Marksheet & Course Catalog when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Lists & Tables Project: Academic Marksheet & Course Catalog for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Lists & Tables Project: Academic Marksheet & Course Catalog` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>",
      "css": ".wrap { overflow-x: auto; } table { width: 100%; border-collapse: collapse; } th, td { border: 1px solid #cbd5e1; padding: 8px; } th { background: #f1f5f9; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Lists & Tables Project: Academic Marksheet & Course Catalog` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Lists & Tables Project: Academic Marksheet & Course Catalog",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Lists & Tables Project: Academic Marksheet & Course Catalog",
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
        "wrongCode": "<div class=\"table\"><div class=\"row\">CSE106 | A+</div></div>",
        "whyItFails": "Div-soup fakes tables visually while stripping screen reader row/column navigation.",
        "correctedCode": "Use real <table>, <thead>, <tbody>, <th>, and <td>."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Lists & Tables Project: Academic Marksheet & Course Catalog -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Lists & Tables Project: Academic Marksheet & Course Catalog inside the starter workspace.",
          "hints": [
            "Recall the core role of Lists & Tables Project: Academic Marksheet & Course Catalog: Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers.",
            "Check the syntax key tokens: Lists & Tables Project: Academic Marksheet & Course Catalog.",
            "Begin with: <div class=\"wrap\">",
            "Full working snippet:\n<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "table tfoot",
            "description": "Rendered output includes a valid target element for Lists & Tables Project: Academic Marksheet & Course Catalog."
          },
          "solutionSnippet": "<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Lists & Tables Project: Academic Marksheet & Course Catalog and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "table tfoot",
            "description": "Structure or style constraint verified for Lists & Tables Project: Academic Marksheet & Course Catalog."
          },
          "solutionSnippet": "<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Lists & Tables Project: Academic Marksheet & Course Catalog` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Lists & Tables Project: Academic Marksheet & Course Catalog` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "table tfoot",
          "description": "Rendered output includes a valid target element for Lists & Tables Project: Academic Marksheet & Course Catalog."
        },
        {
          "kind": "dom-exists",
          "selector": "table tfoot",
          "description": "Structure or style constraint verified for Lists & Tables Project: Academic Marksheet & Course Catalog."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>",
        "css": ".wrap { overflow-x: auto; } table { width: 100%; border-collapse: collapse; } th, td { border: 1px solid #cbd5e1; padding: 8px; } th { background: #f1f5f9; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Lists & Tables Project: Academic Marksheet & Course Catalog and state its primary syntax or role.",
          "modelAnswer": "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers."
        },
        {
          "marks": 5,
          "question": "Explain why Lists & Tables Project: Academic Marksheet & Course Catalog exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Demonstrates practical university examination table mastery cleanly. Example: `<div class=\"wrap\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Lists & Tables Project: Academic Marksheet & Course Catalog` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Lists & Tables Project: Academic Marksheet & Course Catalog in one sentence?",
          "answer": "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers."
        },
        {
          "question": "What common bug happens with Lists & Tables Project: Academic Marksheet & Course Catalog and how do you fix it?",
          "answer": "Div-soup fakes tables visually while stripping screen reader row/column navigation."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers.",
        "Why: Demonstrates practical university examination table mastery cleanly.",
        "Watch out: Div-soup fakes tables visually while stripping screen reader row/column navigation."
      ],
      "keySyntax": [
        "<div class=\"wrap\">",
        "<table>",
        "<caption>Term Gradesheet</caption>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Lists & Tables Project: Academic Marksheet & Course Catalog.",
          "answer": "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"table\"><div class=\"row\">CSE106 | A+</div></div>`",
          "answer": "Use real <table>, <thead>, <tbody>, <th>, and <td>."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Lists & Tables Project: Academic Marksheet & Course Catalog`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mo",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers. (Demonstrates practical university examination table mastery cleanly.)"
    }
  }
];
