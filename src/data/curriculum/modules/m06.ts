import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m06-l01",
    "moduleId": "m06",
    "order": 1,
    "title": "Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "document"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Screen-reader users jump straight between landmarks instead of tabbing through 40 menu links.",
    "definition": "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology.",
    "whyItExists": "Every page needs exactly one visible `<main>` landmark paired with a 'Skip to main content' link.",
    "syntax": {
      "code": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>",
      "language": "html",
      "highlights": [
        "Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<a class=\"skip\" href=\"#main\">Skip to content</a>",
        "explanation": "Executes or declares `<a class=\"skip\" href=\"#main\">Skip to content</a>` as part of `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)`."
      },
      {
        "line": "<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>",
        "explanation": "Executes or declares `<header><nav aria-label=\"Primary\"><a href=\"#main\">Co` as part of `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)`."
      },
      {
        "line": "<main id=\"main\"><h1>Course Catalog</h1></main>",
        "explanation": "Executes or declares `<main id=\"main\"><h1>Course Catalog</h1></main>` as part of `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)`."
      },
      {
        "line": "<footer><p>&copy; 2026 WebCraft Academy</p></footer>",
        "explanation": "Executes or declares `<footer><p>&copy; 2026 WebCraft Academy</p></footer>` as part of `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)",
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
        "wrongCode": "<div class=\"header\"><div class=\"nav\">...</div></div><div class=\"content\">...</div>",
        "whyItFails": "Generic divs provide zero landmark map for blind or keyboard-only users.",
        "correctedCode": "Use <header>, <nav aria-label=\"Primary\">, <main>, and <footer>."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`): Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology.",
            "Check the syntax key tokens: Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`).",
            "Begin with: <a class=\"skip\" href=\"#main\">Skip to content</a>",
            "Full working snippet:\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main",
            "description": "Rendered output includes a valid target element for Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)."
          },
          "solutionSnippet": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "nav[aria-label]",
            "description": "Structure or style constraint verified for Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)."
          },
          "solutionSnippet": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "main",
          "description": "Rendered output includes a valid target element for Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "nav[aria-label]",
          "description": "Structure or style constraint verified for Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)."
        }
      ],
      "sampleSolution": {
        "html": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) and state its primary syntax or role.",
          "modelAnswer": "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology."
        },
        {
          "marks": 5,
          "question": "Explain why Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Every page needs exactly one visible `<main>` landmark paired with a 'Skip to main content' link. Example: `<a class=\"skip\" href=\"#main\">Skip to content</a>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) in one sentence?",
          "answer": "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology."
        },
        {
          "question": "What common bug happens with Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) and how do you fix it?",
          "answer": "Generic divs provide zero landmark map for blind or keyboard-only users."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology.",
        "Why: Every page needs exactly one visible `<main>` landmark paired with a 'Skip to main content' link.",
        "Watch out: Generic divs provide zero landmark map for blind or keyboard-only users."
      ],
      "keySyntax": [
        "<a class=\"skip\" href=\"#main\">Skip to content</a>",
        "<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>",
        "<main id=\"main\"><h1>Course Catalog</h1></main>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`).",
          "answer": "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"header\"><div class=\"nav\">...</div></div><div class=\"content\">...</div>`",
          "answer": "Use <header>, <nav aria-label=\"Primary\">, <main>, and <footer>."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions auto",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology. (Every page needs exactly one visible `<main>` landmark paired with a 'Skip to main content' link.)"
    },
    "labId": "lab-dom-tree"
  },
  {
    "id": "m06-l02",
    "moduleId": "m06",
    "order": 2,
    "title": "`<article>` vs `<section>` vs `<aside>` vs `<div>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l01"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "`<article>`"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Knowing when to choose `<article>`, `<section>`, or `<div>` eliminates messy div-soup.",
    "definition": "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks.",
    "whyItExists": "Choosing the right container documents architectural intent clearly.",
    "syntax": {
      "code": "<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>",
      "language": "html",
      "highlights": [
        "`<article>` vs `<section>` vs `<aside>` vs `<div>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<main>",
        "explanation": "Executes or declares `<main>` as part of ``<article>` vs `<section>` vs `<aside>` vs `<div>``."
      },
      {
        "line": "<article>",
        "explanation": "Executes or declares `<article>` as part of ``<article>` vs `<section>` vs `<aside>` vs `<div>``."
      },
      {
        "line": "<h2>CSS Specificity Explained</h2>",
        "explanation": "Executes or declares `<h2>CSS Specificity Explained</h2>` as part of ``<article>` vs `<section>` vs `<aside>` vs `<div>``."
      },
      {
        "line": "<section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>",
        "explanation": "Executes or declares `<section><h3>Calculator Rules</h3><p>ID > Class > Ty` as part of ``<article>` vs `<section>` vs `<aside>` vs `<div>``."
      },
      {
        "line": "</article>",
        "explanation": "Executes or declares `</article>` as part of ``<article>` vs `<section>` vs `<aside>` vs `<div>``."
      },
      {
        "line": "<aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>",
        "explanation": "Executes or declares `<aside aria-label=\"Related\"><h3>Next Lesson</h3></as` as part of ``<article>` vs `<section>` vs `<aside>` vs `<div>``."
      }
    ],
    "whenAndWhere": [
      "Use `<article>` vs `<section>` vs `<aside>` vs `<div>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `<article>` vs `<section>` vs `<aside>` vs `<div>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``<article>` vs `<section>` vs `<aside>` vs `<div>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``<article>` vs `<section>` vs `<aside>` vs `<div>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "<article>",
      "rightTitle": "<section>",
      "rows": [
        {
          "feature": "Standalone sense",
          "leftConcept": "Self-contained (RSS/card/post)",
          "rightConcept": "Depends on parent context"
        },
        {
          "feature": "Landmark / ARIA role",
          "leftConcept": "article",
          "rightConcept": "region (only when named via aria-label)"
        },
        {
          "feature": "Styling-only alternative",
          "leftConcept": "Use <div>",
          "rightConcept": "Use <div>"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "<section><p>Just a rounded box wrapper with no heading</p></section>",
        "whyItFails": "A headingless styling wrapper belongs in `<div>`, not `<section>`.",
        "correctedCode": "<div class=\"box\"><p>Styled wrapper</p></div>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `<article>` vs `<section>` vs `<aside>` vs `<div>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `<article>` vs `<section>` vs `<aside>` vs `<div>` inside the starter workspace.",
          "hints": [
            "Recall the core role of `<article>` vs `<section>` vs `<aside>` vs `<div>`: `<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks.",
            "Check the syntax key tokens: `<article>` vs `<section>` vs `<aside>` vs `<div>`.",
            "Begin with: <main>",
            "Full working snippet:\n<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article section",
            "description": "Rendered output includes a valid target element for `<article>` vs `<section>` vs `<aside>` vs `<div>`."
          },
          "solutionSnippet": "<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `<article>` vs `<section>` vs `<aside>` vs `<div>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article section",
            "description": "Structure or style constraint verified for `<article>` vs `<section>` vs `<aside>` vs `<div>`."
          },
          "solutionSnippet": "<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``<article>` vs `<section>` vs `<aside>` vs `<div>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``<article>` vs `<section>` vs `<aside>` vs `<div>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "article section",
          "description": "Rendered output includes a valid target element for `<article>` vs `<section>` vs `<aside>` vs `<div>`."
        },
        {
          "kind": "dom-exists",
          "selector": "article section",
          "description": "Structure or style constraint verified for `<article>` vs `<section>` vs `<aside>` vs `<div>`."
        }
      ],
      "sampleSolution": {
        "html": "<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `<article>` vs `<section>` vs `<aside>` vs `<div>` and state its primary syntax or role.",
          "modelAnswer": "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks."
        },
        {
          "marks": 5,
          "question": "Explain why `<article>` vs `<section>` vs `<aside>` vs `<div>` exists, when to apply it, and compare it against `<section>` with an example.",
          "modelAnswer": "Choosing the right container documents architectural intent clearly. Example: `<main>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``<article>` vs `<section>` vs `<aside>` vs `<div>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `<article>` vs `<section>` vs `<aside>` vs `<div>` in one sentence?",
          "answer": "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks."
        },
        {
          "question": "What common bug happens with `<article>` vs `<section>` vs `<aside>` vs `<div>` and how do you fix it?",
          "answer": "A headingless styling wrapper belongs in `<div>`, not `<section>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks.",
        "Why: Choosing the right container documents architectural intent clearly.",
        "Watch out: A headingless styling wrapper belongs in `<div>`, not `<section>`."
      ],
      "keySyntax": [
        "<main>",
        "<article>",
        "<h2>CSS Specificity Explained</h2>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `<article>` vs `<section>` vs `<aside>` vs `<div>`.",
          "answer": "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks."
        },
        {
          "prompt": "Fix this mistake: `<section><p>Just a rounded box wrapper with no heading</p></section>`",
          "answer": "<div class=\"box\"><p>Styled wrapper</p></div>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``<article>` vs `<section>` vs `<aside>` vs `<div>``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related th",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks. (Choosing the right container documents architectural intent clearly.)"
    }
  },
  {
    "id": "m06-l03",
    "moduleId": "m06",
    "order": 3,
    "title": "`<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l02"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "`<figure>`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "HTML5 offers native semantic widgets for captions, author contact, task completion, and scalar gauges.",
    "definition": "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery).",
    "whyItExists": "Built-in widgets announce exact percentage values accessibly.",
    "syntax": {
      "code": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>",
      "language": "html",
      "highlights": [
        "`<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>",
        "explanation": "Executes or declares `<p>Module Progress: <progress value=\"7\" max=\"10\">70%` as part of ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>``."
      },
      {
        "line": "<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>",
        "explanation": "Executes or declares `<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=` as part of ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>``."
      },
      {
        "line": "<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>",
        "explanation": "Executes or declares `<address>Author: <a href=\"mailto:faculty@example.edu` as part of ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>``."
      }
    ],
    "whenAndWhere": [
      "Use `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`",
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
        "wrongCode": "<div class=\"bar\"><div style=\"width:70%;background:blue;height:8px\"></div></div>",
        "whyItFails": "Inaccessible empty div exposes no value or range to assistive technology.",
        "correctedCode": "<progress value=\"70\" max=\"100\">70%</progress>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` inside the starter workspace.",
          "hints": [
            "Recall the core role of `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`: `<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery).",
            "Check the syntax key tokens: `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`.",
            "Begin with: <p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>",
            "Full working snippet:\n<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "progress",
            "description": "Rendered output includes a valid target element for `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`."
          },
          "solutionSnippet": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "meter",
            "description": "Structure or style constraint verified for `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`."
          },
          "solutionSnippet": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "progress",
          "description": "Rendered output includes a valid target element for `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`."
        },
        {
          "kind": "dom-exists",
          "selector": "meter",
          "description": "Structure or style constraint verified for `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`."
        }
      ],
      "sampleSolution": {
        "html": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` and state its primary syntax or role.",
          "modelAnswer": "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery)."
        },
        {
          "marks": 5,
          "question": "Explain why `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Built-in widgets announce exact percentage values accessibly. Example: `<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` in one sentence?",
          "answer": "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery)."
        },
        {
          "question": "What common bug happens with `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>` and how do you fix it?",
          "answer": "Inaccessible empty div exposes no value or range to assistive technology."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery).",
        "Why: Built-in widgets announce exact percentage values accessibly.",
        "Watch out: Inaccessible empty div exposes no value or range to assistive technology."
      ],
      "keySyntax": [
        "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>",
        "<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>",
        "<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`.",
          "answer": "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery)."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"bar\"><div style=\"width:70%;background:blue;height:8px\"></div></div>`",
          "answer": "<progress value=\"70\" max=\"100\">70%</progress>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progre"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery). (Built-in widgets announce exact percentage values accessibly.)"
    }
  },
  {
    "id": "m06-l04",
    "moduleId": "m06",
    "order": 4,
    "title": "Native Interactive Widgets: `<details>` & `<summary>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l03"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "native"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Accordions and FAQs require zero JavaScript libraries when built with `<details>` and `<summary>`.",
    "definition": "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion.",
    "whyItExists": "Keyboard Enter/Space toggling and `expanded` state announcements work out of the box.",
    "syntax": {
      "code": "<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>",
      "language": "html",
      "highlights": [
        "Native Interactive Widgets: `<details>` & `<summary>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<details name=\"faq\" open>",
        "explanation": "Executes or declares `<details name=\"faq\" open>` as part of `Native Interactive Widgets: `<details>` & `<summary>``."
      },
      {
        "line": "<summary>What does DOCTYPE do?</summary>",
        "explanation": "Executes or declares `<summary>What does DOCTYPE do?</summary>` as part of `Native Interactive Widgets: `<details>` & `<summary>``."
      },
      {
        "line": "<p>Enables HTML5 standards mode.</p>",
        "explanation": "Executes or declares `<p>Enables HTML5 standards mode.</p>` as part of `Native Interactive Widgets: `<details>` & `<summary>``."
      },
      {
        "line": "</details>",
        "explanation": "Executes or declares `</details>` as part of `Native Interactive Widgets: `<details>` & `<summary>``."
      },
      {
        "line": "<details name=\"faq\">",
        "explanation": "Executes or declares `<details name=\"faq\">` as part of `Native Interactive Widgets: `<details>` & `<summary>``."
      },
      {
        "line": "<summary>Why defer scripts?</summary>",
        "explanation": "Executes or declares `<summary>Why defer scripts?</summary>` as part of `Native Interactive Widgets: `<details>` & `<summary>``."
      }
    ],
    "whenAndWhere": [
      "Use Native Interactive Widgets: `<details>` & `<summary>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Native Interactive Widgets: `<details>` & `<summary>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Native Interactive Widgets: `<details>` & `<summary>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>",
      "css": "details { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; margin-bottom: 6px; } summary { font-weight: 600; cursor: pointer; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Native Interactive Widgets: `<details>` & `<summary>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Native Interactive Widgets: `<details>` & `<summary>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Native Interactive Widgets: `<details>` & `<summary>`",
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
        "wrongCode": "<div class=\"faq-title\" onclick=\"toggle()\">Question</div>",
        "whyItFails": "Divs aren't keyboard focusable and lack expanded/collapsed ARIA state.",
        "correctedCode": "<details><summary>Question</summary><p>Answer</p></details>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Native Interactive Widgets: `<details>` & `<summary>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Native Interactive Widgets: `<details>` & `<summary>` inside the starter workspace.",
          "hints": [
            "Recall the core role of Native Interactive Widgets: `<details>` & `<summary>`: `<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion.",
            "Check the syntax key tokens: Native Interactive Widgets: `<details>` & `<summary>`.",
            "Begin with: <details name=\"faq\" open>",
            "Full working snippet:\n<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "details summary",
            "description": "Rendered output includes a valid target element for Native Interactive Widgets: `<details>` & `<summary>`."
          },
          "solutionSnippet": "<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Native Interactive Widgets: `<details>` & `<summary>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "details summary",
            "description": "Structure or style constraint verified for Native Interactive Widgets: `<details>` & `<summary>`."
          },
          "solutionSnippet": "<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Native Interactive Widgets: `<details>` & `<summary>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Native Interactive Widgets: `<details>` & `<summary>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "details summary",
          "description": "Rendered output includes a valid target element for Native Interactive Widgets: `<details>` & `<summary>`."
        },
        {
          "kind": "dom-exists",
          "selector": "details summary",
          "description": "Structure or style constraint verified for Native Interactive Widgets: `<details>` & `<summary>`."
        }
      ],
      "sampleSolution": {
        "html": "<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>",
        "css": "details { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; margin-bottom: 6px; } summary { font-weight: 600; cursor: pointer; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Native Interactive Widgets: `<details>` & `<summary>` and state its primary syntax or role.",
          "modelAnswer": "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion."
        },
        {
          "marks": 5,
          "question": "Explain why Native Interactive Widgets: `<details>` & `<summary>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Keyboard Enter/Space toggling and `expanded` state announcements work out of the box. Example: `<details name=\"faq\" open>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Native Interactive Widgets: `<details>` & `<summary>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Native Interactive Widgets: `<details>` & `<summary>` in one sentence?",
          "answer": "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion."
        },
        {
          "question": "What common bug happens with Native Interactive Widgets: `<details>` & `<summary>` and how do you fix it?",
          "answer": "Divs aren't keyboard focusable and lack expanded/collapsed ARIA state."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion.",
        "Why: Keyboard Enter/Space toggling and `expanded` state announcements work out of the box.",
        "Watch out: Divs aren't keyboard focusable and lack expanded/collapsed ARIA state."
      ],
      "keySyntax": [
        "<details name=\"faq\" open>",
        "<summary>What does DOCTYPE do?</summary>",
        "<p>Enables HTML5 standards mode.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Native Interactive Widgets: `<details>` & `<summary>`.",
          "answer": "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"faq-title\" onclick=\"toggle()\">Question</div>`",
          "answer": "<details><summary>Question</summary><p>Answer</p></details>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Native Interactive Widgets: `<details>` & `<summary>``?",
      "options": [
        "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute l",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion. (Keyboard Enter/Space toggling and `expanded` state announcements work out of the box.)"
    }
  },
  {
    "id": "m06-l05",
    "moduleId": "m06",
    "order": 5,
    "title": "Native `<dialog>` Modals, `popover` & `<template>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l04"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "native"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Modern HTML elevates modals (`showModal()`), lightweight popups (`popover`), and inert DOM stamps (`<template>`) into the browser itself.",
    "definition": "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively.",
    "whyItExists": "Eliminates `z-index: 99999` bugs and manual focus-trap scripts.",
    "syntax": {
      "code": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>",
      "language": "html",
      "highlights": [
        "Native `<dialog>` Modals, `popover` & `<template>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>",
        "explanation": "Executes or declares `<button type=\"button\" popovertarget=\"help-pop\">Show ` as part of `Native `<dialog>` Modals, `popover` & `<template>``."
      },
      {
        "line": "<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>",
        "explanation": "Executes or declares `<div id=\"help-pop\" popover>Press Esc or click outsid` as part of `Native `<dialog>` Modals, `popover` & `<template>``."
      },
      {
        "line": "<template id=\"row-tpl\"><li>Item</li></template>",
        "explanation": "Executes or declares `<template id=\"row-tpl\"><li>Item</li></template>` as part of `Native `<dialog>` Modals, `popover` & `<template>``."
      }
    ],
    "whenAndWhere": [
      "Use Native `<dialog>` Modals, `popover` & `<template>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Native `<dialog>` Modals, `popover` & `<template>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Native `<dialog>` Modals, `popover` & `<template>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Native `<dialog>` Modals, `popover` & `<template>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Native `<dialog>` Modals, `popover` & `<template>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Native `<dialog>` Modals, `popover` & `<template>`",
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
        "wrongCode": "<div class=\"modal\" style=\"position:fixed;z-index:99999\">Modal without focus trap</div>",
        "whyItFails": "Tabbing escapes behind the modal into covered links, and `overflow:hidden` parents can clip it.",
        "correctedCode": "Use <dialog> with showModal() and ::backdrop."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Native `<dialog>` Modals, `popover` & `<template>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Native `<dialog>` Modals, `popover` & `<template>` inside the starter workspace.",
          "hints": [
            "Recall the core role of Native `<dialog>` Modals, `popover` & `<template>`: `dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively.",
            "Check the syntax key tokens: Native `<dialog>` Modals, `popover` & `<template>`.",
            "Begin with: <button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>",
            "Full working snippet:\n<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[popover]",
            "description": "Rendered output includes a valid target element for Native `<dialog>` Modals, `popover` & `<template>`."
          },
          "solutionSnippet": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Native `<dialog>` Modals, `popover` & `<template>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[popover]",
            "description": "Structure or style constraint verified for Native `<dialog>` Modals, `popover` & `<template>`."
          },
          "solutionSnippet": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Native `<dialog>` Modals, `popover` & `<template>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Native `<dialog>` Modals, `popover` & `<template>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "[popover]",
          "description": "Rendered output includes a valid target element for Native `<dialog>` Modals, `popover` & `<template>`."
        },
        {
          "kind": "dom-exists",
          "selector": "[popover]",
          "description": "Structure or style constraint verified for Native `<dialog>` Modals, `popover` & `<template>`."
        }
      ],
      "sampleSolution": {
        "html": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Native `<dialog>` Modals, `popover` & `<template>` and state its primary syntax or role.",
          "modelAnswer": "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively."
        },
        {
          "marks": 5,
          "question": "Explain why Native `<dialog>` Modals, `popover` & `<template>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Eliminates `z-index: 99999` bugs and manual focus-trap scripts. Example: `<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Native `<dialog>` Modals, `popover` & `<template>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Native `<dialog>` Modals, `popover` & `<template>` in one sentence?",
          "answer": "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively."
        },
        {
          "question": "What common bug happens with Native `<dialog>` Modals, `popover` & `<template>` and how do you fix it?",
          "answer": "Tabbing escapes behind the modal into covered links, and `overflow:hidden` parents can clip it."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively.",
        "Why: Eliminates `z-index: 99999` bugs and manual focus-trap scripts.",
        "Watch out: Tabbing escapes behind the modal into covered links, and `overflow:hidden` parents can clip it."
      ],
      "keySyntax": [
        "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>",
        "<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>",
        "<template id=\"row-tpl\"><li>Item</li></template>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Native `<dialog>` Modals, `popover` & `<template>`.",
          "answer": "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"modal\" style=\"position:fixed;z-index:99999\">Modal without focus trap</div>`",
          "answer": "Use <dialog> with showModal() and ::backdrop."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Native `<dialog>` Modals, `popover` & `<template>``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks backgrou",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively. (Eliminates `z-index: 99999` bugs and manual focus-trap scripts.)"
    }
  },
  {
    "id": "m06-l06",
    "moduleId": "m06",
    "order": 6,
    "title": "WCAG 2.2 AA & The Four POUR Principles",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l05"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "wcag"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Accessibility ensures students with visual, motor, auditory, or cognitive differences—or bright-sunlight screens—can operate your software equally.",
    "definition": "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA).",
    "whyItExists": "Designing accessibly from day one prevents painful retrofits and improves usability for everyone.",
    "syntax": {
      "code": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
      "language": "html",
      "highlights": [
        "WCAG 2.2 AA & The Four POUR Principles"
      ]
    },
    "lineByLine": [
      {
        "line": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
        "explanation": "Executes or declares `<button type=\"button\" class=\"accessible-btn\">Submit ` as part of `WCAG 2.2 AA & The Four POUR Principles`."
      }
    ],
    "whenAndWhere": [
      "Use WCAG 2.2 AA & The Four POUR Principles when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing WCAG 2.2 AA & The Four POUR Principles for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `WCAG 2.2 AA & The Four POUR Principles` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
      "css": ".accessible-btn { padding: 10px 18px; background: #1e3a8a; color: #ffffff; border: 0; border-radius: 6px; font-weight: 600; }\n.accessible-btn:focus-visible { outline: 3px solid #2451e6; outline-offset: 3px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `WCAG 2.2 AA & The Four POUR Principles` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "WCAG 2.2 AA & The Four POUR Principles",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built WCAG 2.2 AA & The Four POUR Principles",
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
        "wrongCode": "*:focus { outline: none; }",
        "whyItFails": "Leaves keyboard-only users completely blind as to which control is focused.",
        "correctedCode": ":focus-visible { outline: 3px solid #2451e6; outline-offset: 2px; }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: WCAG 2.2 AA & The Four POUR Principles -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for WCAG 2.2 AA & The Four POUR Principles inside the starter workspace.",
          "hints": [
            "Recall the core role of WCAG 2.2 AA & The Four POUR Principles: WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA).",
            "Check the syntax key tokens: WCAG 2.2 AA & The Four POUR Principles.",
            "Begin with: <button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
            "Full working snippet:\n<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button",
            "description": "Rendered output includes a valid target element for WCAG 2.2 AA & The Four POUR Principles."
          },
          "solutionSnippet": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for WCAG 2.2 AA & The Four POUR Principles and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button",
            "description": "Structure or style constraint verified for WCAG 2.2 AA & The Four POUR Principles."
          },
          "solutionSnippet": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `WCAG 2.2 AA & The Four POUR Principles` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `WCAG 2.2 AA & The Four POUR Principles` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button",
          "description": "Rendered output includes a valid target element for WCAG 2.2 AA & The Four POUR Principles."
        },
        {
          "kind": "dom-exists",
          "selector": "button",
          "description": "Structure or style constraint verified for WCAG 2.2 AA & The Four POUR Principles."
        }
      ],
      "sampleSolution": {
        "html": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
        "css": ".accessible-btn { padding: 10px 18px; background: #1e3a8a; color: #ffffff; border: 0; border-radius: 6px; font-weight: 600; }\n.accessible-btn:focus-visible { outline: 3px solid #2451e6; outline-offset: 3px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define WCAG 2.2 AA & The Four POUR Principles and state its primary syntax or role.",
          "modelAnswer": "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA)."
        },
        {
          "marks": 5,
          "question": "Explain why WCAG 2.2 AA & The Four POUR Principles exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Designing accessibly from day one prevents painful retrofits and improves usability for everyone. Example: `<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `WCAG 2.2 AA & The Four POUR Principles` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is WCAG 2.2 AA & The Four POUR Principles in one sentence?",
          "answer": "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA)."
        },
        {
          "question": "What common bug happens with WCAG 2.2 AA & The Four POUR Principles and how do you fix it?",
          "answer": "Leaves keyboard-only users completely blind as to which control is focused."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA).",
        "Why: Designing accessibly from day one prevents painful retrofits and improves usability for everyone.",
        "Watch out: Leaves keyboard-only users completely blind as to which control is focused."
      ],
      "keySyntax": [
        "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of WCAG 2.2 AA & The Four POUR Principles.",
          "answer": "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA)."
        },
        {
          "prompt": "Fix this mistake: `*:focus { outline: none; }`",
          "answer": ":focus-visible { outline: 3px solid #2451e6; outline-offset: 2px; }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `WCAG 2.2 AA & The Four POUR Principles`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard supp",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA). (Designing accessibly from day one prevents painful retrofits and improves usability for everyone.)"
    }
  },
  {
    "id": "m06-l07",
    "moduleId": "m06",
    "order": 7,
    "title": "Keyboard Navigation, Focus Management & `tabindex`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l06"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "keyboard"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every clickable feature must work cleanly using `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Esc` without mouse reliance.",
    "definition": "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided.",
    "whyItExists": "Visual CSS reordering (`order` or `flex-direction: row-reverse`) does not update keyboard navigation order.",
    "syntax": {
      "code": "<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>",
      "language": "html",
      "highlights": [
        "Keyboard Navigation, Focus Management & `tabindex`"
      ]
    },
    "lineByLine": [
      {
        "line": "<a class=\"skip\" href=\"#target\">Jump to result</a>",
        "explanation": "Executes or declares `<a class=\"skip\" href=\"#target\">Jump to result</a>` as part of `Keyboard Navigation, Focus Management & `tabindex``."
      },
      {
        "line": "<section id=\"target\" tabindex=\"-1\">",
        "explanation": "Executes or declares `<section id=\"target\" tabindex=\"-1\">` as part of `Keyboard Navigation, Focus Management & `tabindex``."
      },
      {
        "line": "<h2>Focused Target</h2>",
        "explanation": "Executes or declares `<h2>Focused Target</h2>` as part of `Keyboard Navigation, Focus Management & `tabindex``."
      },
      {
        "line": "</section>",
        "explanation": "Executes or declares `</section>` as part of `Keyboard Navigation, Focus Management & `tabindex``."
      }
    ],
    "whenAndWhere": [
      "Use Keyboard Navigation, Focus Management & `tabindex` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Keyboard Navigation, Focus Management & `tabindex` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Keyboard Navigation, Focus Management & `tabindex`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Keyboard Navigation, Focus Management & `tabindex`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Keyboard Navigation, Focus Management & `tabindex`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Keyboard Navigation, Focus Management & `tabindex`",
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
        "wrongCode": "<span onclick=\"openHelp()\">Help</span>",
        "whyItFails": "Impossible to focus with `Tab` or trigger with `Enter`.",
        "correctedCode": "<button type=\"button\" onclick=\"openHelp()\">Help</button>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Keyboard Navigation, Focus Management & `tabindex` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Keyboard Navigation, Focus Management & `tabindex` inside the starter workspace.",
          "hints": [
            "Recall the core role of Keyboard Navigation, Focus Management & `tabindex`: Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided.",
            "Check the syntax key tokens: Keyboard Navigation, Focus Management & `tabindex`.",
            "Begin with: <a class=\"skip\" href=\"#target\">Jump to result</a>",
            "Full working snippet:\n<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[tabindex='-1']",
            "description": "Rendered output includes a valid target element for Keyboard Navigation, Focus Management & `tabindex`."
          },
          "solutionSnippet": "<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Keyboard Navigation, Focus Management & `tabindex` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[tabindex='-1']",
            "description": "Structure or style constraint verified for Keyboard Navigation, Focus Management & `tabindex`."
          },
          "solutionSnippet": "<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Keyboard Navigation, Focus Management & `tabindex`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Keyboard Navigation, Focus Management & `tabindex`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "[tabindex='-1']",
          "description": "Rendered output includes a valid target element for Keyboard Navigation, Focus Management & `tabindex`."
        },
        {
          "kind": "dom-exists",
          "selector": "[tabindex='-1']",
          "description": "Structure or style constraint verified for Keyboard Navigation, Focus Management & `tabindex`."
        }
      ],
      "sampleSolution": {
        "html": "<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Keyboard Navigation, Focus Management & `tabindex` and state its primary syntax or role.",
          "modelAnswer": "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided."
        },
        {
          "marks": 5,
          "question": "Explain why Keyboard Navigation, Focus Management & `tabindex` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Visual CSS reordering (`order` or `flex-direction: row-reverse`) does not update keyboard navigation order. Example: `<a class=\"skip\" href=\"#target\">Jump to result</a>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Keyboard Navigation, Focus Management & `tabindex`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Keyboard Navigation, Focus Management & `tabindex` in one sentence?",
          "answer": "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided."
        },
        {
          "question": "What common bug happens with Keyboard Navigation, Focus Management & `tabindex` and how do you fix it?",
          "answer": "Impossible to focus with `Tab` or trigger with `Enter`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided.",
        "Why: Visual CSS reordering (`order` or `flex-direction: row-reverse`) does not update keyboard navigation order.",
        "Watch out: Impossible to focus with `Tab` or trigger with `Enter`."
      ],
      "keySyntax": [
        "<a class=\"skip\" href=\"#target\">Jump to result</a>",
        "<section id=\"target\" tabindex=\"-1\">",
        "<h2>Focused Target</h2>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Keyboard Navigation, Focus Management & `tabindex`.",
          "answer": "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided."
        },
        {
          "prompt": "Fix this mistake: `<span onclick=\"openHelp()\">Help</span>`",
          "answer": "<button type=\"button\" onclick=\"openHelp()\">Help</button>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Keyboard Navigation, Focus Management & `tabindex``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permit"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided. (Visual CSS reordering (`order` or `flex-direction: row-reverse`) does not update keyboard navigation order.)"
    }
  },
  {
    "id": "m06-l08",
    "moduleId": "m06",
    "order": 8,
    "title": "ARIA Fundamentals & First Rule of ARIA",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l07"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "aria"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "ARIA (Accessible Rich Internet Applications) bridges assistive gaps only when native HTML semantics fall short.",
    "definition": "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers.",
    "whyItExists": "`role=\"button\"` announces 'button' yet adds zero keyboard Space/Enter listeners automatically.",
    "syntax": {
      "code": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>",
      "language": "html",
      "highlights": [
        "ARIA Fundamentals & First Rule of ARIA"
      ]
    },
    "lineByLine": [
      {
        "line": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>",
        "explanation": "Executes or declares `<button type=\"button\" id=\"menuBtn\" aria-expanded=\"fa` as part of `ARIA Fundamentals & First Rule of ARIA`."
      },
      {
        "line": "<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>",
        "explanation": "Executes or declares `<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a>` as part of `ARIA Fundamentals & First Rule of ARIA`."
      },
      {
        "line": "<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>",
        "explanation": "Executes or declares `<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>` as part of `ARIA Fundamentals & First Rule of ARIA`."
      }
    ],
    "whenAndWhere": [
      "Use ARIA Fundamentals & First Rule of ARIA when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing ARIA Fundamentals & First Rule of ARIA for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `ARIA Fundamentals & First Rule of ARIA` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const btn = document.getElementById('menuBtn'); const list = document.getElementById('nav-list'); btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') === 'true'; btn.setAttribute('aria-expanded', String(!open)); list.hidden = open; });",
      "description": "Modify the code tabs to observe how `ARIA Fundamentals & First Rule of ARIA` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "ARIA Fundamentals & First Rule of ARIA",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built ARIA Fundamentals & First Rule of ARIA",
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
        "wrongCode": "<div role=\"button\" aria-hidden=\"true\" tabindex=\"0\">Ghost Focusable</div>",
        "whyItFails": "Putting `aria-hidden=\"true\"` on a focusable element creates a silent trap for blind users.",
        "correctedCode": "Never put `aria-hidden=\"true\"` on focusable items; use `disabled` or `inert`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: ARIA Fundamentals & First Rule of ARIA -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for ARIA Fundamentals & First Rule of ARIA inside the starter workspace.",
          "hints": [
            "Recall the core role of ARIA Fundamentals & First Rule of ARIA: The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers.",
            "Check the syntax key tokens: ARIA Fundamentals & First Rule of ARIA.",
            "Begin with: <button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>",
            "Full working snippet:\n<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button[aria-expanded]",
            "description": "Rendered output includes a valid target element for ARIA Fundamentals & First Rule of ARIA."
          },
          "solutionSnippet": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for ARIA Fundamentals & First Rule of ARIA and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[aria-live]",
            "description": "Structure or style constraint verified for ARIA Fundamentals & First Rule of ARIA."
          },
          "solutionSnippet": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `ARIA Fundamentals & First Rule of ARIA` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `ARIA Fundamentals & First Rule of ARIA` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button[aria-expanded]",
          "description": "Rendered output includes a valid target element for ARIA Fundamentals & First Rule of ARIA."
        },
        {
          "kind": "dom-exists",
          "selector": "[aria-live]",
          "description": "Structure or style constraint verified for ARIA Fundamentals & First Rule of ARIA."
        }
      ],
      "sampleSolution": {
        "html": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const btn = document.getElementById('menuBtn'); const list = document.getElementById('nav-list'); btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') === 'true'; btn.setAttribute('aria-expanded', String(!open)); list.hidden = open; });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define ARIA Fundamentals & First Rule of ARIA and state its primary syntax or role.",
          "modelAnswer": "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers."
        },
        {
          "marks": 5,
          "question": "Explain why ARIA Fundamentals & First Rule of ARIA exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`role=\"button\"` announces 'button' yet adds zero keyboard Space/Enter listeners automatically. Example: `<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `ARIA Fundamentals & First Rule of ARIA` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is ARIA Fundamentals & First Rule of ARIA in one sentence?",
          "answer": "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers."
        },
        {
          "question": "What common bug happens with ARIA Fundamentals & First Rule of ARIA and how do you fix it?",
          "answer": "Putting `aria-hidden=\"true\"` on a focusable element creates a silent trap for blind users."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers.",
        "Why: `role=\"button\"` announces 'button' yet adds zero keyboard Space/Enter listeners automatically.",
        "Watch out: Putting `aria-hidden=\"true\"` on a focusable element creates a silent trap for blind users."
      ],
      "keySyntax": [
        "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>",
        "<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>",
        "<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of ARIA Fundamentals & First Rule of ARIA.",
          "answer": "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers."
        },
        {
          "prompt": "Fix this mistake: `<div role=\"button\" aria-hidden=\"true\" tabindex=\"0\">Ghost Focusable</div>`",
          "answer": "Never put `aria-hidden=\"true\"` on focusable items; use `disabled` or `inert`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `ARIA Fundamentals & First Rule of ARIA`?",
      "options": [
        "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers. (`role=\"button\"` announces 'button' yet adds zero keyboard Space/Enter listeners automatically.)"
    }
  },
  {
    "id": "m06-l09",
    "moduleId": "m06",
    "order": 9,
    "title": "HTML SEO, Open Graph & JSON-LD Structured Data",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l08"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "html"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Search engines and messaging apps understand your page through semantic headings, `<meta>` descriptions, canonical links, Open Graph, and Schema.org JSON-LD.",
    "definition": "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards.",
    "whyItExists": "Helps search engines distinguish canonical syllabus URLs from duplicates cleanly.",
    "syntax": {
      "code": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>",
      "language": "html",
      "highlights": [
        "HTML SEO, Open Graph & JSON-LD Structured Data"
      ]
    },
    "lineByLine": [
      {
        "line": "<script type=\"application/ld+json\">",
        "explanation": "Executes or declares `<script type=\"application/ld+json\">` as part of `HTML SEO, Open Graph & JSON-LD Structured Data`."
      },
      {
        "line": "{",
        "explanation": "Executes or declares `{` as part of `HTML SEO, Open Graph & JSON-LD Structured Data`."
      },
      {
        "line": "\"@context\": \"https://schema.org\",",
        "explanation": "Executes or declares `\"@context\": \"https://schema.org\",` as part of `HTML SEO, Open Graph & JSON-LD Structured Data`."
      },
      {
        "line": "\"@type\": \"Course\",",
        "explanation": "Executes or declares `\"@type\": \"Course\",` as part of `HTML SEO, Open Graph & JSON-LD Structured Data`."
      },
      {
        "line": "\"name\": \"University Web Design\"",
        "explanation": "Executes or declares `\"name\": \"University Web Design\"` as part of `HTML SEO, Open Graph & JSON-LD Structured Data`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `HTML SEO, Open Graph & JSON-LD Structured Data`."
      }
    ],
    "whenAndWhere": [
      "Use HTML SEO, Open Graph & JSON-LD Structured Data when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTML SEO, Open Graph & JSON-LD Structured Data for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTML SEO, Open Graph & JSON-LD Structured Data` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTML SEO, Open Graph & JSON-LD Structured Data` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTML SEO, Open Graph & JSON-LD Structured Data",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTML SEO, Open Graph & JSON-LD Structured Data",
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
        "wrongCode": "<!-- Copying the exact same <title>My Website</title> across 40 pages -->",
        "whyItFails": "Hurts browser tab clarity, bookmarks, and search ranking.",
        "correctedCode": "<title>CSS Grid Layout — WebCraft Academy</title>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTML SEO, Open Graph & JSON-LD Structured Data -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTML SEO, Open Graph & JSON-LD Structured Data inside the starter workspace.",
          "hints": [
            "Recall the core role of HTML SEO, Open Graph & JSON-LD Structured Data: Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards.",
            "Check the syntax key tokens: HTML SEO, Open Graph & JSON-LD Structured Data.",
            "Begin with: <script type=\"application/ld+json\">",
            "Full working snippet:\n<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "script[type='application/ld+json']",
            "description": "Rendered output includes a valid target element for HTML SEO, Open Graph & JSON-LD Structured Data."
          },
          "solutionSnippet": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTML SEO, Open Graph & JSON-LD Structured Data and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "script[type='application/ld+json']",
            "description": "Structure or style constraint verified for HTML SEO, Open Graph & JSON-LD Structured Data."
          },
          "solutionSnippet": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTML SEO, Open Graph & JSON-LD Structured Data` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTML SEO, Open Graph & JSON-LD Structured Data` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "script[type='application/ld+json']",
          "description": "Rendered output includes a valid target element for HTML SEO, Open Graph & JSON-LD Structured Data."
        },
        {
          "kind": "dom-exists",
          "selector": "script[type='application/ld+json']",
          "description": "Structure or style constraint verified for HTML SEO, Open Graph & JSON-LD Structured Data."
        }
      ],
      "sampleSolution": {
        "html": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTML SEO, Open Graph & JSON-LD Structured Data and state its primary syntax or role.",
          "modelAnswer": "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards."
        },
        {
          "marks": 5,
          "question": "Explain why HTML SEO, Open Graph & JSON-LD Structured Data exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Helps search engines distinguish canonical syllabus URLs from duplicates cleanly. Example: `<script type=\"application/ld+json\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTML SEO, Open Graph & JSON-LD Structured Data` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTML SEO, Open Graph & JSON-LD Structured Data in one sentence?",
          "answer": "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards."
        },
        {
          "question": "What common bug happens with HTML SEO, Open Graph & JSON-LD Structured Data and how do you fix it?",
          "answer": "Hurts browser tab clarity, bookmarks, and search ranking."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards.",
        "Why: Helps search engines distinguish canonical syllabus URLs from duplicates cleanly.",
        "Watch out: Hurts browser tab clarity, bookmarks, and search ranking."
      ],
      "keySyntax": [
        "<script type=\"application/ld+json\">",
        "{",
        "\"@context\": \"https://schema.org\","
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTML SEO, Open Graph & JSON-LD Structured Data.",
          "answer": "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards."
        },
        {
          "prompt": "Fix this mistake: `<!-- Copying the exact same <title>My Website</title> across 40 pages -->`",
          "answer": "<title>CSS Grid Layout — WebCraft Academy</title>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTML SEO, Open Graph & JSON-LD Structured Data`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`,",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards. (Helps search engines distinguish canonical syllabus URLs from duplicates cleanly.)"
    }
  },
  {
    "id": "m06-l10",
    "moduleId": "m06",
    "order": 10,
    "title": "HTML Conformance & Accessibility Auditing Lab",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l09"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "html"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Valid HTML syntax alone does not guarantee an accessible UI—check landmarks, labels, contrast, keyboard flow, and zoom.",
    "definition": "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs.",
    "whyItExists": "Automated tools cannot judge whether an image `alt` text accurately describes a diagram.",
    "syntax": {
      "code": "<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>",
      "language": "html",
      "highlights": [
        "HTML Conformance & Accessibility Auditing Lab"
      ]
    },
    "lineByLine": [
      {
        "line": "<main aria-labelledby=\"audit-title\">",
        "explanation": "Executes or declares `<main aria-labelledby=\"audit-title\">` as part of `HTML Conformance & Accessibility Auditing Lab`."
      },
      {
        "line": "<h1 id=\"audit-title\">Accessibility Ready Section</h1>",
        "explanation": "Executes or declares `<h1 id=\"audit-title\">Accessibility Ready Section</h1` as part of `HTML Conformance & Accessibility Auditing Lab`."
      },
      {
        "line": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">",
        "explanation": "Executes or declares `<img src=\"data:image/svg+xml,%3Csvg xmlns='http://ww` as part of `HTML Conformance & Accessibility Auditing Lab`."
      },
      {
        "line": "<p><a href=\"#report\">Read accessibility audit summary</a></p>",
        "explanation": "Executes or declares `<p><a href=\"#report\">Read accessibility audit summar` as part of `HTML Conformance & Accessibility Auditing Lab`."
      },
      {
        "line": "</main>",
        "explanation": "Executes or declares `</main>` as part of `HTML Conformance & Accessibility Auditing Lab`."
      }
    ],
    "whenAndWhere": [
      "Use HTML Conformance & Accessibility Auditing Lab when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTML Conformance & Accessibility Auditing Lab for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTML Conformance & Accessibility Auditing Lab` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTML Conformance & Accessibility Auditing Lab` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTML Conformance & Accessibility Auditing Lab",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTML Conformance & Accessibility Auditing Lab",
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
        "wrongCode": "<a href=\"/report\">Click here</a>",
        "whyItFails": "'Click here' makes no sense out of context in a screen reader's link directory.",
        "correctedCode": "<a href=\"/report\">Read the accessibility audit summary</a>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTML Conformance & Accessibility Auditing Lab -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTML Conformance & Accessibility Auditing Lab inside the starter workspace.",
          "hints": [
            "Recall the core role of HTML Conformance & Accessibility Auditing Lab: Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs.",
            "Check the syntax key tokens: HTML Conformance & Accessibility Auditing Lab.",
            "Begin with: <main aria-labelledby=\"audit-title\">",
            "Full working snippet:\n<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main[aria-labelledby]",
            "description": "Rendered output includes a valid target element for HTML Conformance & Accessibility Auditing Lab."
          },
          "solutionSnippet": "<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTML Conformance & Accessibility Auditing Lab and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main[aria-labelledby]",
            "description": "Structure or style constraint verified for HTML Conformance & Accessibility Auditing Lab."
          },
          "solutionSnippet": "<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTML Conformance & Accessibility Auditing Lab` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTML Conformance & Accessibility Auditing Lab` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "main[aria-labelledby]",
          "description": "Rendered output includes a valid target element for HTML Conformance & Accessibility Auditing Lab."
        },
        {
          "kind": "dom-exists",
          "selector": "main[aria-labelledby]",
          "description": "Structure or style constraint verified for HTML Conformance & Accessibility Auditing Lab."
        }
      ],
      "sampleSolution": {
        "html": "<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTML Conformance & Accessibility Auditing Lab and state its primary syntax or role.",
          "modelAnswer": "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs."
        },
        {
          "marks": 5,
          "question": "Explain why HTML Conformance & Accessibility Auditing Lab exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Automated tools cannot judge whether an image `alt` text accurately describes a diagram. Example: `<main aria-labelledby=\"audit-title\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTML Conformance & Accessibility Auditing Lab` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTML Conformance & Accessibility Auditing Lab in one sentence?",
          "answer": "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs."
        },
        {
          "question": "What common bug happens with HTML Conformance & Accessibility Auditing Lab and how do you fix it?",
          "answer": "'Click here' makes no sense out of context in a screen reader's link directory."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs.",
        "Why: Automated tools cannot judge whether an image `alt` text accurately describes a diagram.",
        "Watch out: 'Click here' makes no sense out of context in a screen reader's link directory."
      ],
      "keySyntax": [
        "<main aria-labelledby=\"audit-title\">",
        "<h1 id=\"audit-title\">Accessibility Ready Section</h1>",
        "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTML Conformance & Accessibility Auditing Lab.",
          "answer": "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs."
        },
        {
          "prompt": "Fix this mistake: `<a href=\"/report\">Click here</a>`",
          "answer": "<a href=\"/report\">Read the accessibility audit summary</a>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTML Conformance & Accessibility Auditing Lab`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs. (Automated tools cannot judge whether an image `alt` text accurately describes a diagram.)"
    }
  },
  {
    "id": "m06-l11",
    "moduleId": "m06",
    "order": 11,
    "title": "Accessible Interactive Widgets (Tabs & Status Live Regions)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l10"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "accessible"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Custom widgets like tab panels and live toast alerts need explicit state synchronization and non-intrusive announcements.",
    "definition": "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback.",
    "whyItExists": "Visual highlighting of active tabs is invisible to screen readers without `aria-selected`.",
    "syntax": {
      "code": "<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>",
      "language": "html",
      "highlights": [
        "Accessible Interactive Widgets (Tabs & Status Live Regions)"
      ]
    },
    "lineByLine": [
      {
        "line": "<div role=\"tablist\" aria-label=\"Code tabs\">",
        "explanation": "Executes or declares `<div role=\"tablist\" aria-label=\"Code tabs\">` as part of `Accessible Interactive Widgets (Tabs & Status Live Regions)`."
      },
      {
        "line": "<button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>",
        "explanation": "Executes or declares `<button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML` as part of `Accessible Interactive Widgets (Tabs & Status Live Regions)`."
      },
      {
        "line": "<button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>",
        "explanation": "Executes or declares `<button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS` as part of `Accessible Interactive Widgets (Tabs & Status Live Regions)`."
      },
      {
        "line": "</div>",
        "explanation": "Executes or declares `</div>` as part of `Accessible Interactive Widgets (Tabs & Status Live Regions)`."
      },
      {
        "line": "<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>",
        "explanation": "Executes or declares `<p id=\"panel-msg\" role=\"status\">Showing HTML panel</` as part of `Accessible Interactive Widgets (Tabs & Status Live Regions)`."
      }
    ],
    "whenAndWhere": [
      "Use Accessible Interactive Widgets (Tabs & Status Live Regions) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Accessible Interactive Widgets (Tabs & Status Live Regions) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Accessible Interactive Widgets (Tabs & Status Live Regions)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.querySelectorAll('[role=tab]').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('[role=tab]').forEach(t => t.setAttribute('aria-selected', String(t === tab))); document.getElementById('panel-msg').textContent = 'Showing ' + tab.textContent + ' panel'; }));",
      "description": "Modify the code tabs to observe how `Accessible Interactive Widgets (Tabs & Status Live Regions)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Accessible Interactive Widgets (Tabs & Status Live Regions)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Accessible Interactive Widgets (Tabs & Status Live Regions)",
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
        "wrongCode": "<div class=\"tabs\"><span class=\"active\">HTML</span><span>CSS</span></div>",
        "whyItFails": "Zero keyboard focusability or state announcements.",
        "correctedCode": "Use buttons with `role=\"tab\"` and `aria-selected`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Accessible Interactive Widgets (Tabs & Status Live Regions) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Accessible Interactive Widgets (Tabs & Status Live Regions) inside the starter workspace.",
          "hints": [
            "Recall the core role of Accessible Interactive Widgets (Tabs & Status Live Regions): Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback.",
            "Check the syntax key tokens: Accessible Interactive Widgets (Tabs & Status Live Regions).",
            "Begin with: <div role=\"tablist\" aria-label=\"Code tabs\">",
            "Full working snippet:\n<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[role='tablist']",
            "description": "Rendered output includes a valid target element for Accessible Interactive Widgets (Tabs & Status Live Regions)."
          },
          "solutionSnippet": "<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Accessible Interactive Widgets (Tabs & Status Live Regions) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[aria-selected='true']",
            "description": "Structure or style constraint verified for Accessible Interactive Widgets (Tabs & Status Live Regions)."
          },
          "solutionSnippet": "<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Accessible Interactive Widgets (Tabs & Status Live Regions)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Accessible Interactive Widgets (Tabs & Status Live Regions)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "[role='tablist']",
          "description": "Rendered output includes a valid target element for Accessible Interactive Widgets (Tabs & Status Live Regions)."
        },
        {
          "kind": "dom-exists",
          "selector": "[aria-selected='true']",
          "description": "Structure or style constraint verified for Accessible Interactive Widgets (Tabs & Status Live Regions)."
        }
      ],
      "sampleSolution": {
        "html": "<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.querySelectorAll('[role=tab]').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('[role=tab]').forEach(t => t.setAttribute('aria-selected', String(t === tab))); document.getElementById('panel-msg').textContent = 'Showing ' + tab.textContent + ' panel'; }));"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Accessible Interactive Widgets (Tabs & Status Live Regions) and state its primary syntax or role.",
          "modelAnswer": "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback."
        },
        {
          "marks": 5,
          "question": "Explain why Accessible Interactive Widgets (Tabs & Status Live Regions) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Visual highlighting of active tabs is invisible to screen readers without `aria-selected`. Example: `<div role=\"tablist\" aria-label=\"Code tabs\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Accessible Interactive Widgets (Tabs & Status Live Regions)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Accessible Interactive Widgets (Tabs & Status Live Regions) in one sentence?",
          "answer": "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback."
        },
        {
          "question": "What common bug happens with Accessible Interactive Widgets (Tabs & Status Live Regions) and how do you fix it?",
          "answer": "Zero keyboard focusability or state announcements."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback.",
        "Why: Visual highlighting of active tabs is invisible to screen readers without `aria-selected`.",
        "Watch out: Zero keyboard focusability or state announcements."
      ],
      "keySyntax": [
        "<div role=\"tablist\" aria-label=\"Code tabs\">",
        "<button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>",
        "<button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Accessible Interactive Widgets (Tabs & Status Live Regions).",
          "answer": "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"tabs\"><span class=\"active\">HTML</span><span>CSS</span></div>`",
          "answer": "Use buttons with `role=\"tab\"` and `aria-selected`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Accessible Interactive Widgets (Tabs & Status Live Regions)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"stat"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback. (Visual highlighting of active tabs is invisible to screen readers without `aria-selected`.)"
    }
  },
  {
    "id": "m06-l12",
    "moduleId": "m06",
    "order": 12,
    "title": "XML, XHTML & Strict Conformance Boundaries (Ch 35.3)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m06-l11"
    ],
    "bookRef": {
      "chapters": [
        8,
        35
      ],
      "pages": "61-67, 279-282"
    },
    "tags": [
      "html",
      "xml,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Unlike forgiving HTML5 text/html parsing, XHTML/XML enforces strict well-formedness rules.",
    "definition": "XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery.",
    "whyItExists": "Serving `.xhtml` as `text/html` parses it via HTML rules, making `<div />` fail cleanly as a reminder of parser differences.",
    "syntax": {
      "code": "<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>",
      "language": "html",
      "highlights": [
        "XML, XHTML & Strict Conformance Boundaries (Ch 35.3)"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Valid HTML5 Document with Explicit Close Tags -->",
        "explanation": "Executes or declares `<!-- Valid HTML5 Document with Explicit Close Tags -` as part of `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`."
      },
      {
        "line": "<!doctype html>",
        "explanation": "Executes or declares `<!doctype html>` as part of `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`."
      },
      {
        "line": "<html lang=\"en\">",
        "explanation": "Executes or declares `<html lang=\"en\">` as part of `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`."
      },
      {
        "line": "<head><meta charset=\"utf-8\"><title>Strict Check</title></head>",
        "explanation": "Executes or declares `<head><meta charset=\"utf-8\"><title>Strict Check</tit` as part of `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`."
      },
      {
        "line": "<body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>",
        "explanation": "Executes or declares `<body><main><p>Explicitly closed tags parse identica` as part of `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`."
      },
      {
        "line": "</html>",
        "explanation": "Executes or declares `</html>` as part of `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`."
      }
    ],
    "whenAndWhere": [
      "Use XML, XHTML & Strict Conformance Boundaries (Ch 35.3) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing XML, XHTML & Strict Conformance Boundaries (Ch 35.3) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "XML, XHTML & Strict Conformance Boundaries (Ch 35.3)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built XML, XHTML & Strict Conformance Boundaries (Ch 35.3)",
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
        "wrongCode": "<p>Unclosed paragraph<div>Sibling",
        "whyItFails": "Triggers implicit tree repair and divergent nesting.",
        "correctedCode": "<p>Closed paragraph</p><div>Sibling</div>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: XML, XHTML & Strict Conformance Boundaries (Ch 35.3) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for XML, XHTML & Strict Conformance Boundaries (Ch 35.3) inside the starter workspace.",
          "hints": [
            "Recall the core role of XML, XHTML & Strict Conformance Boundaries (Ch 35.3): XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery.",
            "Check the syntax key tokens: XML, XHTML & Strict Conformance Boundaries (Ch 35.3).",
            "Begin with: <!-- Valid HTML5 Document with Explicit Close Tags -->",
            "Full working snippet:\n<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main p",
            "description": "Rendered output includes a valid target element for XML, XHTML & Strict Conformance Boundaries (Ch 35.3)."
          },
          "solutionSnippet": "<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for XML, XHTML & Strict Conformance Boundaries (Ch 35.3) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main p",
            "description": "Structure or style constraint verified for XML, XHTML & Strict Conformance Boundaries (Ch 35.3)."
          },
          "solutionSnippet": "<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "main p",
          "description": "Rendered output includes a valid target element for XML, XHTML & Strict Conformance Boundaries (Ch 35.3)."
        },
        {
          "kind": "dom-exists",
          "selector": "main p",
          "description": "Structure or style constraint verified for XML, XHTML & Strict Conformance Boundaries (Ch 35.3)."
        }
      ],
      "sampleSolution": {
        "html": "<!-- Valid HTML5 Document with Explicit Close Tags -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Strict Check</title></head>\n  <body><main><p>Explicitly closed tags parse identically in every browser.</p></main></body>\n</html>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define XML, XHTML & Strict Conformance Boundaries (Ch 35.3) and state its primary syntax or role.",
          "modelAnswer": "XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery."
        },
        {
          "marks": 5,
          "question": "Explain why XML, XHTML & Strict Conformance Boundaries (Ch 35.3) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Serving `.xhtml` as `text/html` parses it via HTML rules, making `<div />` fail cleanly as a reminder of parser differences. Example: `<!-- Valid HTML5 Document with Explicit Close Tags -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is XML, XHTML & Strict Conformance Boundaries (Ch 35.3) in one sentence?",
          "answer": "XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery."
        },
        {
          "question": "What common bug happens with XML, XHTML & Strict Conformance Boundaries (Ch 35.3) and how do you fix it?",
          "answer": "Triggers implicit tree repair and divergent nesting."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery.",
        "Why: Serving `.xhtml` as `text/html` parses it via HTML rules, making `<div />` fail cleanly as a reminder of parser differences.",
        "Watch out: Triggers implicit tree repair and divergent nesting."
      ],
      "keySyntax": [
        "<!-- Valid HTML5 Document with Explicit Close Tags -->",
        "<!doctype html>",
        "<html lang=\"en\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of XML, XHTML & Strict Conformance Boundaries (Ch 35.3).",
          "answer": "XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery."
        },
        {
          "prompt": "Fix this mistake: `<p>Unclosed paragraph<div>Sibling`",
          "answer": "<p>Closed paragraph</p><div>Sibling</div>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `XML, XHTML & Strict Conformance Boundaries (Ch 35.3)`?",
      "options": [
        "XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: XML requires a single root, quoted attributes, case-sensitive matching tags, and zero unclosed elements (rejecting malformed documents with fatal parse errors), whereas HTML5 applies standardized error recovery. (Serving `.xhtml` as `text/html` parses it via HTML rules, making `<div />` fail cleanly as a reminder of parser differences.)"
    }
  }
];
