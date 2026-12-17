import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m03-l01",
    "moduleId": "m03",
    "order": 1,
    "title": "Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "heading"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Headings give your document an outline that search engines and screen-reader users navigate jump-by-jump.",
    "definition": "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines.",
    "whyItExists": "Picking `<h4>` because of smaller font size instead of semantic rank breaks screen-reader navigation.",
    "syntax": {
      "code": "<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>",
      "language": "html",
      "highlights": [
        "Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<header>",
        "explanation": "Executes or declares `<header>` as part of `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)`."
      },
      {
        "line": "<h1>Computer Networks</h1>",
        "explanation": "Executes or declares `<h1>Computer Networks</h1>` as part of `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)`."
      },
      {
        "line": "<h2>Transport Layer</h2>",
        "explanation": "Executes or declares `<h2>Transport Layer</h2>` as part of `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)`."
      },
      {
        "line": "<h3>TCP Handshake</h3>",
        "explanation": "Executes or declares `<h3>TCP Handshake</h3>` as part of `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)`."
      },
      {
        "line": "</header>",
        "explanation": "Executes or declares `</header>` as part of `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)",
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
        "wrongCode": "<h1>Title</h1>\n<h4>Sub-heading skipping h2 and h3</h4>",
        "whyItFails": "Skipping heading ranks confuses assistive technology outline announcements.",
        "correctedCode": "<h1>Title</h1>\n<h2>Sub-heading styled smaller via CSS</h2>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`): Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines.",
            "Check the syntax key tokens: Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`).",
            "Begin with: <header>",
            "Full working snippet:\n<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h1",
            "description": "Rendered output includes a valid target element for Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)."
          },
          "solutionSnippet": "<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h2",
            "description": "Structure or style constraint verified for Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)."
          },
          "solutionSnippet": "<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Rendered output includes a valid target element for Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "h2",
          "description": "Structure or style constraint verified for Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)."
        }
      ],
      "sampleSolution": {
        "html": "<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) and state its primary syntax or role.",
          "modelAnswer": "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines."
        },
        {
          "marks": 5,
          "question": "Explain why Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Picking `<h4>` because of smaller font size instead of semantic rank breaks screen-reader navigation. Example: `<header>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) in one sentence?",
          "answer": "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines."
        },
        {
          "question": "What common bug happens with Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`) and how do you fix it?",
          "answer": "Skipping heading ranks confuses assistive technology outline announcements."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines.",
        "Why: Picking `<h4>` because of smaller font size instead of semantic rank breaks screen-reader navigation.",
        "Watch out: Skipping heading ranks confuses assistive technology outline announcements."
      ],
      "keySyntax": [
        "<header>",
        "<h1>Computer Networks</h1>",
        "<h2>Transport Layer</h2>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`).",
          "answer": "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines."
        },
        {
          "prompt": "Fix this mistake: `<h1>Title</h1>\n<h4>Sub-heading skipping h2 and h3</h4>`",
          "answer": "<h1>Title</h1>\n<h2>Sub-heading styled smaller via CSS</h2>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines. (Picking `<h4>` because of smaller font size instead of semantic rank breaks screen-reader navigation.)"
    }
  },
  {
    "id": "m03-l02",
    "moduleId": "m03",
    "order": 2,
    "title": "Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l01"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "paragraphs,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "HTML collapses runs of spaces and newlines into one space, so dedicated elements express paragraphs, poem breaks, and topic dividers.",
    "definition": "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings.",
    "whyItExists": "Using repeated `<br><br><br>` for spacing creates brittle layouts instead of CSS margin control.",
    "syntax": {
      "code": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>",
      "language": "html",
      "highlights": [
        "Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace"
      ]
    },
    "lineByLine": [
      {
        "line": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>",
        "explanation": "Executes or declares `<p>South Asian University<br>Maidan Garhi, New Delhi` as part of `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace`."
      },
      {
        "line": "<hr>",
        "explanation": "Executes or declares `<hr>` as part of `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace`."
      },
      {
        "line": "<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>",
        "explanation": "Executes or declares `<p>Long URL wrap: https://example.edu/<wbr>courses/<` as part of `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace`."
      }
    ],
    "whenAndWhere": [
      "Use Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace",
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
        "wrongCode": "<p>Section A</p><br><br><br><p>Section B</p>",
        "whyItFails": "Presentational `<br>` chains pollute screen-reader output and ignore responsive CSS rhythm.",
        "correctedCode": "<p class=\"spaced\">Section A</p><p>Section B</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace inside the starter workspace.",
          "hints": [
            "Recall the core role of Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace: `<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings.",
            "Check the syntax key tokens: Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace.",
            "Begin with: <p>South Asian University<br>Maidan Garhi, New Delhi</p>",
            "Full working snippet:\n<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace."
          },
          "solutionSnippet": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "hr",
            "description": "Structure or style constraint verified for Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace."
          },
          "solutionSnippet": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace."
        },
        {
          "kind": "dom-exists",
          "selector": "hr",
          "description": "Structure or style constraint verified for Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace."
        }
      ],
      "sampleSolution": {
        "html": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace and state its primary syntax or role.",
          "modelAnswer": "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings."
        },
        {
          "marks": 5,
          "question": "Explain why Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using repeated `<br><br><br>` for spacing creates brittle layouts instead of CSS margin control. Example: `<p>South Asian University<br>Maidan Garhi, New Delhi</p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace in one sentence?",
          "answer": "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings."
        },
        {
          "question": "What common bug happens with Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace and how do you fix it?",
          "answer": "Presentational `<br>` chains pollute screen-reader output and ignore responsive CSS rhythm."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings.",
        "Why: Using repeated `<br><br><br>` for spacing creates brittle layouts instead of CSS margin control.",
        "Watch out: Presentational `<br>` chains pollute screen-reader output and ignore responsive CSS rhythm."
      ],
      "keySyntax": [
        "<p>South Asian University<br>Maidan Garhi, New Delhi</p>",
        "<hr>",
        "<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace.",
          "answer": "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings."
        },
        {
          "prompt": "Fix this mistake: `<p>Section A</p><br><br><br><p>Section B</p>`",
          "answer": "<p class=\"spaced\">Section A</p><p>Section B</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings. (Using repeated `<br><br><br>` for spacing creates brittle layouts instead of CSS margin control.)"
    }
  },
  {
    "id": "m03-l03",
    "moduleId": "m03",
    "order": 3,
    "title": "`<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l02"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "`<strong>`"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Visual bold and italics look identical by default, but HTML splits tags by whether they carry emphasis or simple typographic distinction.",
    "definition": "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches.",
    "whyItExists": "Screen readers can modulate intonation on `<em>` and `<strong>`.",
    "syntax": {
      "code": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
      "language": "html",
      "highlights": [
        "`<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting"
      ]
    },
    "lineByLine": [
      {
        "line": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
        "explanation": "Executes or declares `<p>You <em>must</em> back up data before <strong>del` as part of ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting`."
      }
    ],
    "whenAndWhere": [
      "Use `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting",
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
        "wrongCode": "<p><b>WARNING:</b> High voltage inside!</p>",
        "whyItFails": "Misses semantic urgency conveyed by `<strong>`.",
        "correctedCode": "<p><strong>WARNING:</strong> High voltage inside!</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting inside the starter workspace.",
          "hints": [
            "Recall the core role of `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting: `<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches.",
            "Check the syntax key tokens: `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting.",
            "Begin with: <p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
            "Full working snippet:\n<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "strong",
            "description": "Rendered output includes a valid target element for `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting."
          },
          "solutionSnippet": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "mark",
            "description": "Structure or style constraint verified for `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting."
          },
          "solutionSnippet": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "strong",
          "description": "Rendered output includes a valid target element for `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting."
        },
        {
          "kind": "dom-exists",
          "selector": "mark",
          "description": "Structure or style constraint verified for `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting."
        }
      ],
      "sampleSolution": {
        "html": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting and state its primary syntax or role.",
          "modelAnswer": "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches."
        },
        {
          "marks": 5,
          "question": "Explain why `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Screen readers can modulate intonation on `<em>` and `<strong>`. Example: `<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting in one sentence?",
          "answer": "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches."
        },
        {
          "question": "What common bug happens with `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting and how do you fix it?",
          "answer": "Misses semantic urgency conveyed by `<strong>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches.",
        "Why: Screen readers can modulate intonation on `<em>` and `<strong>`.",
        "Watch out: Misses semantic urgency conveyed by `<strong>`."
      ],
      "keySyntax": [
        "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting.",
          "answer": "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches."
        },
        {
          "prompt": "Fix this mistake: `<p><b>WARNING:</b> High voltage inside!</p>`",
          "answer": "<p><strong>WARNING:</strong> High voltage inside!</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlig"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches. (Screen readers can modulate intonation on `<em>` and `<strong>`.)"
    }
  },
  {
    "id": "m03-l04",
    "moduleId": "m03",
    "order": 4,
    "title": "Superscript, Subscript, Inserted & Deleted Text",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l03"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "superscript,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Scientific formulas, footnotes, changelogs, and price comparisons require dedicated semantic text markers.",
    "definition": "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text.",
    "whyItExists": "Clear document history and formulas remain meaningful even without visual styling.",
    "syntax": {
      "code": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>",
      "language": "html",
      "highlights": [
        "Superscript, Subscript, Inserted & Deleted Text"
      ]
    },
    "lineByLine": [
      {
        "line": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>",
        "explanation": "Executes or declares `<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p` as part of `Superscript, Subscript, Inserted & Deleted Text`."
      },
      {
        "line": "<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>",
        "explanation": "Executes or declares `<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p` as part of `Superscript, Subscript, Inserted & Deleted Text`."
      }
    ],
    "whenAndWhere": [
      "Use Superscript, Subscript, Inserted & Deleted Text when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Superscript, Subscript, Inserted & Deleted Text for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Superscript, Subscript, Inserted & Deleted Text` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Superscript, Subscript, Inserted & Deleted Text` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Superscript, Subscript, Inserted & Deleted Text",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Superscript, Subscript, Inserted & Deleted Text",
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
        "wrongCode": "<p>H<span class=\"sub\">2</span>O</p>",
        "whyItFails": "Stripping CSS turns H2O into flat text instead of semantic subscript.",
        "correctedCode": "<p>H<sub>2</sub>O</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Superscript, Subscript, Inserted & Deleted Text -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Superscript, Subscript, Inserted & Deleted Text inside the starter workspace.",
          "hints": [
            "Recall the core role of Superscript, Subscript, Inserted & Deleted Text: `<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text.",
            "Check the syntax key tokens: Superscript, Subscript, Inserted & Deleted Text.",
            "Begin with: <p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>",
            "Full working snippet:\n<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "sub",
            "description": "Rendered output includes a valid target element for Superscript, Subscript, Inserted & Deleted Text."
          },
          "solutionSnippet": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Superscript, Subscript, Inserted & Deleted Text and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "ins",
            "description": "Structure or style constraint verified for Superscript, Subscript, Inserted & Deleted Text."
          },
          "solutionSnippet": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Superscript, Subscript, Inserted & Deleted Text` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Superscript, Subscript, Inserted & Deleted Text` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "sub",
          "description": "Rendered output includes a valid target element for Superscript, Subscript, Inserted & Deleted Text."
        },
        {
          "kind": "dom-exists",
          "selector": "ins",
          "description": "Structure or style constraint verified for Superscript, Subscript, Inserted & Deleted Text."
        }
      ],
      "sampleSolution": {
        "html": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Superscript, Subscript, Inserted & Deleted Text and state its primary syntax or role.",
          "modelAnswer": "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text."
        },
        {
          "marks": 5,
          "question": "Explain why Superscript, Subscript, Inserted & Deleted Text exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Clear document history and formulas remain meaningful even without visual styling. Example: `<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Superscript, Subscript, Inserted & Deleted Text` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Superscript, Subscript, Inserted & Deleted Text in one sentence?",
          "answer": "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text."
        },
        {
          "question": "What common bug happens with Superscript, Subscript, Inserted & Deleted Text and how do you fix it?",
          "answer": "Stripping CSS turns H2O into flat text instead of semantic subscript."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text.",
        "Why: Clear document history and formulas remain meaningful even without visual styling.",
        "Watch out: Stripping CSS turns H2O into flat text instead of semantic subscript."
      ],
      "keySyntax": [
        "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>",
        "<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Superscript, Subscript, Inserted & Deleted Text.",
          "answer": "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text."
        },
        {
          "prompt": "Fix this mistake: `<p>H<span class=\"sub\">2</span>O</p>`",
          "answer": "<p>H<sub>2</sub>O</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Superscript, Subscript, Inserted & Deleted Text`?",
      "options": [
        "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text. (Clear document history and formulas remain meaningful even without visual styling.)"
    }
  },
  {
    "id": "m03-l05",
    "moduleId": "m03",
    "order": 5,
    "title": "Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l04"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "quotations"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Technical and academic pages frequently cite works, expand abbreviations, and attach ISO machine-readable timestamps.",
    "definition": "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates.",
    "whyItExists": "Assistive tools and search parsers extract clean dates and citations reliably.",
    "syntax": {
      "code": "<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>",
      "language": "html",
      "highlights": [
        "Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<blockquote cite=\"https://html.spec.whatwg.org\">",
        "explanation": "Executes or declares `<blockquote cite=\"https://html.spec.whatwg.org\">` as part of `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>``."
      },
      {
        "line": "<p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>",
        "explanation": "Executes or declares `<p><abbr title=\"HyperText Markup Language\">HTML</abb` as part of `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>``."
      },
      {
        "line": "</blockquote>",
        "explanation": "Executes or declares `</blockquote>` as part of `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>``."
      },
      {
        "line": "<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>",
        "explanation": "Executes or declares `<p>Published <time datetime=\"2026-11-01\">1 Nov 2026<` as part of `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>``."
      }
    ],
    "whenAndWhere": [
      "Use Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`",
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
        "wrongCode": "<p><i>The Web Book</i> says: \"Keep HTML semantic.\"</p>",
        "whyItFails": "Uses visual italics instead of `<cite>` and `<q>`.",
        "correctedCode": "<p><cite>The Web Book</cite> says: <q>Keep HTML semantic.</q></p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` inside the starter workspace.",
          "hints": [
            "Recall the core role of Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`: `<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates.",
            "Check the syntax key tokens: Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`.",
            "Begin with: <blockquote cite=\"https://html.spec.whatwg.org\">",
            "Full working snippet:\n<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "blockquote",
            "description": "Rendered output includes a valid target element for Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`."
          },
          "solutionSnippet": "<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "time[datetime]",
            "description": "Structure or style constraint verified for Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`."
          },
          "solutionSnippet": "<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "blockquote",
          "description": "Rendered output includes a valid target element for Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`."
        },
        {
          "kind": "dom-exists",
          "selector": "time[datetime]",
          "description": "Structure or style constraint verified for Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`."
        }
      ],
      "sampleSolution": {
        "html": "<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` and state its primary syntax or role.",
          "modelAnswer": "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates."
        },
        {
          "marks": 5,
          "question": "Explain why Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Assistive tools and search parsers extract clean dates and citations reliably. Example: `<blockquote cite=\"https://html.spec.whatwg.org\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` in one sentence?",
          "answer": "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates."
        },
        {
          "question": "What common bug happens with Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>` and how do you fix it?",
          "answer": "Uses visual italics instead of `<cite>` and `<q>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates.",
        "Why: Assistive tools and search parsers extract clean dates and citations reliably.",
        "Watch out: Uses visual italics instead of `<cite>` and `<q>`."
      ],
      "keySyntax": [
        "<blockquote cite=\"https://html.spec.whatwg.org\">",
        "<p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>",
        "</blockquote>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`.",
          "answer": "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates."
        },
        {
          "prompt": "Fix this mistake: `<p><i>The Web Book</i> says: \"Keep HTML semantic.\"</p>`",
          "answer": "<p><cite>The Web Book</cite> says: <q>Keep HTML semantic.</q></p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<ab",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates. (Assistive tools and search parsers extract clean dates and citations reliably.)"
    }
  },
  {
    "id": "m03-l06",
    "moduleId": "m03",
    "order": 6,
    "title": "Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l05"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "code"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Technical documentation distinguishes program code, keyboard shortcuts, terminal output, variables, and preserved indentation.",
    "definition": "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks.",
    "whyItExists": "Preserves exact indentation and communicates role clearly to readers.",
    "syntax": {
      "code": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>",
      "language": "html",
      "highlights": [
        "Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>",
        "explanation": "Executes or declares `<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kb` as part of `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)`."
      },
      {
        "line": "<pre><code>let status = <samp>200</samp>;</code></pre>",
        "explanation": "Executes or declares `<pre><code>let status = <samp>200</samp>;</code></pr` as part of `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)",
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
        "wrongCode": "<div style=\"font-family:monospace\">  if (x) {\n    return;\n  }</div>",
        "whyItFails": "HTML collapses whitespace inside `<div>`, ruining indentation.",
        "correctedCode": "<pre><code>if (x) {\n  return;\n}</code></pre>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`): `<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks.",
            "Check the syntax key tokens: Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`).",
            "Begin with: <p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>",
            "Full working snippet:\n<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre code",
            "description": "Rendered output includes a valid target element for Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)."
          },
          "solutionSnippet": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "kbd",
            "description": "Structure or style constraint verified for Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)."
          },
          "solutionSnippet": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre code",
          "description": "Rendered output includes a valid target element for Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "kbd",
          "description": "Structure or style constraint verified for Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) and state its primary syntax or role.",
          "modelAnswer": "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks."
        },
        {
          "marks": 5,
          "question": "Explain why Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Preserves exact indentation and communicates role clearly to readers. Example: `<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) in one sentence?",
          "answer": "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks."
        },
        {
          "question": "What common bug happens with Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`) and how do you fix it?",
          "answer": "HTML collapses whitespace inside `<div>`, ruining indentation."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks.",
        "Why: Preserves exact indentation and communicates role clearly to readers.",
        "Watch out: HTML collapses whitespace inside `<div>`, ruining indentation."
      ],
      "keySyntax": [
        "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>",
        "<pre><code>let status = <samp>200</samp>;</code></pre>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`).",
          "answer": "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks."
        },
        {
          "prompt": "Fix this mistake: `<div style=\"font-family:monospace\">  if (x) {\n    return;\n  }</div>`",
          "answer": "<pre><code>if (x) {\n  return;\n}</code></pre>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks v",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks. (Preserves exact indentation and communicates role clearly to readers.)"
    }
  },
  {
    "id": "m03-l07",
    "moduleId": "m03",
    "order": 7,
    "title": "Anchor Elements (`<a>`): Internal, External, Fragment & Special Links",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l06"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "anchor"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Hyperlinks are the 'H' in HTML—connecting pages, sections (`#id`), email clients (`mailto:`), telephones (`tel:`), and file downloads.",
    "definition": "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing.",
    "whyItExists": "An `<a>` without `href` isn't focusable, and clicking an `<a href=\"#\">` action triggers a page jump—use `<button>` for actions.",
    "syntax": {
      "code": "<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>",
      "language": "html",
      "highlights": [
        "Anchor Elements (`<a>`): Internal, External, Fragment & Special Links"
      ]
    },
    "lineByLine": [
      {
        "line": "<nav>",
        "explanation": "Executes or declares `<nav>` as part of `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`."
      },
      {
        "line": "<a href=\"#details\">Jump to Details</a>",
        "explanation": "Executes or declares `<a href=\"#details\">Jump to Details</a>` as part of `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`."
      },
      {
        "line": "<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>",
        "explanation": "Executes or declares `<a href=\"https://developer.mozilla.org\" target=\"_bla` as part of `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`."
      },
      {
        "line": "<a href=\"mailto:lab@example.edu\">Email Lab</a>",
        "explanation": "Executes or declares `<a href=\"mailto:lab@example.edu\">Email Lab</a>` as part of `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`."
      },
      {
        "line": "<a href=\"tel:+911124122500\">Call Dept</a>",
        "explanation": "Executes or declares `<a href=\"tel:+911124122500\">Call Dept</a>` as part of `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`."
      },
      {
        "line": "</nav>",
        "explanation": "Executes or declares `</nav>` as part of `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`."
      }
    ],
    "whenAndWhere": [
      "Use Anchor Elements (`<a>`): Internal, External, Fragment & Special Links when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Anchor Elements (`<a>`): Internal, External, Fragment & Special Links for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Anchor Elements (`<a>`): Internal, External, Fragment & Special Links",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Anchor Elements (`<a>`): Internal, External, Fragment & Special Links",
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
        "wrongCode": "<a href=\"https://untrusted.example\" target=\"_blank\">External</a>",
        "whyItFails": "Exposes `window.opener` on older browsers (reverse tabnabbing attack) and lacks user indication.",
        "correctedCode": "<a href=\"https://untrusted.example\" target=\"_blank\" rel=\"noopener noreferrer\">External (opens new tab)</a>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Anchor Elements (`<a>`): Internal, External, Fragment & Special Links -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Anchor Elements (`<a>`): Internal, External, Fragment & Special Links inside the starter workspace.",
          "hints": [
            "Recall the core role of Anchor Elements (`<a>`): Internal, External, Fragment & Special Links: The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing.",
            "Check the syntax key tokens: Anchor Elements (`<a>`): Internal, External, Fragment & Special Links.",
            "Begin with: <nav>",
            "Full working snippet:\n<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a[rel*='noopener']",
            "description": "Rendered output includes a valid target element for Anchor Elements (`<a>`): Internal, External, Fragment & Special Links."
          },
          "solutionSnippet": "<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Anchor Elements (`<a>`): Internal, External, Fragment & Special Links and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a[href^='#']",
            "description": "Structure or style constraint verified for Anchor Elements (`<a>`): Internal, External, Fragment & Special Links."
          },
          "solutionSnippet": "<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "a[rel*='noopener']",
          "description": "Rendered output includes a valid target element for Anchor Elements (`<a>`): Internal, External, Fragment & Special Links."
        },
        {
          "kind": "dom-exists",
          "selector": "a[href^='#']",
          "description": "Structure or style constraint verified for Anchor Elements (`<a>`): Internal, External, Fragment & Special Links."
        }
      ],
      "sampleSolution": {
        "html": "<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Anchor Elements (`<a>`): Internal, External, Fragment & Special Links and state its primary syntax or role.",
          "modelAnswer": "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing."
        },
        {
          "marks": 5,
          "question": "Explain why Anchor Elements (`<a>`): Internal, External, Fragment & Special Links exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "An `<a>` without `href` isn't focusable, and clicking an `<a href=\"#\">` action triggers a page jump—use `<button>` for actions. Example: `<nav>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Anchor Elements (`<a>`): Internal, External, Fragment & Special Links in one sentence?",
          "answer": "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing."
        },
        {
          "question": "What common bug happens with Anchor Elements (`<a>`): Internal, External, Fragment & Special Links and how do you fix it?",
          "answer": "Exposes `window.opener` on older browsers (reverse tabnabbing attack) and lacks user indication."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing.",
        "Why: An `<a>` without `href` isn't focusable, and clicking an `<a href=\"#\">` action triggers a page jump—use `<button>` for actions.",
        "Watch out: Exposes `window.opener` on older browsers (reverse tabnabbing attack) and lacks user indication."
      ],
      "keySyntax": [
        "<nav>",
        "<a href=\"#details\">Jump to Details</a>",
        "<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Anchor Elements (`<a>`): Internal, External, Fragment & Special Links.",
          "answer": "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing."
        },
        {
          "prompt": "Fix this mistake: `<a href=\"https://untrusted.example\" target=\"_blank\">External</a>`",
          "answer": "<a href=\"https://untrusted.example\" target=\"_blank\" rel=\"noopener noreferrer\">External (opens new tab)</a>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Anchor Elements (`<a>`): Internal, External, Fragment & Special Links`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must inc"
      ],
      "correctIndex": 3,
      "explanation": "Correct: The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing. (An `<a>` without `href` isn't focusable, and clicking an `<a href=\"#\">` action triggers a page jump—use `<button>` for actions.)"
    }
  },
  {
    "id": "m03-l08",
    "moduleId": "m03",
    "order": 8,
    "title": "Download Links & Safe URL Validation",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l07"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "download"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "The `download` attribute requests saving a linked asset rather than navigating to it, while link targets built from user input require strict scheme checks.",
    "definition": "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads.",
    "whyItExists": "Accepting raw user URLs in `<a href>` creates instant reflected or stored XSS on click.",
    "syntax": {
      "code": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
      "language": "html",
      "highlights": [
        "Download Links & Safe URL Validation"
      ]
    },
    "lineByLine": [
      {
        "line": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
        "explanation": "Executes or declares `<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Sylla` as part of `Download Links & Safe URL Validation`."
      }
    ],
    "whenAndWhere": [
      "Use Download Links & Safe URL Validation when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Download Links & Safe URL Validation for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Download Links & Safe URL Validation` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Download Links & Safe URL Validation` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Download Links & Safe URL Validation",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Download Links & Safe URL Validation",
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
        "wrongCode": "<a href=\"javascript:alert(1)\">Profile Link</a>",
        "whyItFails": "Executes arbitrary JavaScript in the site origin when clicked.",
        "correctedCode": "<!-- Server/client validates scheme is http: or https: -->\n<a href=\"https://example.edu/profile\" rel=\"noopener noreferrer\">Profile Link</a>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Download Links & Safe URL Validation -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Download Links & Safe URL Validation inside the starter workspace.",
          "hints": [
            "Recall the core role of Download Links & Safe URL Validation: `download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads.",
            "Check the syntax key tokens: Download Links & Safe URL Validation.",
            "Begin with: <a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
            "Full working snippet:\n<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a[download]",
            "description": "Rendered output includes a valid target element for Download Links & Safe URL Validation."
          },
          "solutionSnippet": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Download Links & Safe URL Validation and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "a[download]",
            "description": "Structure or style constraint verified for Download Links & Safe URL Validation."
          },
          "solutionSnippet": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Download Links & Safe URL Validation` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Download Links & Safe URL Validation` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "a[download]",
          "description": "Rendered output includes a valid target element for Download Links & Safe URL Validation."
        },
        {
          "kind": "dom-exists",
          "selector": "a[download]",
          "description": "Structure or style constraint verified for Download Links & Safe URL Validation."
        }
      ],
      "sampleSolution": {
        "html": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Download Links & Safe URL Validation and state its primary syntax or role.",
          "modelAnswer": "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads."
        },
        {
          "marks": 5,
          "question": "Explain why Download Links & Safe URL Validation exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Accepting raw user URLs in `<a href>` creates instant reflected or stored XSS on click. Example: `<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Download Links & Safe URL Validation` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Download Links & Safe URL Validation in one sentence?",
          "answer": "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads."
        },
        {
          "question": "What common bug happens with Download Links & Safe URL Validation and how do you fix it?",
          "answer": "Executes arbitrary JavaScript in the site origin when clicked."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads.",
        "Why: Accepting raw user URLs in `<a href>` creates instant reflected or stored XSS on click.",
        "Watch out: Executes arbitrary JavaScript in the site origin when clicked."
      ],
      "keySyntax": [
        "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Download Links & Safe URL Validation.",
          "answer": "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads."
        },
        {
          "prompt": "Fix this mistake: `<a href=\"javascript:alert(1)\">Profile Link</a>`",
          "answer": "<!-- Server/client validates scheme is http: or https: -->\n<a href=\"https://example.edu/profile\" rel=\"noopener noreferrer\">Profile Link</a>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Download Links & Safe URL Validation`?",
      "options": [
        "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads. (Accepting raw user URLs in `<a href>` creates instant reflected or stored XSS on click.)"
    }
  },
  {
    "id": "m03-l09",
    "moduleId": "m03",
    "order": 9,
    "title": "Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l08"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "images,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Images enrich visual understanding only when paired with accurate text alternatives for screen readers, slow networks, and crawlers.",
    "definition": "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption.",
    "whyItExists": "Omitting `width`/`height` causes jarring page layout jumps (CLS); missing `alt` leaves blind students guessing.",
    "syntax": {
      "code": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>",
      "language": "html",
      "highlights": [
        "Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<figure>",
        "explanation": "Executes or declares `<figure>` as part of `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>``."
      },
      {
        "line": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">",
        "explanation": "Executes or declares `<img src=\"data:image/svg+xml,%3Csvg xmlns='http://ww` as part of `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>``."
      },
      {
        "line": "<figcaption>Figure 1: Client-server request flow.</figcaption>",
        "explanation": "Executes or declares `<figcaption>Figure 1: Client-server request flow.</f` as part of `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>``."
      },
      {
        "line": "</figure>",
        "explanation": "Executes or declares `</figure>` as part of `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>``."
      }
    ],
    "whenAndWhere": [
      "Use Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`",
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
        "wrongCode": "<img src=\"chart.png\">",
        "whyItFails": "Fails WCAG 1.1.1 (no `alt`) and triggers layout shift while loading.",
        "correctedCode": "<img src=\"chart.png\" alt=\"Monthly pass rate rising from 68% to 94%\" width=\"600\" height=\"320\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` inside the starter workspace.",
          "hints": [
            "Recall the core role of Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`: `<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption.",
            "Check the syntax key tokens: Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`.",
            "Begin with: <figure>",
            "Full working snippet:\n<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "figure img[alt]",
            "description": "Rendered output includes a valid target element for Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`."
          },
          "solutionSnippet": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "figcaption",
            "description": "Structure or style constraint verified for Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`."
          },
          "solutionSnippet": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "figure img[alt]",
          "description": "Rendered output includes a valid target element for Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`."
        },
        {
          "kind": "dom-exists",
          "selector": "figcaption",
          "description": "Structure or style constraint verified for Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`."
        }
      ],
      "sampleSolution": {
        "html": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` and state its primary syntax or role.",
          "modelAnswer": "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption."
        },
        {
          "marks": 5,
          "question": "Explain why Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitting `width`/`height` causes jarring page layout jumps (CLS); missing `alt` leaves blind students guessing. Example: `<figure>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` in one sentence?",
          "answer": "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption."
        },
        {
          "question": "What common bug happens with Images, Meaningful `alt` Text & `<figure>` / `<figcaption>` and how do you fix it?",
          "answer": "Fails WCAG 1.1.1 (no `alt`) and triggers layout shift while loading."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption.",
        "Why: Omitting `width`/`height` causes jarring page layout jumps (CLS); missing `alt` leaves blind students guessing.",
        "Watch out: Fails WCAG 1.1.1 (no `alt`) and triggers layout shift while loading."
      ],
      "keySyntax": [
        "<figure>",
        "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">",
        "<figcaption>Figure 1: Client-server request flow.</figcaption>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`.",
          "answer": "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption."
        },
        {
          "prompt": "Fix this mistake: `<img src=\"chart.png\">`",
          "answer": "<img src=\"chart.png\" alt=\"Monthly pass rate rising from 68% to 94%\" width=\"600\" height=\"320\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Images, Meaningful `alt` Text & `<figure>` / `<figcaption>``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption. (Omitting `width`/`height` causes jarring page layout jumps (CLS); missing `alt` leaves blind students guessing.)"
    }
  },
  {
    "id": "m03-l10",
    "moduleId": "m03",
    "order": 10,
    "title": "Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l09"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "responsive"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Serving a 4 MB desktop banner to a 360px phone wastes bandwidth and slows LCP.",
    "definition": "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`).",
    "whyItExists": "The browser natively optimizes download size before decoding begins.",
    "syntax": {
      "code": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>",
      "language": "html",
      "highlights": [
        "Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<picture>",
        "explanation": "Executes or declares `<picture>` as part of `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)`."
      },
      {
        "line": "<source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">",
        "explanation": "Executes or declares `<source media=\"(min-width: 800px)\" srcset=\"hero-wide` as part of `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)`."
      },
      {
        "line": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">",
        "explanation": "Executes or declares `<img src=\"data:image/svg+xml,%3Csvg xmlns='http://ww` as part of `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)`."
      },
      {
        "line": "</picture>",
        "explanation": "Executes or declares `</picture>` as part of `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)",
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
        "wrongCode": "<img src=\"4k-raw-photo.jpg\" style=\"width:300px\">",
        "whyItFails": "Downloads multi-megabyte pixels only to shrink them to 300px on mobile.",
        "correctedCode": "<img src=\"card-400.jpg\" srcset=\"card-400.jpg 400w, card-800.jpg 800w\" sizes=\"(max-width:600px) 100vw, 400px\" alt=\"Campus card\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`): `srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`).",
            "Check the syntax key tokens: Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`).",
            "Begin with: <picture>",
            "Full working snippet:\n<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "picture",
            "description": "Rendered output includes a valid target element for Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)."
          },
          "solutionSnippet": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "picture source",
            "description": "Structure or style constraint verified for Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)."
          },
          "solutionSnippet": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "picture",
          "description": "Rendered output includes a valid target element for Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "picture source",
          "description": "Structure or style constraint verified for Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)."
        }
      ],
      "sampleSolution": {
        "html": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) and state its primary syntax or role.",
          "modelAnswer": "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`)."
        },
        {
          "marks": 5,
          "question": "Explain why Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "The browser natively optimizes download size before decoding begins. Example: `<picture>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) in one sentence?",
          "answer": "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`)."
        },
        {
          "question": "What common bug happens with Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`) and how do you fix it?",
          "answer": "Downloads multi-megabyte pixels only to shrink them to 300px on mobile."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`).",
        "Why: The browser natively optimizes download size before decoding begins.",
        "Watch out: Downloads multi-megabyte pixels only to shrink them to 300px on mobile."
      ],
      "keySyntax": [
        "<picture>",
        "<source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">",
        "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`).",
          "answer": "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`)."
        },
        {
          "prompt": "Fix this mistake: `<img src=\"4k-raw-photo.jpg\" style=\"width:300px\">`",
          "answer": "<img src=\"card-400.jpg\" srcset=\"card-400.jpg 400w, card-800.jpg 800w\" sizes=\"(max-width:600px) 100vw, 400px\" alt=\"Campus card\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`). (The browser natively optimizes download size before decoding begins.)"
    }
  },
  {
    "id": "m03-l11",
    "moduleId": "m03",
    "order": 11,
    "title": "Audio, Video & Accessible Captions (`<track>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l10"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "audio,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Native HTML5 `<audio>` and `<video>` play media without third-party plugins while supporting subtitles and audio descriptions.",
    "definition": "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions.",
    "whyItExists": "Unmuted `autoplay` annoys users and is blocked by browsers; captions are essential WCAG compliance.",
    "syntax": {
      "code": "<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>",
      "language": "html",
      "highlights": [
        "Audio, Video & Accessible Captions (`<track>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<figure>",
        "explanation": "Executes or declares `<figure>` as part of `Audio, Video & Accessible Captions (`<track>`)`."
      },
      {
        "line": "<audio controls preload=\"metadata\">",
        "explanation": "Executes or declares `<audio controls preload=\"metadata\">` as part of `Audio, Video & Accessible Captions (`<track>`)`."
      },
      {
        "line": "<source src=\"lecture.ogg\" type=\"audio/ogg\">",
        "explanation": "Executes or declares `<source src=\"lecture.ogg\" type=\"audio/ogg\">` as part of `Audio, Video & Accessible Captions (`<track>`)`."
      },
      {
        "line": "<source src=\"lecture.mp3\" type=\"audio/mpeg\">",
        "explanation": "Executes or declares `<source src=\"lecture.mp3\" type=\"audio/mpeg\">` as part of `Audio, Video & Accessible Captions (`<track>`)`."
      },
      {
        "line": "Audio lecture unavailable.",
        "explanation": "Executes or declares `Audio lecture unavailable.` as part of `Audio, Video & Accessible Captions (`<track>`)`."
      },
      {
        "line": "</audio>",
        "explanation": "Executes or declares `</audio>` as part of `Audio, Video & Accessible Captions (`<track>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Audio, Video & Accessible Captions (`<track>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Audio, Video & Accessible Captions (`<track>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Audio, Video & Accessible Captions (`<track>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Audio, Video & Accessible Captions (`<track>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Audio, Video & Accessible Captions (`<track>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Audio, Video & Accessible Captions (`<track>`)",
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
        "wrongCode": "<video src=\"intro.mp4\" autoplay></video>",
        "whyItFails": "Browsers block unmuted autoplay and users lack play/pause controls or captions.",
        "correctedCode": "<video controls width=\"480\" preload=\"metadata\"><source src=\"intro.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"intro.vtt\" srclang=\"en\" label=\"English\"></video>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Audio, Video & Accessible Captions (`<track>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Audio, Video & Accessible Captions (`<track>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Audio, Video & Accessible Captions (`<track>`): `<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions.",
            "Check the syntax key tokens: Audio, Video & Accessible Captions (`<track>`).",
            "Begin with: <figure>",
            "Full working snippet:\n<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "audio[controls]",
            "description": "Rendered output includes a valid target element for Audio, Video & Accessible Captions (`<track>`)."
          },
          "solutionSnippet": "<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Audio, Video & Accessible Captions (`<track>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "audio[controls]",
            "description": "Structure or style constraint verified for Audio, Video & Accessible Captions (`<track>`)."
          },
          "solutionSnippet": "<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Audio, Video & Accessible Captions (`<track>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Audio, Video & Accessible Captions (`<track>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "audio[controls]",
          "description": "Rendered output includes a valid target element for Audio, Video & Accessible Captions (`<track>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "audio[controls]",
          "description": "Structure or style constraint verified for Audio, Video & Accessible Captions (`<track>`)."
        }
      ],
      "sampleSolution": {
        "html": "<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Audio, Video & Accessible Captions (`<track>`) and state its primary syntax or role.",
          "modelAnswer": "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions."
        },
        {
          "marks": 5,
          "question": "Explain why Audio, Video & Accessible Captions (`<track>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Unmuted `autoplay` annoys users and is blocked by browsers; captions are essential WCAG compliance. Example: `<figure>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Audio, Video & Accessible Captions (`<track>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Audio, Video & Accessible Captions (`<track>`) in one sentence?",
          "answer": "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions."
        },
        {
          "question": "What common bug happens with Audio, Video & Accessible Captions (`<track>`) and how do you fix it?",
          "answer": "Browsers block unmuted autoplay and users lack play/pause controls or captions."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions.",
        "Why: Unmuted `autoplay` annoys users and is blocked by browsers; captions are essential WCAG compliance.",
        "Watch out: Browsers block unmuted autoplay and users lack play/pause controls or captions."
      ],
      "keySyntax": [
        "<figure>",
        "<audio controls preload=\"metadata\">",
        "<source src=\"lecture.ogg\" type=\"audio/ogg\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Audio, Video & Accessible Captions (`<track>`).",
          "answer": "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions."
        },
        {
          "prompt": "Fix this mistake: `<video src=\"intro.mp4\" autoplay></video>`",
          "answer": "<video controls width=\"480\" preload=\"metadata\"><source src=\"intro.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"intro.vtt\" srclang=\"en\" label=\"English\"></video>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Audio, Video & Accessible Captions (`<track>`)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclan"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions. (Unmuted `autoplay` annoys users and is blocked by browsers; captions are essential WCAG compliance.)"
    }
  },
  {
    "id": "m03-l12",
    "moduleId": "m03",
    "order": 12,
    "title": "Image Maps (`<map>`, `<area>`) & Keyboard Alternatives",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l11"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "image"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Image maps define clickable rectangular, circular, or polygonal hotspot zones on a single graphic.",
    "definition": "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback.",
    "whyItExists": "Coordinate hotspots need accurate `alt` text on every `<area>` so screen-reader and Tab users can activate them.",
    "syntax": {
      "code": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>",
      "language": "html",
      "highlights": [
        "Image Maps (`<map>`, `<area>`) & Keyboard Alternatives"
      ]
    },
    "lineByLine": [
      {
        "line": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">",
        "explanation": "Executes or declares `<img src=\"data:image/svg+xml,%3Csvg xmlns='http://ww` as part of `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives`."
      },
      {
        "line": "<map name=\"zones\">",
        "explanation": "Executes or declares `<map name=\"zones\">` as part of `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives`."
      },
      {
        "line": "<area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">",
        "explanation": "Executes or declares `<area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" ` as part of `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives`."
      },
      {
        "line": "<area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">",
        "explanation": "Executes or declares `<area shape=\"rect\" coords=\"120,0,240,80\" href=\"#righ` as part of `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives`."
      },
      {
        "line": "</map>",
        "explanation": "Executes or declares `</map>` as part of `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives`."
      }
    ],
    "whenAndWhere": [
      "Use Image Maps (`<map>`, `<area>`) & Keyboard Alternatives when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Image Maps (`<map>`, `<area>`) & Keyboard Alternatives for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Image Maps (`<map>`, `<area>`) & Keyboard Alternatives",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Image Maps (`<map>`, `<area>`) & Keyboard Alternatives",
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
        "wrongCode": "<area shape=\"rect\" coords=\"0,0,100,100\" href=\"/lab\">",
        "whyItFails": "Missing `alt` on `<area>` creates an unlabeled link in screen readers.",
        "correctedCode": "<area shape=\"rect\" coords=\"0,0,100,100\" href=\"/lab\" alt=\"Open HTML Lab\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Image Maps (`<map>`, `<area>`) & Keyboard Alternatives -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Image Maps (`<map>`, `<area>`) & Keyboard Alternatives inside the starter workspace.",
          "hints": [
            "Recall the core role of Image Maps (`<map>`, `<area>`) & Keyboard Alternatives: `<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback.",
            "Check the syntax key tokens: Image Maps (`<map>`, `<area>`) & Keyboard Alternatives.",
            "Begin with: <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">",
            "Full working snippet:\n<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "map area",
            "description": "Rendered output includes a valid target element for Image Maps (`<map>`, `<area>`) & Keyboard Alternatives."
          },
          "solutionSnippet": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Image Maps (`<map>`, `<area>`) & Keyboard Alternatives and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "map area",
            "description": "Structure or style constraint verified for Image Maps (`<map>`, `<area>`) & Keyboard Alternatives."
          },
          "solutionSnippet": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "map area",
          "description": "Rendered output includes a valid target element for Image Maps (`<map>`, `<area>`) & Keyboard Alternatives."
        },
        {
          "kind": "dom-exists",
          "selector": "map area",
          "description": "Structure or style constraint verified for Image Maps (`<map>`, `<area>`) & Keyboard Alternatives."
        }
      ],
      "sampleSolution": {
        "html": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Image Maps (`<map>`, `<area>`) & Keyboard Alternatives and state its primary syntax or role.",
          "modelAnswer": "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback."
        },
        {
          "marks": 5,
          "question": "Explain why Image Maps (`<map>`, `<area>`) & Keyboard Alternatives exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Coordinate hotspots need accurate `alt` text on every `<area>` so screen-reader and Tab users can activate them. Example: `<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Image Maps (`<map>`, `<area>`) & Keyboard Alternatives in one sentence?",
          "answer": "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback."
        },
        {
          "question": "What common bug happens with Image Maps (`<map>`, `<area>`) & Keyboard Alternatives and how do you fix it?",
          "answer": "Missing `alt` on `<area>` creates an unlabeled link in screen readers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback.",
        "Why: Coordinate hotspots need accurate `alt` text on every `<area>` so screen-reader and Tab users can activate them.",
        "Watch out: Missing `alt` on `<area>` creates an unlabeled link in screen readers."
      ],
      "keySyntax": [
        "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">",
        "<map name=\"zones\">",
        "<area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Image Maps (`<map>`, `<area>`) & Keyboard Alternatives.",
          "answer": "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback."
        },
        {
          "prompt": "Fix this mistake: `<area shape=\"rect\" coords=\"0,0,100,100\" href=\"/lab\">`",
          "answer": "<area shape=\"rect\" coords=\"0,0,100,100\" href=\"/lab\" alt=\"Open HTML Lab\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Image Maps (`<map>`, `<area>`) & Keyboard Alternatives`?",
      "options": [
        "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regio",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback. (Coordinate hotspots need accurate `alt` text on every `<area>` so screen-reader and Tab users can activate them.)"
    }
  },
  {
    "id": "m03-l13",
    "moduleId": "m03",
    "order": 13,
    "title": "Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l12"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "sandboxed"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Embedding third-party maps, PDFs, or untrusted widgets creates powerful cross-origin interactions that must be tightly constrained.",
    "definition": "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled.",
    "whyItExists": "Combining `allow-scripts` + `allow-same-origin` on same-origin content lets the embedded script remove its own sandbox.",
    "syntax": {
      "code": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
      "language": "html",
      "highlights": [
        "Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
        "explanation": "Executes or declares `<iframe title=\"Sandboxed Student Demo\" sandbox=\"allo` as part of `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)`."
      }
    ],
    "whenAndWhere": [
      "Use Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)",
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
        "wrongCode": "<iframe src=\"https://third-party.example/widget\"></iframe>",
        "whyItFails": "Grants unrestricted top navigation, modals, scripts, and lacks accessible `title`.",
        "correctedCode": "<iframe title=\"Third-party map widget\" sandbox=\"allow-scripts\" referrerpolicy=\"no-referrer\" loading=\"lazy\" src=\"https://third-party.example/widget\"></iframe>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`): `<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled.",
            "Check the syntax key tokens: Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`).",
            "Begin with: <iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
            "Full working snippet:\n<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "iframe[sandbox][title]",
            "description": "Rendered output includes a valid target element for Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)."
          },
          "solutionSnippet": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "iframe[sandbox][title]",
            "description": "Structure or style constraint verified for Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)."
          },
          "solutionSnippet": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "iframe[sandbox][title]",
          "description": "Rendered output includes a valid target element for Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)."
        },
        {
          "kind": "dom-exists",
          "selector": "iframe[sandbox][title]",
          "description": "Structure or style constraint verified for Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)."
        }
      ],
      "sampleSolution": {
        "html": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) and state its primary syntax or role.",
          "modelAnswer": "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled."
        },
        {
          "marks": 5,
          "question": "Explain why Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Combining `allow-scripts` + `allow-same-origin` on same-origin content lets the embedded script remove its own sandbox. Example: `<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) in one sentence?",
          "answer": "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled."
        },
        {
          "question": "What common bug happens with Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`) and how do you fix it?",
          "answer": "Grants unrestricted top navigation, modals, scripts, and lacks accessible `title`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled.",
        "Why: Combining `allow-scripts` + `allow-same-origin` on same-origin content lets the embedded script remove its own sandbox.",
        "Watch out: Grants unrestricted top navigation, modals, scripts, and lacks accessible `title`."
      ],
      "keySyntax": [
        "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`).",
          "answer": "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled."
        },
        {
          "prompt": "Fix this mistake: `<iframe src=\"https://third-party.example/widget\"></iframe>`",
          "answer": "<iframe title=\"Third-party map widget\" sandbox=\"allow-scripts\" referrerpolicy=\"no-referrer\" loading=\"lazy\" src=\"https://third-party.example/widget\"></iframe>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unl",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled. (Combining `allow-scripts` + `allow-same-origin` on same-origin content lets the embedded script remove its own sandbox.)"
    }
  },
  {
    "id": "m03-l14",
    "moduleId": "m03",
    "order": 14,
    "title": "Inline SVG Fundamentals & Crisp Vector Icons",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m03-l13"
    ],
    "bookRef": {
      "chapters": [
        3,
        4,
        5
      ],
      "pages": "27-45"
    },
    "tags": [
      "html",
      "inline"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Unlike raster PNGs/JPEGs that pixelate when zoomed, Scalable Vector Graphics (SVG) draw crisp shapes with math inside HTML.",
    "definition": "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`.",
    "whyItExists": "UI icons and technical diagrams scale cleanly at 400% zoom with tiny byte sizes.",
    "syntax": {
      "code": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>",
      "language": "html",
      "highlights": [
        "Inline SVG Fundamentals & Crisp Vector Icons"
      ]
    },
    "lineByLine": [
      {
        "line": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">",
        "explanation": "Executes or declares `<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" ro` as part of `Inline SVG Fundamentals & Crisp Vector Icons`."
      },
      {
        "line": "<rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>",
        "explanation": "Executes or declares `<rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fil` as part of `Inline SVG Fundamentals & Crisp Vector Icons`."
      },
      {
        "line": "<path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>",
        "explanation": "Executes or declares `<path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#` as part of `Inline SVG Fundamentals & Crisp Vector Icons`."
      },
      {
        "line": "<text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>",
        "explanation": "Executes or declares `<text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-si` as part of `Inline SVG Fundamentals & Crisp Vector Icons`."
      },
      {
        "line": "</svg>",
        "explanation": "Executes or declares `</svg>` as part of `Inline SVG Fundamentals & Crisp Vector Icons`."
      }
    ],
    "whenAndWhere": [
      "Use Inline SVG Fundamentals & Crisp Vector Icons when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Inline SVG Fundamentals & Crisp Vector Icons for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Inline SVG Fundamentals & Crisp Vector Icons` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Inline SVG Fundamentals & Crisp Vector Icons` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Inline SVG Fundamentals & Crisp Vector Icons",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Inline SVG Fundamentals & Crisp Vector Icons",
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
        "wrongCode": "<img src=\"alert-icon.png\" width=\"48\" height=\"48\"> <!-- blurry on Retina & hard to recolor -->",
        "whyItFails": "Raster icons blur under DPI scaling and cannot inherit CSS `currentColor`.",
        "correctedCode": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" stroke=\"currentColor\" fill=\"none\"/></svg>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Inline SVG Fundamentals & Crisp Vector Icons -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Inline SVG Fundamentals & Crisp Vector Icons inside the starter workspace.",
          "hints": [
            "Recall the core role of Inline SVG Fundamentals & Crisp Vector Icons: `<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`.",
            "Check the syntax key tokens: Inline SVG Fundamentals & Crisp Vector Icons.",
            "Begin with: <svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">",
            "Full working snippet:\n<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "svg",
            "description": "Rendered output includes a valid target element for Inline SVG Fundamentals & Crisp Vector Icons."
          },
          "solutionSnippet": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Inline SVG Fundamentals & Crisp Vector Icons and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "svg",
            "description": "Structure or style constraint verified for Inline SVG Fundamentals & Crisp Vector Icons."
          },
          "solutionSnippet": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Inline SVG Fundamentals & Crisp Vector Icons` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Inline SVG Fundamentals & Crisp Vector Icons` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "svg",
          "description": "Rendered output includes a valid target element for Inline SVG Fundamentals & Crisp Vector Icons."
        },
        {
          "kind": "dom-exists",
          "selector": "svg",
          "description": "Structure or style constraint verified for Inline SVG Fundamentals & Crisp Vector Icons."
        }
      ],
      "sampleSolution": {
        "html": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Inline SVG Fundamentals & Crisp Vector Icons and state its primary syntax or role.",
          "modelAnswer": "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`."
        },
        {
          "marks": 5,
          "question": "Explain why Inline SVG Fundamentals & Crisp Vector Icons exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "UI icons and technical diagrams scale cleanly at 400% zoom with tiny byte sizes. Example: `<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Inline SVG Fundamentals & Crisp Vector Icons` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Inline SVG Fundamentals & Crisp Vector Icons in one sentence?",
          "answer": "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`."
        },
        {
          "question": "What common bug happens with Inline SVG Fundamentals & Crisp Vector Icons and how do you fix it?",
          "answer": "Raster icons blur under DPI scaling and cannot inherit CSS `currentColor`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`.",
        "Why: UI icons and technical diagrams scale cleanly at 400% zoom with tiny byte sizes.",
        "Watch out: Raster icons blur under DPI scaling and cannot inherit CSS `currentColor`."
      ],
      "keySyntax": [
        "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">",
        "<rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>",
        "<path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Inline SVG Fundamentals & Crisp Vector Icons.",
          "answer": "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`."
        },
        {
          "prompt": "Fix this mistake: `<img src=\"alert-icon.png\" width=\"48\" height=\"48\"> <!-- blurry on Retina & hard to recolor -->`",
          "answer": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" stroke=\"currentColor\" fill=\"none\"/></svg>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Inline SVG Fundamentals & Crisp Vector Icons`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectab",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`. (UI icons and technical diagrams scale cleanly at 400% zoom with tiny byte sizes.)"
    }
  }
];
