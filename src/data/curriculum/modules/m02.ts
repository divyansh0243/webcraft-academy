import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m02-l01",
    "moduleId": "m02",
    "order": 1,
    "title": "HTML Document Structure & DOCTYPE Modes",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "html"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every HTML5 page begins with a short declaration followed by root, head, and body wrappers.",
    "definition": "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`.",
    "whyItExists": "Omitting DOCTYPE flips `document.compatMode` to `BackCompat`, altering box sizing and table inheritance.",
    "syntax": {
      "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>",
      "language": "html",
      "highlights": [
        "HTML Document Structure & DOCTYPE Modes"
      ]
    },
    "lineByLine": [
      {
        "line": "<!DOCTYPE html>",
        "explanation": "Executes or declares `<!DOCTYPE html>` as part of `HTML Document Structure & DOCTYPE Modes`."
      },
      {
        "line": "<html lang=\"en\">",
        "explanation": "Executes or declares `<html lang=\"en\">` as part of `HTML Document Structure & DOCTYPE Modes`."
      },
      {
        "line": "<head>",
        "explanation": "Executes or declares `<head>` as part of `HTML Document Structure & DOCTYPE Modes`."
      },
      {
        "line": "<meta charset=\"UTF-8\">",
        "explanation": "Executes or declares `<meta charset=\"UTF-8\">` as part of `HTML Document Structure & DOCTYPE Modes`."
      },
      {
        "line": "<title>My First Page</title>",
        "explanation": "Executes or declares `<title>My First Page</title>` as part of `HTML Document Structure & DOCTYPE Modes`."
      },
      {
        "line": "</head>",
        "explanation": "Executes or declares `</head>` as part of `HTML Document Structure & DOCTYPE Modes`."
      }
    ],
    "whenAndWhere": [
      "Use HTML Document Structure & DOCTYPE Modes when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTML Document Structure & DOCTYPE Modes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTML Document Structure & DOCTYPE Modes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTML Document Structure & DOCTYPE Modes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTML Document Structure & DOCTYPE Modes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTML Document Structure & DOCTYPE Modes",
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
        "wrongCode": "<html><head><title>Broken</title></head><body><h1>Hi</h1></body></html>",
        "whyItFails": "Missing `<!DOCTYPE html>` triggers Quirks Mode layout incompatibilities across browsers.",
        "correctedCode": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><title>Valid</title></head><body><h1>Hi</h1></body></html>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTML Document Structure & DOCTYPE Modes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTML Document Structure & DOCTYPE Modes inside the starter workspace.",
          "hints": [
            "Recall the core role of HTML Document Structure & DOCTYPE Modes: `<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`.",
            "Check the syntax key tokens: HTML Document Structure & DOCTYPE Modes.",
            "Begin with: <!DOCTYPE html>",
            "Full working snippet:\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h1",
            "description": "Rendered output includes a valid target element for HTML Document Structure & DOCTYPE Modes."
          },
          "solutionSnippet": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTML Document Structure & DOCTYPE Modes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h1",
            "description": "Structure or style constraint verified for HTML Document Structure & DOCTYPE Modes."
          },
          "solutionSnippet": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTML Document Structure & DOCTYPE Modes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTML Document Structure & DOCTYPE Modes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Rendered output includes a valid target element for HTML Document Structure & DOCTYPE Modes."
        },
        {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Structure or style constraint verified for HTML Document Structure & DOCTYPE Modes."
        }
      ],
      "sampleSolution": {
        "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTML Document Structure & DOCTYPE Modes and state its primary syntax or role.",
          "modelAnswer": "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`."
        },
        {
          "marks": 5,
          "question": "Explain why HTML Document Structure & DOCTYPE Modes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitting DOCTYPE flips `document.compatMode` to `BackCompat`, altering box sizing and table inheritance. Example: `<!DOCTYPE html>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTML Document Structure & DOCTYPE Modes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTML Document Structure & DOCTYPE Modes in one sentence?",
          "answer": "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`."
        },
        {
          "question": "What common bug happens with HTML Document Structure & DOCTYPE Modes and how do you fix it?",
          "answer": "Missing `<!DOCTYPE html>` triggers Quirks Mode layout incompatibilities across browsers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`.",
        "Why: Omitting DOCTYPE flips `document.compatMode` to `BackCompat`, altering box sizing and table inheritance.",
        "Watch out: Missing `<!DOCTYPE html>` triggers Quirks Mode layout incompatibilities across browsers."
      ],
      "keySyntax": [
        "<!DOCTYPE html>",
        "<html lang=\"en\">",
        "<head>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTML Document Structure & DOCTYPE Modes.",
          "answer": "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`."
        },
        {
          "prompt": "Fix this mistake: `<html><head><title>Broken</title></head><body><h1>Hi</h1></body></html>`",
          "answer": "<!DOCTYPE html>\n<html lang=\"en\"><head><meta charset=\"UTF-8\"><title>Valid</title></head><body><h1>Hi</h1></body></html>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTML Document Structure & DOCTYPE Modes`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`. (Omitting DOCTYPE flips `document.compatMode` to `BackCompat`, altering box sizing and table inheritance.)"
    },
    "labId": "lab-html-structure"
  },
  {
    "id": "m02-l02",
    "moduleId": "m02",
    "order": 2,
    "title": "Tags vs Elements, Opening & Closing Pairs",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l01"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "tags"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A tag is the bracketed marker (`<p>`), whereas the opening tag, inner content, and closing tag form an element.",
    "definition": "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node.",
    "whyItExists": "Forgetting closing tags or mis-nesting breaks selector matching and accessibility landmarks.",
    "syntax": {
      "code": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
      "language": "html",
      "highlights": [
        "Tags vs Elements, Opening & Closing Pairs"
      ]
    },
    "lineByLine": [
      {
        "line": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
        "explanation": "Executes or declares `<p class=\"lead\">This complete paragraph from start t` as part of `Tags vs Elements, Opening & Closing Pairs`."
      }
    ],
    "whenAndWhere": [
      "Use Tags vs Elements, Opening & Closing Pairs when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Tags vs Elements, Opening & Closing Pairs for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Tags vs Elements, Opening & Closing Pairs` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Tags vs Elements, Opening & Closing Pairs` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Tags vs Elements, Opening & Closing Pairs",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Tags vs Elements, Opening & Closing Pairs",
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
        "wrongCode": "<p><strong>Text</p></strong>",
        "whyItFails": "Overlapping close tags violate LIFO nesting order and produce unexpected DOM trees.",
        "correctedCode": "<p><strong>Text</strong></p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Tags vs Elements, Opening & Closing Pairs -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Tags vs Elements, Opening & Closing Pairs inside the starter workspace.",
          "hints": [
            "Recall the core role of Tags vs Elements, Opening & Closing Pairs: An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node.",
            "Check the syntax key tokens: Tags vs Elements, Opening & Closing Pairs.",
            "Begin with: <p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
            "Full working snippet:\n<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Tags vs Elements, Opening & Closing Pairs."
          },
          "solutionSnippet": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Tags vs Elements, Opening & Closing Pairs and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "strong",
            "description": "Structure or style constraint verified for Tags vs Elements, Opening & Closing Pairs."
          },
          "solutionSnippet": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Tags vs Elements, Opening & Closing Pairs` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Tags vs Elements, Opening & Closing Pairs` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Tags vs Elements, Opening & Closing Pairs."
        },
        {
          "kind": "dom-exists",
          "selector": "strong",
          "description": "Structure or style constraint verified for Tags vs Elements, Opening & Closing Pairs."
        }
      ],
      "sampleSolution": {
        "html": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Tags vs Elements, Opening & Closing Pairs and state its primary syntax or role.",
          "modelAnswer": "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node."
        },
        {
          "marks": 5,
          "question": "Explain why Tags vs Elements, Opening & Closing Pairs exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Forgetting closing tags or mis-nesting breaks selector matching and accessibility landmarks. Example: `<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Tags vs Elements, Opening & Closing Pairs` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Tags vs Elements, Opening & Closing Pairs in one sentence?",
          "answer": "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node."
        },
        {
          "question": "What common bug happens with Tags vs Elements, Opening & Closing Pairs and how do you fix it?",
          "answer": "Overlapping close tags violate LIFO nesting order and produce unexpected DOM trees."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node.",
        "Why: Forgetting closing tags or mis-nesting breaks selector matching and accessibility landmarks.",
        "Watch out: Overlapping close tags violate LIFO nesting order and produce unexpected DOM trees."
      ],
      "keySyntax": [
        "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Tags vs Elements, Opening & Closing Pairs.",
          "answer": "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node."
        },
        {
          "prompt": "Fix this mistake: `<p><strong>Text</p></strong>`",
          "answer": "<p><strong>Text</strong></p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Tags vs Elements, Opening & Closing Pairs`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node. (Forgetting closing tags or mis-nesting breaks selector matching and accessibility landmarks.)"
    }
  },
  {
    "id": "m02-l03",
    "moduleId": "m02",
    "order": 3,
    "title": "Attributes, Quoted Values & Boolean Attributes",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l02"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "attributes,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Attributes live inside opening tags as `name=\"value\"` settings that customize element behavior.",
    "definition": "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text.",
    "whyItExists": "Writing `disabled=\"false\"` still disables a button—boolean attributes are turned off only by removing the attribute.",
    "syntax": {
      "code": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">",
      "language": "html",
      "highlights": [
        "Attributes, Quoted Values & Boolean Attributes"
      ]
    },
    "lineByLine": [
      {
        "line": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>",
        "explanation": "Executes or declares `<button type=\"button\" id=\"save-btn\" class=\"btn\" disa` as part of `Attributes, Quoted Values & Boolean Attributes`."
      },
      {
        "line": "<input type=\"email\" required placeholder=\"you@example.edu\">",
        "explanation": "Executes or declares `<input type=\"email\" required placeholder=\"you@exampl` as part of `Attributes, Quoted Values & Boolean Attributes`."
      }
    ],
    "whenAndWhere": [
      "Use Attributes, Quoted Values & Boolean Attributes when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Attributes, Quoted Values & Boolean Attributes for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Attributes, Quoted Values & Boolean Attributes` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Attributes, Quoted Values & Boolean Attributes` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Attributes, Quoted Values & Boolean Attributes",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Attributes, Quoted Values & Boolean Attributes",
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
        "wrongCode": "<button disabled=\"false\">Should Be Clickable</button>",
        "whyItFails": "Any value on a boolean attribute activates it; the button stays disabled.",
        "correctedCode": "<button type=\"button\">Clickable Button</button>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Attributes, Quoted Values & Boolean Attributes -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Attributes, Quoted Values & Boolean Attributes inside the starter workspace.",
          "hints": [
            "Recall the core role of Attributes, Quoted Values & Boolean Attributes: Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text.",
            "Check the syntax key tokens: Attributes, Quoted Values & Boolean Attributes.",
            "Begin with: <button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>",
            "Full working snippet:\n<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button",
            "description": "Rendered output includes a valid target element for Attributes, Quoted Values & Boolean Attributes."
          },
          "solutionSnippet": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Attributes, Quoted Values & Boolean Attributes and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">"
          ],
          "assertion": {
            "kind": "dom-attr",
            "selector": "input",
            "attr": "required",
            "description": "Input includes the boolean required attribute."
          },
          "solutionSnippet": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Attributes, Quoted Values & Boolean Attributes` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Attributes, Quoted Values & Boolean Attributes` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button",
          "description": "Rendered output includes a valid target element for Attributes, Quoted Values & Boolean Attributes."
        },
        {
          "kind": "dom-attr",
          "selector": "input",
          "attr": "required",
          "description": "Input includes the boolean required attribute."
        }
      ],
      "sampleSolution": {
        "html": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Attributes, Quoted Values & Boolean Attributes and state its primary syntax or role.",
          "modelAnswer": "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text."
        },
        {
          "marks": 5,
          "question": "Explain why Attributes, Quoted Values & Boolean Attributes exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Writing `disabled=\"false\"` still disables a button—boolean attributes are turned off only by removing the attribute. Example: `<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Attributes, Quoted Values & Boolean Attributes` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Attributes, Quoted Values & Boolean Attributes in one sentence?",
          "answer": "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text."
        },
        {
          "question": "What common bug happens with Attributes, Quoted Values & Boolean Attributes and how do you fix it?",
          "answer": "Any value on a boolean attribute activates it; the button stays disabled."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text.",
        "Why: Writing `disabled=\"false\"` still disables a button—boolean attributes are turned off only by removing the attribute.",
        "Watch out: Any value on a boolean attribute activates it; the button stays disabled."
      ],
      "keySyntax": [
        "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>",
        "<input type=\"email\" required placeholder=\"you@example.edu\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Attributes, Quoted Values & Boolean Attributes.",
          "answer": "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text."
        },
        {
          "prompt": "Fix this mistake: `<button disabled=\"false\">Should Be Clickable</button>`",
          "answer": "<button type=\"button\">Clickable Button</button>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Attributes, Quoted Values & Boolean Attributes`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `ch"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text. (Writing `disabled=\"false\"` still disables a button—boolean attributes are turned off only by removing the attribute.)"
    }
  },
  {
    "id": "m02-l04",
    "moduleId": "m02",
    "order": 4,
    "title": "Global Attributes (id, class, data-*, hidden, inert)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l03"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "global"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Some attributes work cleanly on almost every HTML element from `<p>` to `<section>`.",
    "definition": "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element.",
    "whyItExists": "Using `data-*` passes non-secret state cleanly between HTML, CSS, and JavaScript, while `inert` disables background modals accessibly.",
    "syntax": {
      "code": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>",
      "language": "html",
      "highlights": [
        "Global Attributes (id, class, data-*, hidden, inert)"
      ]
    },
    "lineByLine": [
      {
        "line": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">",
        "explanation": "Executes or declares `<section id=\"profile-card\" class=\"card active\" data-` as part of `Global Attributes (id, class, data-*, hidden, inert)`."
      },
      {
        "line": "<h2>Asha Rao</h2>",
        "explanation": "Executes or declares `<h2>Asha Rao</h2>` as part of `Global Attributes (id, class, data-*, hidden, inert)`."
      },
      {
        "line": "<p hidden>Draft note</p>",
        "explanation": "Executes or declares `<p hidden>Draft note</p>` as part of `Global Attributes (id, class, data-*, hidden, inert)`."
      },
      {
        "line": "</section>",
        "explanation": "Executes or declares `</section>` as part of `Global Attributes (id, class, data-*, hidden, inert)`."
      }
    ],
    "whenAndWhere": [
      "Use Global Attributes (id, class, data-*, hidden, inert) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Global Attributes (id, class, data-*, hidden, inert) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Global Attributes (id, class, data-*, hidden, inert)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Global Attributes (id, class, data-*, hidden, inert)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Global Attributes (id, class, data-*, hidden, inert)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Global Attributes (id, class, data-*, hidden, inert)",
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
        "wrongCode": "<div id=\"item\">One</div>\n<div id=\"item\">Two</div>",
        "whyItFails": "Duplicate `id` values violate uniqueness and break `<label for>` and `getElementById` lookups.",
        "correctedCode": "<div class=\"item\">One</div>\n<div class=\"item\">Two</div>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Global Attributes (id, class, data-*, hidden, inert) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Global Attributes (id, class, data-*, hidden, inert) inside the starter workspace.",
          "hints": [
            "Recall the core role of Global Attributes (id, class, data-*, hidden, inert): Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element.",
            "Check the syntax key tokens: Global Attributes (id, class, data-*, hidden, inert).",
            "Begin with: <section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">",
            "Full working snippet:\n<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "[data-student-id]",
            "description": "Rendered output includes a valid target element for Global Attributes (id, class, data-*, hidden, inert)."
          },
          "solutionSnippet": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Global Attributes (id, class, data-*, hidden, inert) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card",
            "description": "Structure or style constraint verified for Global Attributes (id, class, data-*, hidden, inert)."
          },
          "solutionSnippet": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Global Attributes (id, class, data-*, hidden, inert)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Global Attributes (id, class, data-*, hidden, inert)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "[data-student-id]",
          "description": "Rendered output includes a valid target element for Global Attributes (id, class, data-*, hidden, inert)."
        },
        {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Structure or style constraint verified for Global Attributes (id, class, data-*, hidden, inert)."
        }
      ],
      "sampleSolution": {
        "html": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Global Attributes (id, class, data-*, hidden, inert) and state its primary syntax or role.",
          "modelAnswer": "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element."
        },
        {
          "marks": 5,
          "question": "Explain why Global Attributes (id, class, data-*, hidden, inert) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `data-*` passes non-secret state cleanly between HTML, CSS, and JavaScript, while `inert` disables background modals accessibly. Example: `<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Global Attributes (id, class, data-*, hidden, inert)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Global Attributes (id, class, data-*, hidden, inert) in one sentence?",
          "answer": "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element."
        },
        {
          "question": "What common bug happens with Global Attributes (id, class, data-*, hidden, inert) and how do you fix it?",
          "answer": "Duplicate `id` values violate uniqueness and break `<label for>` and `getElementById` lookups."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element.",
        "Why: Using `data-*` passes non-secret state cleanly between HTML, CSS, and JavaScript, while `inert` disables background modals accessibly.",
        "Watch out: Duplicate `id` values violate uniqueness and break `<label for>` and `getElementById` lookups."
      ],
      "keySyntax": [
        "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">",
        "<h2>Asha Rao</h2>",
        "<p hidden>Draft note</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Global Attributes (id, class, data-*, hidden, inert).",
          "answer": "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element."
        },
        {
          "prompt": "Fix this mistake: `<div id=\"item\">One</div>\n<div id=\"item\">Two</div>`",
          "answer": "<div class=\"item\">One</div>\n<div class=\"item\">Two</div>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Global Attributes (id, class, data-*, hidden, inert)`?",
      "options": [
        "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique id",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element. (Using `data-*` passes non-secret state cleanly between HTML, CSS, and JavaScript, while `inert` disables background modals accessibly.)"
    }
  },
  {
    "id": "m02-l05",
    "moduleId": "m02",
    "order": 5,
    "title": "Void Elements (Self-Closing vs Div Mistakes)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l04"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "void"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A small group of HTML elements never wrap text or child elements and need no closing tag.",
    "definition": "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5.",
    "whyItExists": "Beginners often write `<div />` expecting it to self-close, causing the HTML parser to treat everything afterward as inside the div.",
    "syntax": {
      "code": "<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>",
      "language": "html",
      "highlights": [
        "Void Elements (Self-Closing vs Div Mistakes)"
      ]
    },
    "lineByLine": [
      {
        "line": "<label for=\"u\">Username</label><br>",
        "explanation": "Executes or declares `<label for=\"u\">Username</label><br>` as part of `Void Elements (Self-Closing vs Div Mistakes)`."
      },
      {
        "line": "<input id=\"u\" type=\"text\">",
        "explanation": "Executes or declares `<input id=\"u\" type=\"text\">` as part of `Void Elements (Self-Closing vs Div Mistakes)`."
      },
      {
        "line": "<hr>",
        "explanation": "Executes or declares `<hr>` as part of `Void Elements (Self-Closing vs Div Mistakes)`."
      }
    ],
    "whenAndWhere": [
      "Use Void Elements (Self-Closing vs Div Mistakes) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Void Elements (Self-Closing vs Div Mistakes) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Void Elements (Self-Closing vs Div Mistakes)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Void Elements (Self-Closing vs Div Mistakes)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Void Elements (Self-Closing vs Div Mistakes)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Void Elements (Self-Closing vs Div Mistakes)",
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
        "wrongCode": "<div class=\"badge\" />\n<p>After badge</p>",
        "whyItFails": "HTML ignores `/` on non-void elements like `div` and `span`, leaving them unclosed.",
        "correctedCode": "<div class=\"badge\"></div>\n<p>After badge</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Void Elements (Self-Closing vs Div Mistakes) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Void Elements (Self-Closing vs Div Mistakes) inside the starter workspace.",
          "hints": [
            "Recall the core role of Void Elements (Self-Closing vs Div Mistakes): Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5.",
            "Check the syntax key tokens: Void Elements (Self-Closing vs Div Mistakes).",
            "Begin with: <label for=\"u\">Username</label><br>",
            "Full working snippet:\n<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input",
            "description": "Rendered output includes a valid target element for Void Elements (Self-Closing vs Div Mistakes)."
          },
          "solutionSnippet": "<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Void Elements (Self-Closing vs Div Mistakes) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "hr",
            "description": "Structure or style constraint verified for Void Elements (Self-Closing vs Div Mistakes)."
          },
          "solutionSnippet": "<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Void Elements (Self-Closing vs Div Mistakes)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Void Elements (Self-Closing vs Div Mistakes)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input",
          "description": "Rendered output includes a valid target element for Void Elements (Self-Closing vs Div Mistakes)."
        },
        {
          "kind": "dom-exists",
          "selector": "hr",
          "description": "Structure or style constraint verified for Void Elements (Self-Closing vs Div Mistakes)."
        }
      ],
      "sampleSolution": {
        "html": "<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Void Elements (Self-Closing vs Div Mistakes) and state its primary syntax or role.",
          "modelAnswer": "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5."
        },
        {
          "marks": 5,
          "question": "Explain why Void Elements (Self-Closing vs Div Mistakes) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Beginners often write `<div />` expecting it to self-close, causing the HTML parser to treat everything afterward as inside the div. Example: `<label for=\"u\">Username</label><br>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Void Elements (Self-Closing vs Div Mistakes)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Void Elements (Self-Closing vs Div Mistakes) in one sentence?",
          "answer": "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5."
        },
        {
          "question": "What common bug happens with Void Elements (Self-Closing vs Div Mistakes) and how do you fix it?",
          "answer": "HTML ignores `/` on non-void elements like `div` and `span`, leaving them unclosed."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5.",
        "Why: Beginners often write `<div />` expecting it to self-close, causing the HTML parser to treat everything afterward as inside the div.",
        "Watch out: HTML ignores `/` on non-void elements like `div` and `span`, leaving them unclosed."
      ],
      "keySyntax": [
        "<label for=\"u\">Username</label><br>",
        "<input id=\"u\" type=\"text\">",
        "<hr>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Void Elements (Self-Closing vs Div Mistakes).",
          "answer": "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"badge\" />\n<p>After badge</p>`",
          "answer": "<div class=\"badge\"></div>\n<p>After badge</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Void Elements (Self-Closing vs Div Mistakes)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5. (Beginners often write `<div />` expecting it to self-close, causing the HTML parser to treat everything afterward as inside the div.)"
    }
  },
  {
    "id": "m02-l06",
    "moduleId": "m02",
    "order": 6,
    "title": "HTML Nesting Rules & Content Models (Ch 35)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l05"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "html"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "HTML elements categorize what children they permit: flow, phrasing, heading, interactive, metadata, or embedded.",
    "definition": "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other.",
    "whyItExists": "Placing a `<div>` inside `<p>` silently auto-closes the `<p>`, scrambling styling and DOM selection.",
    "syntax": {
      "code": "<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>",
      "language": "html",
      "highlights": [
        "HTML Nesting Rules & Content Models (Ch 35)"
      ]
    },
    "lineByLine": [
      {
        "line": "<article>",
        "explanation": "Executes or declares `<article>` as part of `HTML Nesting Rules & Content Models (Ch 35)`."
      },
      {
        "line": "<h2>Notice</h2>",
        "explanation": "Executes or declares `<h2>Notice</h2>` as part of `HTML Nesting Rules & Content Models (Ch 35)`."
      },
      {
        "line": "<p>Read the <strong>guidelines</strong> carefully.</p>",
        "explanation": "Executes or declares `<p>Read the <strong>guidelines</strong> carefully.</` as part of `HTML Nesting Rules & Content Models (Ch 35)`."
      },
      {
        "line": "</article>",
        "explanation": "Executes or declares `</article>` as part of `HTML Nesting Rules & Content Models (Ch 35)`."
      }
    ],
    "whenAndWhere": [
      "Use HTML Nesting Rules & Content Models (Ch 35) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTML Nesting Rules & Content Models (Ch 35) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTML Nesting Rules & Content Models (Ch 35)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTML Nesting Rules & Content Models (Ch 35)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTML Nesting Rules & Content Models (Ch 35)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTML Nesting Rules & Content Models (Ch 35)",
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
        "wrongCode": "<p>First line<div>Nested box</div>Continuation</p>",
        "whyItFails": "The HTML parser auto-closes `<p>` before `<div>`, leaving 'Continuation' orphaned outside.",
        "correctedCode": "<div class=\"notice\">\n  <p>First line</p>\n  <div>Nested box</div>\n  <p>Continuation</p>\n</div>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTML Nesting Rules & Content Models (Ch 35) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTML Nesting Rules & Content Models (Ch 35) inside the starter workspace.",
          "hints": [
            "Recall the core role of HTML Nesting Rules & Content Models (Ch 35): Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other.",
            "Check the syntax key tokens: HTML Nesting Rules & Content Models (Ch 35).",
            "Begin with: <article>",
            "Full working snippet:\n<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article p strong",
            "description": "Rendered output includes a valid target element for HTML Nesting Rules & Content Models (Ch 35)."
          },
          "solutionSnippet": "<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTML Nesting Rules & Content Models (Ch 35) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article p strong",
            "description": "Structure or style constraint verified for HTML Nesting Rules & Content Models (Ch 35)."
          },
          "solutionSnippet": "<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTML Nesting Rules & Content Models (Ch 35)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTML Nesting Rules & Content Models (Ch 35)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "article p strong",
          "description": "Rendered output includes a valid target element for HTML Nesting Rules & Content Models (Ch 35)."
        },
        {
          "kind": "dom-exists",
          "selector": "article p strong",
          "description": "Structure or style constraint verified for HTML Nesting Rules & Content Models (Ch 35)."
        }
      ],
      "sampleSolution": {
        "html": "<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTML Nesting Rules & Content Models (Ch 35) and state its primary syntax or role.",
          "modelAnswer": "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other."
        },
        {
          "marks": 5,
          "question": "Explain why HTML Nesting Rules & Content Models (Ch 35) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Placing a `<div>` inside `<p>` silently auto-closes the `<p>`, scrambling styling and DOM selection. Example: `<article>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTML Nesting Rules & Content Models (Ch 35)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTML Nesting Rules & Content Models (Ch 35) in one sentence?",
          "answer": "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other."
        },
        {
          "question": "What common bug happens with HTML Nesting Rules & Content Models (Ch 35) and how do you fix it?",
          "answer": "The HTML parser auto-closes `<p>` before `<div>`, leaving 'Continuation' orphaned outside."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other.",
        "Why: Placing a `<div>` inside `<p>` silently auto-closes the `<p>`, scrambling styling and DOM selection.",
        "Watch out: The HTML parser auto-closes `<p>` before `<div>`, leaving 'Continuation' orphaned outside."
      ],
      "keySyntax": [
        "<article>",
        "<h2>Notice</h2>",
        "<p>Read the <strong>guidelines</strong> carefully.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTML Nesting Rules & Content Models (Ch 35).",
          "answer": "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other."
        },
        {
          "prompt": "Fix this mistake: `<p>First line<div>Nested box</div>Continuation</p>`",
          "answer": "<div class=\"notice\">\n  <p>First line</p>\n  <div>Nested box</div>\n  <p>Continuation</p>\n</div>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTML Nesting Rules & Content Models (Ch 35)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other. (Placing a `<div>` inside `<p>` silently auto-closes the `<p>`, scrambling styling and DOM selection.)"
    }
  },
  {
    "id": "m02-l07",
    "moduleId": "m02",
    "order": 7,
    "title": "HTML Comments & Production Security Hygiene",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l06"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "html"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Comments annotate markup (`<!-- note -->`) for humans and are ignored by visual rendering, yet still arrive over the network.",
    "definition": "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source.",
    "whyItExists": "Developers accidentally leak TODO admin routes, internal API hostnames, or test passwords in unstripped comments.",
    "syntax": {
      "code": "<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>",
      "language": "html",
      "highlights": [
        "HTML Comments & Production Security Hygiene"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Primary curriculum container -->",
        "explanation": "Executes or declares `<!-- Primary curriculum container -->` as part of `HTML Comments & Production Security Hygiene`."
      },
      {
        "line": "<main id=\"courses\">",
        "explanation": "Executes or declares `<main id=\"courses\">` as part of `HTML Comments & Production Security Hygiene`."
      },
      {
        "line": "<p>HTML Core Track</p>",
        "explanation": "Executes or declares `<p>HTML Core Track</p>` as part of `HTML Comments & Production Security Hygiene`."
      },
      {
        "line": "</main>",
        "explanation": "Executes or declares `</main>` as part of `HTML Comments & Production Security Hygiene`."
      }
    ],
    "whenAndWhere": [
      "Use HTML Comments & Production Security Hygiene when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTML Comments & Production Security Hygiene for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTML Comments & Production Security Hygiene` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTML Comments & Production Security Hygiene` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTML Comments & Production Security Hygiene",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTML Comments & Production Security Hygiene",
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
        "wrongCode": "<!-- TODO: admin bypass /api/debug?key=dev123 -->",
        "whyItFails": "Any visitor can press Ctrl+U and read HTML comments during passive reconnaissance.",
        "correctedCode": "<!-- Explain why a layout wrapper exists; never include secrets or internal URLs -->\n<main id=\"courses\"><p>HTML Core Track</p></main>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTML Comments & Production Security Hygiene -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTML Comments & Production Security Hygiene inside the starter workspace.",
          "hints": [
            "Recall the core role of HTML Comments & Production Security Hygiene: HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source.",
            "Check the syntax key tokens: HTML Comments & Production Security Hygiene.",
            "Begin with: <!-- Primary curriculum container -->",
            "Full working snippet:\n<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main",
            "description": "Rendered output includes a valid target element for HTML Comments & Production Security Hygiene."
          },
          "solutionSnippet": "<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTML Comments & Production Security Hygiene and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "main",
            "description": "Structure or style constraint verified for HTML Comments & Production Security Hygiene."
          },
          "solutionSnippet": "<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTML Comments & Production Security Hygiene` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTML Comments & Production Security Hygiene` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "main",
          "description": "Rendered output includes a valid target element for HTML Comments & Production Security Hygiene."
        },
        {
          "kind": "dom-exists",
          "selector": "main",
          "description": "Structure or style constraint verified for HTML Comments & Production Security Hygiene."
        }
      ],
      "sampleSolution": {
        "html": "<!-- Primary curriculum container -->\n<main id=\"courses\">\n  <p>HTML Core Track</p>\n</main>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTML Comments & Production Security Hygiene and state its primary syntax or role.",
          "modelAnswer": "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source."
        },
        {
          "marks": 5,
          "question": "Explain why HTML Comments & Production Security Hygiene exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Developers accidentally leak TODO admin routes, internal API hostnames, or test passwords in unstripped comments. Example: `<!-- Primary curriculum container -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTML Comments & Production Security Hygiene` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTML Comments & Production Security Hygiene in one sentence?",
          "answer": "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source."
        },
        {
          "question": "What common bug happens with HTML Comments & Production Security Hygiene and how do you fix it?",
          "answer": "Any visitor can press Ctrl+U and read HTML comments during passive reconnaissance."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source.",
        "Why: Developers accidentally leak TODO admin routes, internal API hostnames, or test passwords in unstripped comments.",
        "Watch out: Any visitor can press Ctrl+U and read HTML comments during passive reconnaissance."
      ],
      "keySyntax": [
        "<!-- Primary curriculum container -->",
        "<main id=\"courses\">",
        "<p>HTML Core Track</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTML Comments & Production Security Hygiene.",
          "answer": "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source."
        },
        {
          "prompt": "Fix this mistake: `<!-- TODO: admin bypass /api/debug?key=dev123 -->`",
          "answer": "<!-- Explain why a layout wrapper exists; never include secrets or internal URLs -->\n<main id=\"courses\"><p>HTML Core Track</p></main>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTML Comments & Production Security Hygiene`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain ful"
      ],
      "correctIndex": 3,
      "explanation": "Correct: HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source. (Developers accidentally leak TODO admin routes, internal API hostnames, or test passwords in unstripped comments.)"
    }
  },
  {
    "id": "m02-l08",
    "moduleId": "m02",
    "order": 8,
    "title": "HTML Entities & Output Encoding Foundations",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l07"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "html"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Characters like `<`, `>`, and `&` hold special parsing meaning in HTML, so entities render them safely as visible text.",
    "definition": "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously.",
    "whyItExists": "Converting `<` to `&lt;` before rendering user input stops untrusted strings from executing as HTML tags (the core of XSS defense).",
    "syntax": {
      "code": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
      "language": "html",
      "highlights": [
        "HTML Entities & Output Encoding Foundations"
      ]
    },
    "lineByLine": [
      {
        "line": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
        "explanation": "Executes or declares `<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdas` as part of `HTML Entities & Output Encoding Foundations`."
      }
    ],
    "whenAndWhere": [
      "Use HTML Entities & Output Encoding Foundations when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTML Entities & Output Encoding Foundations for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTML Entities & Output Encoding Foundations` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTML Entities & Output Encoding Foundations` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTML Entities & Output Encoding Foundations",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTML Entities & Output Encoding Foundations",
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
        "wrongCode": "<p>Write <p>Hello</p> in HTML</p>",
        "whyItFails": "Unencoded `<p>` is parsed as an actual nested paragraph element instead of literal code text.",
        "correctedCode": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> in HTML</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTML Entities & Output Encoding Foundations -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTML Entities & Output Encoding Foundations inside the starter workspace.",
          "hints": [
            "Recall the core role of HTML Entities & Output Encoding Foundations: Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously.",
            "Check the syntax key tokens: HTML Entities & Output Encoding Foundations.",
            "Begin with: <p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
            "Full working snippet:\n<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "code",
            "description": "Rendered output includes a valid target element for HTML Entities & Output Encoding Foundations."
          },
          "solutionSnippet": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTML Entities & Output Encoding Foundations and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "code",
            "description": "Structure or style constraint verified for HTML Entities & Output Encoding Foundations."
          },
          "solutionSnippet": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTML Entities & Output Encoding Foundations` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTML Entities & Output Encoding Foundations` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "code",
          "description": "Rendered output includes a valid target element for HTML Entities & Output Encoding Foundations."
        },
        {
          "kind": "dom-exists",
          "selector": "code",
          "description": "Structure or style constraint verified for HTML Entities & Output Encoding Foundations."
        }
      ],
      "sampleSolution": {
        "html": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTML Entities & Output Encoding Foundations and state its primary syntax or role.",
          "modelAnswer": "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously."
        },
        {
          "marks": 5,
          "question": "Explain why HTML Entities & Output Encoding Foundations exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Converting `<` to `&lt;` before rendering user input stops untrusted strings from executing as HTML tags (the core of XSS defense). Example: `<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTML Entities & Output Encoding Foundations` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTML Entities & Output Encoding Foundations in one sentence?",
          "answer": "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously."
        },
        {
          "question": "What common bug happens with HTML Entities & Output Encoding Foundations and how do you fix it?",
          "answer": "Unencoded `<p>` is parsed as an actual nested paragraph element instead of literal code text."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously.",
        "Why: Converting `<` to `&lt;` before rendering user input stops untrusted strings from executing as HTML tags (the core of XSS defense).",
        "Watch out: Unencoded `<p>` is parsed as an actual nested paragraph element instead of literal code text."
      ],
      "keySyntax": [
        "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTML Entities & Output Encoding Foundations.",
          "answer": "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously."
        },
        {
          "prompt": "Fix this mistake: `<p>Write <p>Hello</p> in HTML</p>`",
          "answer": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> in HTML</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTML Entities & Output Encoding Foundations`?",
      "options": [
        "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously. (Converting `<` to `&lt;` before rendering user input stops untrusted strings from executing as HTML tags (the core of XSS defense).)"
    }
  },
  {
    "id": "m02-l09",
    "moduleId": "m02",
    "order": 9,
    "title": "Document Language (`lang`), Direction (`dir`) & Charset",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l08"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "document"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Explicit language, writing direction, and UTF-8 encoding make pages work seamlessly across scripts, translators, and screen readers.",
    "definition": "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow.",
    "whyItExists": "Missing `charset` corrupts accented letters or currency signs; missing `lang` makes screen readers mispronounce text.",
    "syntax": {
      "code": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
      "language": "html",
      "highlights": [
        "Document Language (`lang`), Direction (`dir`) & Charset"
      ]
    },
    "lineByLine": [
      {
        "line": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
        "explanation": "Executes or declares `<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir` as part of `Document Language (`lang`), Direction (`dir`) & Charset`."
      }
    ],
    "whenAndWhere": [
      "Use Document Language (`lang`), Direction (`dir`) & Charset when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Document Language (`lang`), Direction (`dir`) & Charset for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Document Language (`lang`), Direction (`dir`) & Charset` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Document Language (`lang`), Direction (`dir`) & Charset` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Document Language (`lang`), Direction (`dir`) & Charset",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Document Language (`lang`), Direction (`dir`) & Charset",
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
        "wrongCode": "<html><head><title>Site</title></head><body><p>₹500</p></body></html>",
        "whyItFails": "Missing `<meta charset=\"UTF-8\">` and `lang` attribute leads to mojibake and poor accessibility.",
        "correctedCode": "<!doctype html><html lang=\"en\"><head><meta charset=\"UTF-8\"><title>Site</title></head><body><p>₹500</p></body></html>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Document Language (`lang`), Direction (`dir`) & Charset -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Document Language (`lang`), Direction (`dir`) & Charset inside the starter workspace.",
          "hints": [
            "Recall the core role of Document Language (`lang`), Direction (`dir`) & Charset: `<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow.",
            "Check the syntax key tokens: Document Language (`lang`), Direction (`dir`) & Charset.",
            "Begin with: <p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
            "Full working snippet:\n<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p[lang]",
            "description": "Rendered output includes a valid target element for Document Language (`lang`), Direction (`dir`) & Charset."
          },
          "solutionSnippet": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Document Language (`lang`), Direction (`dir`) & Charset and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p[lang]",
            "description": "Structure or style constraint verified for Document Language (`lang`), Direction (`dir`) & Charset."
          },
          "solutionSnippet": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Document Language (`lang`), Direction (`dir`) & Charset` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Document Language (`lang`), Direction (`dir`) & Charset` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p[lang]",
          "description": "Rendered output includes a valid target element for Document Language (`lang`), Direction (`dir`) & Charset."
        },
        {
          "kind": "dom-exists",
          "selector": "p[lang]",
          "description": "Structure or style constraint verified for Document Language (`lang`), Direction (`dir`) & Charset."
        }
      ],
      "sampleSolution": {
        "html": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Document Language (`lang`), Direction (`dir`) & Charset and state its primary syntax or role.",
          "modelAnswer": "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow."
        },
        {
          "marks": 5,
          "question": "Explain why Document Language (`lang`), Direction (`dir`) & Charset exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Missing `charset` corrupts accented letters or currency signs; missing `lang` makes screen readers mispronounce text. Example: `<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Document Language (`lang`), Direction (`dir`) & Charset` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Document Language (`lang`), Direction (`dir`) & Charset in one sentence?",
          "answer": "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow."
        },
        {
          "question": "What common bug happens with Document Language (`lang`), Direction (`dir`) & Charset and how do you fix it?",
          "answer": "Missing `<meta charset=\"UTF-8\">` and `lang` attribute leads to mojibake and poor accessibility."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow.",
        "Why: Missing `charset` corrupts accented letters or currency signs; missing `lang` makes screen readers mispronounce text.",
        "Watch out: Missing `<meta charset=\"UTF-8\">` and `lang` attribute leads to mojibake and poor accessibility."
      ],
      "keySyntax": [
        "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Document Language (`lang`), Direction (`dir`) & Charset.",
          "answer": "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow."
        },
        {
          "prompt": "Fix this mistake: `<html><head><title>Site</title></head><body><p>₹500</p></body></html>`",
          "answer": "<!doctype html><html lang=\"en\"><head><meta charset=\"UTF-8\"><title>Site</title></head><body><p>₹500</p></body></html>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Document Language (`lang`), Direction (`dir`) & Charset`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hype",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow. (Missing `charset` corrupts accented letters or currency signs; missing `lang` makes screen readers mispronounce text.)"
    }
  },
  {
    "id": "m02-l10",
    "moduleId": "m02",
    "order": 10,
    "title": "Everything Inside `<head>`, Metadata, Title & Favicon",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l09"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "everything"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`<head>` holds invisible machine-readable configuration: title, viewport, description, icons, Open Graph cards, stylesheets, and preloads.",
    "definition": "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading.",
    "whyItExists": "Omitting the viewport meta shrinks websites to 980px miniatures on phones.",
    "syntax": {
      "code": "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Interactive university HTML/CSS guide.\">\n  <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">\n  <title>Syllabus | WebCraft</title>\n</head>",
      "language": "html",
      "highlights": [
        "Everything Inside `<head>`, Metadata, Title & Favicon"
      ]
    },
    "lineByLine": [
      {
        "line": "<head>",
        "explanation": "Executes or declares `<head>` as part of `Everything Inside `<head>`, Metadata, Title & Favicon`."
      },
      {
        "line": "<meta charset=\"UTF-8\">",
        "explanation": "Executes or declares `<meta charset=\"UTF-8\">` as part of `Everything Inside `<head>`, Metadata, Title & Favicon`."
      },
      {
        "line": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
        "explanation": "Executes or declares `<meta name=\"viewport\" content=\"width=device-width, i` as part of `Everything Inside `<head>`, Metadata, Title & Favicon`."
      },
      {
        "line": "<meta name=\"description\" content=\"Interactive university HTML/CSS guide.\">",
        "explanation": "Executes or declares `<meta name=\"description\" content=\"Interactive univer` as part of `Everything Inside `<head>`, Metadata, Title & Favicon`."
      },
      {
        "line": "<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">",
        "explanation": "Executes or declares `<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg` as part of `Everything Inside `<head>`, Metadata, Title & Favicon`."
      },
      {
        "line": "<title>Syllabus | WebCraft</title>",
        "explanation": "Executes or declares `<title>Syllabus | WebCraft</title>` as part of `Everything Inside `<head>`, Metadata, Title & Favicon`."
      }
    ],
    "whenAndWhere": [
      "Use Everything Inside `<head>`, Metadata, Title & Favicon when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Everything Inside `<head>`, Metadata, Title & Favicon for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Everything Inside `<head>`, Metadata, Title & Favicon` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Head metadata configured cleanly: UTF-8, responsive viewport, favicon, and SEO title.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Everything Inside `<head>`, Metadata, Title & Favicon` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Everything Inside `<head>`, Metadata, Title & Favicon",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Everything Inside `<head>`, Metadata, Title & Favicon",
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
        "wrongCode": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, user-scalable=no\">",
        "whyItFails": "Disabling pinch-zoom (`user-scalable=no` or `maximum-scale=1`) fails WCAG 2.2 accessibility.",
        "correctedCode": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Everything Inside `<head>`, Metadata, Title & Favicon -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Everything Inside `<head>`, Metadata, Title & Favicon inside the starter workspace.",
          "hints": [
            "Recall the core role of Everything Inside `<head>`, Metadata, Title & Favicon: Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading.",
            "Check the syntax key tokens: Everything Inside `<head>`, Metadata, Title & Favicon.",
            "Begin with: <head>",
            "Full working snippet:\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Interactive university HTML/CSS guide.\">\n  <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">\n  <title>Syllabus | WebCraft</title>\n</head>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Everything Inside `<head>`, Metadata, Title & Favicon."
          },
          "solutionSnippet": "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Interactive university HTML/CSS guide.\">\n  <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">\n  <title>Syllabus | WebCraft</title>\n</head>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Everything Inside `<head>`, Metadata, Title & Favicon and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Head metadata configured cleanly: UTF-8, responsive viewport, favicon, and SEO title.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Everything Inside `<head>`, Metadata, Title & Favicon."
          },
          "solutionSnippet": "<p>Head metadata configured cleanly: UTF-8, responsive viewport, favicon, and SEO title.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Everything Inside `<head>`, Metadata, Title & Favicon` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Everything Inside `<head>`, Metadata, Title & Favicon` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Everything Inside `<head>`, Metadata, Title & Favicon."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Everything Inside `<head>`, Metadata, Title & Favicon."
        }
      ],
      "sampleSolution": {
        "html": "<p>Head metadata configured cleanly: UTF-8, responsive viewport, favicon, and SEO title.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Everything Inside `<head>`, Metadata, Title & Favicon and state its primary syntax or role.",
          "modelAnswer": "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading."
        },
        {
          "marks": 5,
          "question": "Explain why Everything Inside `<head>`, Metadata, Title & Favicon exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitting the viewport meta shrinks websites to 980px miniatures on phones. Example: `<head>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Everything Inside `<head>`, Metadata, Title & Favicon` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Everything Inside `<head>`, Metadata, Title & Favicon in one sentence?",
          "answer": "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading."
        },
        {
          "question": "What common bug happens with Everything Inside `<head>`, Metadata, Title & Favicon and how do you fix it?",
          "answer": "Disabling pinch-zoom (`user-scalable=no` or `maximum-scale=1`) fails WCAG 2.2 accessibility."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading.",
        "Why: Omitting the viewport meta shrinks websites to 980px miniatures on phones.",
        "Watch out: Disabling pinch-zoom (`user-scalable=no` or `maximum-scale=1`) fails WCAG 2.2 accessibility."
      ],
      "keySyntax": [
        "<head>",
        "<meta charset=\"UTF-8\">",
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Everything Inside `<head>`, Metadata, Title & Favicon.",
          "answer": "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading."
        },
        {
          "prompt": "Fix this mistake: `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, user-scalable=no\">`",
          "answer": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Everything Inside `<head>`, Metadata, Title & Favicon`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link re",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading. (Omitting the viewport meta shrinks websites to 980px miniatures on phones.)"
    }
  },
  {
    "id": "m02-l11",
    "moduleId": "m02",
    "order": 11,
    "title": "Script Loading: Blocking, `async`, `defer` & `type=\"module\"`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l10"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "script"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A plain `<script src>` pauses HTML parsing immediately until downloaded and run, slowing first paint.",
    "definition": "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope.",
    "whyItExists": "Placing `<script src=\"app.js\" defer>` in `<head>` prevents null DOM queries without blocking rendering.",
    "syntax": {
      "code": "<script src=\"analytics.js\" async></script>\n<script src=\"app.js\" defer></script>\n<script type=\"module\" src=\"main.js\"></script>",
      "language": "html",
      "highlights": [
        "Script Loading: Blocking, `async`, `defer` & `type=\"module\"`"
      ]
    },
    "lineByLine": [
      {
        "line": "<script src=\"analytics.js\" async></script>",
        "explanation": "Executes or declares `<script src=\"analytics.js\" async></script>` as part of `Script Loading: Blocking, `async`, `defer` & `type=\"module\"``."
      },
      {
        "line": "<script src=\"app.js\" defer></script>",
        "explanation": "Executes or declares `<script src=\"app.js\" defer></script>` as part of `Script Loading: Blocking, `async`, `defer` & `type=\"module\"``."
      },
      {
        "line": "<script type=\"module\" src=\"main.js\"></script>",
        "explanation": "Executes or declares `<script type=\"module\" src=\"main.js\"></script>` as part of `Script Loading: Blocking, `async`, `defer` & `type=\"module\"``."
      }
    ],
    "whenAndWhere": [
      "Use Script Loading: Blocking, `async`, `defer` & `type=\"module\"` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Script Loading: Blocking, `async`, `defer` & `type=\"module\"` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Script Loading: Blocking, `async`, `defer` & `type=\"module\"`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"status\">Deferred scripts execute after DOM elements exist.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Script Loading: Blocking, `async`, `defer` & `type=\"module\"`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Script Loading: Blocking, `async`, `defer` & `type=\"module\"`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Script Loading: Blocking, `async`, `defer` & `type=\"module\"`",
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
        "wrongCode": "<head><script src=\"dom-init.js\"></script></head>",
        "whyItFails": "Parser halts and `document.querySelector('#btn')` inside `dom-init.js` returns `null` because `<body>` hasn't parsed yet.",
        "correctedCode": "<head><script src=\"dom-init.js\" defer></script></head>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Script Loading: Blocking, `async`, `defer` & `type=\"module\"` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Script Loading: Blocking, `async`, `defer` & `type=\"module\"` inside the starter workspace.",
          "hints": [
            "Recall the core role of Script Loading: Blocking, `async`, `defer` & `type=\"module\"`: `defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope.",
            "Check the syntax key tokens: Script Loading: Blocking, `async`, `defer` & `type=\"module\"`.",
            "Begin with: <script src=\"analytics.js\" async></script>",
            "Full working snippet:\n<script src=\"analytics.js\" async></script>\n<script src=\"app.js\" defer></script>\n<script type=\"module\" src=\"main.js\"></script>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#status",
            "description": "Rendered output includes a valid target element for Script Loading: Blocking, `async`, `defer` & `type=\"module\"`."
          },
          "solutionSnippet": "<script src=\"analytics.js\" async></script>\n<script src=\"app.js\" defer></script>\n<script type=\"module\" src=\"main.js\"></script>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Script Loading: Blocking, `async`, `defer` & `type=\"module\"` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"status\">Deferred scripts execute after DOM elements exist.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#status",
            "description": "Structure or style constraint verified for Script Loading: Blocking, `async`, `defer` & `type=\"module\"`."
          },
          "solutionSnippet": "<p id=\"status\">Deferred scripts execute after DOM elements exist.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Script Loading: Blocking, `async`, `defer` & `type=\"module\"`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Script Loading: Blocking, `async`, `defer` & `type=\"module\"`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#status",
          "description": "Rendered output includes a valid target element for Script Loading: Blocking, `async`, `defer` & `type=\"module\"`."
        },
        {
          "kind": "dom-exists",
          "selector": "#status",
          "description": "Structure or style constraint verified for Script Loading: Blocking, `async`, `defer` & `type=\"module\"`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"status\">Deferred scripts execute after DOM elements exist.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Script Loading: Blocking, `async`, `defer` & `type=\"module\"` and state its primary syntax or role.",
          "modelAnswer": "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope."
        },
        {
          "marks": 5,
          "question": "Explain why Script Loading: Blocking, `async`, `defer` & `type=\"module\"` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Placing `<script src=\"app.js\" defer>` in `<head>` prevents null DOM queries without blocking rendering. Example: `<script src=\"analytics.js\" async></script>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Script Loading: Blocking, `async`, `defer` & `type=\"module\"`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Script Loading: Blocking, `async`, `defer` & `type=\"module\"` in one sentence?",
          "answer": "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope."
        },
        {
          "question": "What common bug happens with Script Loading: Blocking, `async`, `defer` & `type=\"module\"` and how do you fix it?",
          "answer": "Parser halts and `document.querySelector('#btn')` inside `dom-init.js` returns `null` because `<body>` hasn't parsed yet."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope.",
        "Why: Placing `<script src=\"app.js\" defer>` in `<head>` prevents null DOM queries without blocking rendering.",
        "Watch out: Parser halts and `document.querySelector('#btn')` inside `dom-init.js` returns `null` because `<body>` hasn't parsed yet."
      ],
      "keySyntax": [
        "<script src=\"analytics.js\" async></script>",
        "<script src=\"app.js\" defer></script>",
        "<script type=\"module\" src=\"main.js\"></script>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Script Loading: Blocking, `async`, `defer` & `type=\"module\"`.",
          "answer": "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope."
        },
        {
          "prompt": "Fix this mistake: `<head><script src=\"dom-init.js\"></script></head>`",
          "answer": "<head><script src=\"dom-init.js\" defer></script></head>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Script Loading: Blocking, `async`, `defer` & `type=\"module\"``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` run"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope. (Placing `<script src=\"app.js\" defer>` in `<head>` prevents null DOM queries without blocking rendering.)"
    }
  },
  {
    "id": "m02-l12",
    "moduleId": "m02",
    "order": 12,
    "title": "Block vs Inline Elements, HTML Parsing & Error Recovery",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m02-l11"
    ],
    "bookRef": {
      "chapters": [
        2,
        35
      ],
      "pages": "16-26, 279-282"
    },
    "tags": [
      "html",
      "block"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "HTML never crashes on typos—instead, its parser applies deterministic recovery rules to construct a valid DOM tree.",
    "definition": "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting.",
    "whyItExists": "Silent parser recovery can wrap unintended regions in broken anchors or divs unless verified with a W3C conformance validator and DevTools.",
    "syntax": {
      "code": "<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>",
      "language": "html",
      "highlights": [
        "Block vs Inline Elements, HTML Parsing & Error Recovery"
      ]
    },
    "lineByLine": [
      {
        "line": "<div class=\"block-box\">Block container (starts new line)</div>",
        "explanation": "Executes or declares `<div class=\"block-box\">Block container (starts new l` as part of `Block vs Inline Elements, HTML Parsing & Error Recovery`."
      },
      {
        "line": "<p>Inline <span class=\"tag\">span</span> flows inside text.</p>",
        "explanation": "Executes or declares `<p>Inline <span class=\"tag\">span</span> flows inside` as part of `Block vs Inline Elements, HTML Parsing & Error Recovery`."
      }
    ],
    "whenAndWhere": [
      "Use Block vs Inline Elements, HTML Parsing & Error Recovery when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Block vs Inline Elements, HTML Parsing & Error Recovery for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Block vs Inline Elements, HTML Parsing & Error Recovery` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>",
      "css": ".block-box { background: #ebf0fe; padding: 8px; border-radius: 6px; margin-bottom: 8px; }\n.tag { background: #fef3c7; padding: 2px 6px; border-radius: 4px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Block vs Inline Elements, HTML Parsing & Error Recovery` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Block vs Inline Elements, HTML Parsing & Error Recovery",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Block vs Inline Elements, HTML Parsing & Error Recovery",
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
        "wrongCode": "<span><p>Block inside inline</p></span>",
        "whyItFails": "Violates phrasing content rules and causes unpredictable CSS inheritance.",
        "correctedCode": "<div><p>Block inside flow container</p></div>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Block vs Inline Elements, HTML Parsing & Error Recovery -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Block vs Inline Elements, HTML Parsing & Error Recovery inside the starter workspace.",
          "hints": [
            "Recall the core role of Block vs Inline Elements, HTML Parsing & Error Recovery: Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting.",
            "Check the syntax key tokens: Block vs Inline Elements, HTML Parsing & Error Recovery.",
            "Begin with: <div class=\"block-box\">Block container (starts new line)</div>",
            "Full working snippet:\n<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".block-box",
            "description": "Rendered output includes a valid target element for Block vs Inline Elements, HTML Parsing & Error Recovery."
          },
          "solutionSnippet": "<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Block vs Inline Elements, HTML Parsing & Error Recovery and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".tag",
            "description": "Structure or style constraint verified for Block vs Inline Elements, HTML Parsing & Error Recovery."
          },
          "solutionSnippet": "<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Block vs Inline Elements, HTML Parsing & Error Recovery` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Block vs Inline Elements, HTML Parsing & Error Recovery` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".block-box",
          "description": "Rendered output includes a valid target element for Block vs Inline Elements, HTML Parsing & Error Recovery."
        },
        {
          "kind": "dom-exists",
          "selector": ".tag",
          "description": "Structure or style constraint verified for Block vs Inline Elements, HTML Parsing & Error Recovery."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>",
        "css": ".block-box { background: #ebf0fe; padding: 8px; border-radius: 6px; margin-bottom: 8px; }\n.tag { background: #fef3c7; padding: 2px 6px; border-radius: 4px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Block vs Inline Elements, HTML Parsing & Error Recovery and state its primary syntax or role.",
          "modelAnswer": "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting."
        },
        {
          "marks": 5,
          "question": "Explain why Block vs Inline Elements, HTML Parsing & Error Recovery exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Silent parser recovery can wrap unintended regions in broken anchors or divs unless verified with a W3C conformance validator and DevTools. Example: `<div class=\"block-box\">Block container (starts new line)</div>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Block vs Inline Elements, HTML Parsing & Error Recovery` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Block vs Inline Elements, HTML Parsing & Error Recovery in one sentence?",
          "answer": "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting."
        },
        {
          "question": "What common bug happens with Block vs Inline Elements, HTML Parsing & Error Recovery and how do you fix it?",
          "answer": "Violates phrasing content rules and causes unpredictable CSS inheritance."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting.",
        "Why: Silent parser recovery can wrap unintended regions in broken anchors or divs unless verified with a W3C conformance validator and DevTools.",
        "Watch out: Violates phrasing content rules and causes unpredictable CSS inheritance."
      ],
      "keySyntax": [
        "<div class=\"block-box\">Block container (starts new line)</div>",
        "<p>Inline <span class=\"tag\">span</span> flows inside text.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Block vs Inline Elements, HTML Parsing & Error Recovery.",
          "answer": "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting."
        },
        {
          "prompt": "Fix this mistake: `<span><p>Block inside inline</p></span>`",
          "answer": "<div><p>Block inside flow container</p></div>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Block vs Inline Elements, HTML Parsing & Error Recovery`?",
      "options": [
        "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit ins",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting. (Silent parser recovery can wrap unintended regions in broken anchors or divs unless verified with a W3C conformance validator and DevTools.)"
    }
  }
];
