import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m01-l01",
    "moduleId": "m01",
    "order": 1,
    "title": "Websites vs Webpages & Static vs Dynamic Sites",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "websites"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every site on the internet consists of individual documents called webpages connected under one domain name as a website.",
    "definition": "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request.",
    "whyItExists": "Distinguishing static assets from dynamically generated responses clarifies where HTML is authored, how servers respond, and where backend logic becomes necessary.",
    "syntax": {
      "code": "<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>",
      "language": "html",
      "highlights": [
        "<!doctype html>",
        "Static site",
        "Dynamic response"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Static landing file: index.html -->",
        "explanation": "Executes or declares `<!-- Static landing file: index.html -->` as part of `Websites vs Webpages & Static vs Dynamic Sites`."
      },
      {
        "line": "<!doctype html>",
        "explanation": "Executes or declares `<!doctype html>` as part of `Websites vs Webpages & Static vs Dynamic Sites`."
      },
      {
        "line": "<html lang=\"en\">",
        "explanation": "Executes or declares `<html lang=\"en\">` as part of `Websites vs Webpages & Static vs Dynamic Sites`."
      },
      {
        "line": "<head><meta charset=\"utf-8\"><title>Course Hub</title></head>",
        "explanation": "Executes or declares `<head><meta charset=\"utf-8\"><title>Course Hub</title` as part of `Websites vs Webpages & Static vs Dynamic Sites`."
      },
      {
        "line": "<body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>",
        "explanation": "Executes or declares `<body><h1>Static Page</h1><p>Served directly from di` as part of `Websites vs Webpages & Static vs Dynamic Sites`."
      },
      {
        "line": "</html>",
        "explanation": "Executes or declares `</html>` as part of `Websites vs Webpages & Static vs Dynamic Sites`."
      }
    ],
    "whenAndWhere": [
      "Use Websites vs Webpages & Static vs Dynamic Sites when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Websites vs Webpages & Static vs Dynamic Sites for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Websites vs Webpages & Static vs Dynamic Sites` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Websites vs Webpages & Static vs Dynamic Sites` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Static Website",
      "rightTitle": "Dynamic Web Application",
      "rows": [
        {
          "feature": "Content generation",
          "leftConcept": "Pre-built HTML/CSS/JS files on CDN",
          "rightConcept": "Rendered per user/request via API or SSR"
        },
        {
          "feature": "Hosting cost & speed",
          "leftConcept": "Low cost, cached globally at edge",
          "rightConcept": "Requires database & runtime coordination"
        },
        {
          "feature": "Examples",
          "leftConcept": "Portfolio, documentation, SPA shell",
          "rightConcept": "Student portal, marksheet ledger, LMS"
        }
      ]
    },
    "commonMistakes": [
      {
        "wrongCode": "<p>Assuming dynamic secrets hidden with CSS are private</p>",
        "whyItFails": "Any HTML/CSS/JS sent to the browser is readable by the client; privacy requires server-side authorization.",
        "correctedCode": "<!-- Enforce data access controls on the server or database rules -->\n<p>Public brochure content only</p>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Websites vs Webpages & Static vs Dynamic Sites -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Websites vs Webpages & Static vs Dynamic Sites inside the starter workspace.",
          "hints": [
            "Recall the core role of Websites vs Webpages & Static vs Dynamic Sites: A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request.",
            "Check the syntax key tokens: <!doctype html>, Static site, Dynamic response.",
            "Begin with: <!-- Static landing file: index.html -->",
            "Full working snippet:\n<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "h1",
            "description": "Rendered output includes a valid target element for Websites vs Webpages & Static vs Dynamic Sites."
          },
          "solutionSnippet": "<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Websites vs Webpages & Static vs Dynamic Sites and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Websites vs Webpages & Static vs Dynamic Sites."
          },
          "solutionSnippet": "<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Websites vs Webpages & Static vs Dynamic Sites` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Websites vs Webpages & Static vs Dynamic Sites` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Rendered output includes a valid target element for Websites vs Webpages & Static vs Dynamic Sites."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Websites vs Webpages & Static vs Dynamic Sites."
        }
      ],
      "sampleSolution": {
        "html": "<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Websites vs Webpages & Static vs Dynamic Sites and state its primary syntax or role.",
          "modelAnswer": "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request."
        },
        {
          "marks": 5,
          "question": "Explain why Websites vs Webpages & Static vs Dynamic Sites exists, when to apply it, and compare it against `Dynamic Web Application` with an example.",
          "modelAnswer": "Distinguishing static assets from dynamically generated responses clarifies where HTML is authored, how servers respond, and where backend logic becomes necessary. Example: `<!-- Static landing file: index.html -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Websites vs Webpages & Static vs Dynamic Sites` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Websites vs Webpages & Static vs Dynamic Sites in one sentence?",
          "answer": "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request."
        },
        {
          "question": "What common bug happens with Websites vs Webpages & Static vs Dynamic Sites and how do you fix it?",
          "answer": "Any HTML/CSS/JS sent to the browser is readable by the client; privacy requires server-side authorization."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request.",
        "Why: Distinguishing static assets from dynamically generated responses clarifies where HTML is authored, how servers respond, and where backend logic becomes necessary.",
        "Watch out: Any HTML/CSS/JS sent to the browser is readable by the client; privacy requires server-side authorization."
      ],
      "keySyntax": [
        "<!-- Static landing file: index.html -->",
        "<!doctype html>",
        "<html lang=\"en\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Websites vs Webpages & Static vs Dynamic Sites.",
          "answer": "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request."
        },
        {
          "prompt": "Fix this mistake: `<p>Assuming dynamic secrets hidden with CSS are private</p>`",
          "answer": "<!-- Enforce data access controls on the server or database rules -->\n<p>Public brochure content only</p>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Websites vs Webpages & Static vs Dynamic Sites`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked web",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request. (Distinguishing static assets from dynamically generated responses clarifies where HTML is authored, how servers respond, and where backend logic becomes necessary.)"
    },
    "labId": "lab-request-flow"
  },
  {
    "id": "m01-l02",
    "moduleId": "m01",
    "order": 2,
    "title": "Frontend, Backend & Client-Server Architecture",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l01"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "frontend,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "The browser on your laptop is the client; the remote machine holding code, files, and databases is the server.",
    "definition": "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence.",
    "whyItExists": "Clear separation prevents accidental trust in user-editable browser memory.",
    "syntax": {
      "code": "<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>",
      "language": "html",
      "highlights": [
        "Frontend, Backend & Client-Server Architecture"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Client submits form request to Server endpoint -->",
        "explanation": "Executes or declares `<!-- Client submits form request to Server endpoint ` as part of `Frontend, Backend & Client-Server Architecture`."
      },
      {
        "line": "<form action=\"/api/submit\" method=\"POST\">",
        "explanation": "Executes or declares `<form action=\"/api/submit\" method=\"POST\">` as part of `Frontend, Backend & Client-Server Architecture`."
      },
      {
        "line": "<label for=\"course\">Course Code</label>",
        "explanation": "Executes or declares `<label for=\"course\">Course Code</label>` as part of `Frontend, Backend & Client-Server Architecture`."
      },
      {
        "line": "<input id=\"course\" name=\"course\" value=\"CSE106\" required>",
        "explanation": "Executes or declares `<input id=\"course\" name=\"course\" value=\"CSE106\" requ` as part of `Frontend, Backend & Client-Server Architecture`."
      },
      {
        "line": "<button type=\"submit\">Enroll</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Enroll</button>` as part of `Frontend, Backend & Client-Server Architecture`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Frontend, Backend & Client-Server Architecture`."
      }
    ],
    "whenAndWhere": [
      "Use Frontend, Backend & Client-Server Architecture when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Frontend, Backend & Client-Server Architecture for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Frontend, Backend & Client-Server Architecture` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Frontend, Backend & Client-Server Architecture` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Frontend, Backend & Client-Server Architecture",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Frontend, Backend & Client-Server Architecture",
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
        "wrongCode": "<input type=\"hidden\" name=\"role\" value=\"admin\">",
        "whyItFails": "A student can open DevTools or cURL and alter hidden input fields before sending the request.",
        "correctedCode": "<!-- Derive role strictly from verified server auth token -->\n<input type=\"text\" name=\"courseCode\" required>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Frontend, Backend & Client-Server Architecture -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Frontend, Backend & Client-Server Architecture inside the starter workspace.",
          "hints": [
            "Recall the core role of Frontend, Backend & Client-Server Architecture: Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence.",
            "Check the syntax key tokens: Frontend, Backend & Client-Server Architecture.",
            "Begin with: <!-- Client submits form request to Server endpoint -->",
            "Full working snippet:\n<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form",
            "description": "Rendered output includes a valid target element for Frontend, Backend & Client-Server Architecture."
          },
          "solutionSnippet": "<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Frontend, Backend & Client-Server Architecture and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button[type='submit']",
            "description": "Structure or style constraint verified for Frontend, Backend & Client-Server Architecture."
          },
          "solutionSnippet": "<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Frontend, Backend & Client-Server Architecture` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Frontend, Backend & Client-Server Architecture` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "form",
          "description": "Rendered output includes a valid target element for Frontend, Backend & Client-Server Architecture."
        },
        {
          "kind": "dom-exists",
          "selector": "button[type='submit']",
          "description": "Structure or style constraint verified for Frontend, Backend & Client-Server Architecture."
        }
      ],
      "sampleSolution": {
        "html": "<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Frontend, Backend & Client-Server Architecture and state its primary syntax or role.",
          "modelAnswer": "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence."
        },
        {
          "marks": 5,
          "question": "Explain why Frontend, Backend & Client-Server Architecture exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Clear separation prevents accidental trust in user-editable browser memory. Example: `<!-- Client submits form request to Server endpoint -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Frontend, Backend & Client-Server Architecture` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Frontend, Backend & Client-Server Architecture in one sentence?",
          "answer": "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence."
        },
        {
          "question": "What common bug happens with Frontend, Backend & Client-Server Architecture and how do you fix it?",
          "answer": "A student can open DevTools or cURL and alter hidden input fields before sending the request."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence.",
        "Why: Clear separation prevents accidental trust in user-editable browser memory.",
        "Watch out: A student can open DevTools or cURL and alter hidden input fields before sending the request."
      ],
      "keySyntax": [
        "<!-- Client submits form request to Server endpoint -->",
        "<form action=\"/api/submit\" method=\"POST\">",
        "<label for=\"course\">Course Code</label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Frontend, Backend & Client-Server Architecture.",
          "answer": "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence."
        },
        {
          "prompt": "Fix this mistake: `<input type=\"hidden\" name=\"role\" value=\"admin\">`",
          "answer": "<!-- Derive role strictly from verified server auth token -->\n<input type=\"text\" name=\"courseCode\" required>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Frontend, Backend & Client-Server Architecture`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence. (Clear separation prevents accidental trust in user-editable browser memory.)"
    },
    "labId": "lab-request-flow"
  },
  {
    "id": "m01-l03",
    "moduleId": "m01",
    "order": 3,
    "title": "Anatomy of a URL (6 Parts & Encoding)",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l02"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "anatomy"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every resource on the web has a Uniform Resource Locator (URL) made of six inspectable pieces.",
    "definition": "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser.",
    "whyItExists": "Parsing URL parts accurately prevents broken relative assets, open redirects, and percent-encoding bugs.",
    "syntax": {
      "code": "const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");\nconsole.log(u.protocol, u.hostname, u.port, u.pathname, u.search, u.hash);",
      "language": "javascript",
      "highlights": [
        "Anatomy of a URL (6 Parts & Encoding)"
      ]
    },
    "lineByLine": [
      {
        "line": "const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");",
        "explanation": "Executes or declares `const u = new URL(\"https://www.example.com:443/blog/` as part of `Anatomy of a URL (6 Parts & Encoding)`."
      },
      {
        "line": "console.log(u.protocol, u.hostname, u.port, u.pathname, u.search, u.hash);",
        "explanation": "Executes or declares `console.log(u.protocol, u.hostname, u.port, u.pathna` as part of `Anatomy of a URL (6 Parts & Encoding)`."
      }
    ],
    "whenAndWhere": [
      "Use Anatomy of a URL (6 Parts & Encoding) when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Anatomy of a URL (6 Parts & Encoding) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Anatomy of a URL (6 Parts & Encoding)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div id=\"url-out\">Inspecting URL parts...</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const u = new URL('https://www.example.com:443/blog/post.html?id=7#top');\ndocument.getElementById('url-out').textContent = `${u.protocol} // ${u.hostname} ${u.pathname} ${u.search} ${u.hash}`;",
      "description": "Modify the code tabs to observe how `Anatomy of a URL (6 Parts & Encoding)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Anatomy of a URL (6 Parts & Encoding)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Anatomy of a URL (6 Parts & Encoding)",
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
        "wrongCode": "const raw = 'https://site.com/search?q=a b&c=1';",
        "whyItFails": "Unencoded spaces or `&` inside parameter values break query parsing.",
        "correctedCode": "const q = new URLSearchParams({ q: 'a b&c=1' }).toString();"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Anatomy of a URL (6 Parts & Encoding) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Anatomy of a URL (6 Parts & Encoding) inside the starter workspace.",
          "hints": [
            "Recall the core role of Anatomy of a URL (6 Parts & Encoding): A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser.",
            "Check the syntax key tokens: Anatomy of a URL (6 Parts & Encoding).",
            "Begin with: const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");",
            "Full working snippet:\nconst u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");\nconsole.log(u.protocol, u.hostname, u.port, u.pathname, u.search, u.hash);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#url-out",
            "description": "Rendered output includes a valid target element for Anatomy of a URL (6 Parts & Encoding)."
          },
          "solutionSnippet": "const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");\nconsole.log(u.protocol, u.hostname, u.port, u.pathname, u.search, u.hash);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Anatomy of a URL (6 Parts & Encoding) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div id=\"url-out\">Inspecting URL parts...</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#url-out",
            "description": "Structure or style constraint verified for Anatomy of a URL (6 Parts & Encoding)."
          },
          "solutionSnippet": "const u = new URL('https://www.example.com:443/blog/post.html?id=7#top');\ndocument.getElementById('url-out').textContent = `${u.protocol} // ${u.hostname} ${u.pathname} ${u.search} ${u.hash}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Anatomy of a URL (6 Parts & Encoding)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Anatomy of a URL (6 Parts & Encoding)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#url-out",
          "description": "Rendered output includes a valid target element for Anatomy of a URL (6 Parts & Encoding)."
        },
        {
          "kind": "dom-exists",
          "selector": "#url-out",
          "description": "Structure or style constraint verified for Anatomy of a URL (6 Parts & Encoding)."
        }
      ],
      "sampleSolution": {
        "html": "<div id=\"url-out\">Inspecting URL parts...</div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const u = new URL('https://www.example.com:443/blog/post.html?id=7#top');\ndocument.getElementById('url-out').textContent = `${u.protocol} // ${u.hostname} ${u.pathname} ${u.search} ${u.hash}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Anatomy of a URL (6 Parts & Encoding) and state its primary syntax or role.",
          "modelAnswer": "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser."
        },
        {
          "marks": 5,
          "question": "Explain why Anatomy of a URL (6 Parts & Encoding) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Parsing URL parts accurately prevents broken relative assets, open redirects, and percent-encoding bugs. Example: `const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Anatomy of a URL (6 Parts & Encoding)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Anatomy of a URL (6 Parts & Encoding) in one sentence?",
          "answer": "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser."
        },
        {
          "question": "What common bug happens with Anatomy of a URL (6 Parts & Encoding) and how do you fix it?",
          "answer": "Unencoded spaces or `&` inside parameter values break query parsing."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser.",
        "Why: Parsing URL parts accurately prevents broken relative assets, open redirects, and percent-encoding bugs.",
        "Watch out: Unencoded spaces or `&` inside parameter values break query parsing."
      ],
      "keySyntax": [
        "const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");",
        "console.log(u.protocol, u.hostname, u.port, u.pathname, u.search, u.hash);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Anatomy of a URL (6 Parts & Encoding).",
          "answer": "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser."
        },
        {
          "prompt": "Fix this mistake: `const raw = 'https://site.com/search?q=a b&c=1';`",
          "answer": "const q = new URLSearchParams({ q: 'a b&c=1' }).toString();"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Anatomy of a URL (6 Parts & Encoding)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and "
      ],
      "correctIndex": 3,
      "explanation": "Correct: A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser. (Parsing URL parts accurately prevents broken relative assets, open redirects, and percent-encoding bugs.)"
    },
    "labId": "lab-url-anatomy",
    "standardClarification": "Chapter 65.3 note: Domain boundaries obey the Public Suffix List (e.g., `.co.uk`), not unconditionally the rightmost two labels; fragments stay client-side by default."
  },
  {
    "id": "m01-l04",
    "moduleId": "m01",
    "order": 4,
    "title": "Domain Names, DNS, IP Addresses & Ports",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l03"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "domain"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Humans type domain names like `example.com`, while routers deliver packets using numerical IP addresses and port numbers.",
    "definition": "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet.",
    "whyItExists": "Understanding DNS records (A, AAAA, CNAME, MX, TXT) and loopback binding (`127.0.0.1`) prevents local-lab exposure mistakes.",
    "syntax": {
      "code": "$ dig +short example.com A\n203.0.113.10\n$ python3 -m http.server 8000 --bind 127.0.0.1",
      "language": "bash",
      "highlights": [
        "Domain Names, DNS, IP Addresses & Ports"
      ]
    },
    "lineByLine": [
      {
        "line": "$ dig +short example.com A",
        "explanation": "Executes or declares `$ dig +short example.com A` as part of `Domain Names, DNS, IP Addresses & Ports`."
      },
      {
        "line": "203.0.113.10",
        "explanation": "Executes or declares `203.0.113.10` as part of `Domain Names, DNS, IP Addresses & Ports`."
      },
      {
        "line": "$ python3 -m http.server 8000 --bind 127.0.0.1",
        "explanation": "Executes or declares `$ python3 -m http.server 8000 --bind 127.0.0.1` as part of `Domain Names, DNS, IP Addresses & Ports`."
      }
    ],
    "whenAndWhere": [
      "Use Domain Names, DNS, IP Addresses & Ports when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Domain Names, DNS, IP Addresses & Ports for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Domain Names, DNS, IP Addresses & Ports` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p class=\"dns-demo\">DNS A Record: example.com -> 203.0.113.10:443</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Domain Names, DNS, IP Addresses & Ports` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Domain Names, DNS, IP Addresses & Ports",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Domain Names, DNS, IP Addresses & Ports",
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
        "wrongCode": "docker run -p 3000:3000 vulnerable-app",
        "whyItFails": "Omitting `127.0.0.1:` exposes a local practice server to the entire hostel or campus LAN.",
        "correctedCode": "docker run -p 127.0.0.1:3000:3000 vulnerable-app"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Domain Names, DNS, IP Addresses & Ports -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Domain Names, DNS, IP Addresses & Ports inside the starter workspace.",
          "hints": [
            "Recall the core role of Domain Names, DNS, IP Addresses & Ports: DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet.",
            "Check the syntax key tokens: Domain Names, DNS, IP Addresses & Ports.",
            "Begin with: $ dig +short example.com A",
            "Full working snippet:\n$ dig +short example.com A\n203.0.113.10\n$ python3 -m http.server 8000 --bind 127.0.0.1"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Domain Names, DNS, IP Addresses & Ports."
          },
          "solutionSnippet": "$ dig +short example.com A\n203.0.113.10\n$ python3 -m http.server 8000 --bind 127.0.0.1"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Domain Names, DNS, IP Addresses & Ports and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p class=\"dns-demo\">DNS A Record: example.com -> 203.0.113.10:443</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Domain Names, DNS, IP Addresses & Ports."
          },
          "solutionSnippet": ""
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Domain Names, DNS, IP Addresses & Ports` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Domain Names, DNS, IP Addresses & Ports` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Domain Names, DNS, IP Addresses & Ports."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Domain Names, DNS, IP Addresses & Ports."
        }
      ],
      "sampleSolution": {
        "html": "<p class=\"dns-demo\">DNS A Record: example.com -> 203.0.113.10:443</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Domain Names, DNS, IP Addresses & Ports and state its primary syntax or role.",
          "modelAnswer": "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet."
        },
        {
          "marks": 5,
          "question": "Explain why Domain Names, DNS, IP Addresses & Ports exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Understanding DNS records (A, AAAA, CNAME, MX, TXT) and loopback binding (`127.0.0.1`) prevents local-lab exposure mistakes. Example: `$ dig +short example.com A`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Domain Names, DNS, IP Addresses & Ports` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Domain Names, DNS, IP Addresses & Ports in one sentence?",
          "answer": "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet."
        },
        {
          "question": "What common bug happens with Domain Names, DNS, IP Addresses & Ports and how do you fix it?",
          "answer": "Omitting `127.0.0.1:` exposes a local practice server to the entire hostel or campus LAN."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet.",
        "Why: Understanding DNS records (A, AAAA, CNAME, MX, TXT) and loopback binding (`127.0.0.1`) prevents local-lab exposure mistakes.",
        "Watch out: Omitting `127.0.0.1:` exposes a local practice server to the entire hostel or campus LAN."
      ],
      "keySyntax": [
        "$ dig +short example.com A",
        "203.0.113.10",
        "$ python3 -m http.server 8000 --bind 127.0.0.1"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Domain Names, DNS, IP Addresses & Ports.",
          "answer": "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet."
        },
        {
          "prompt": "Fix this mistake: `docker run -p 3000:3000 vulnerable-app`",
          "answer": "docker run -p 127.0.0.1:3000:3000 vulnerable-app"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Domain Names, DNS, IP Addresses & Ports`?",
      "options": [
        "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet. (Understanding DNS records (A, AAAA, CNAME, MX, TXT) and loopback binding (`127.0.0.1`) prevents local-lab exposure mistakes.)"
    }
  },
  {
    "id": "m01-l05",
    "moduleId": "m01",
    "order": 5,
    "title": "HTTP, HTTPS, Requests, Responses & HTTP/3",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l04"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "http,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "When you press Enter in a browser, it establishes an encrypted TLS channel and exchanges structured HTTP messages.",
    "definition": "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication.",
    "whyItExists": "Knowing HTTP/1.1 text framing vs HTTP/2 multiplexing vs HTTP/3 QUIC explains latency, headers, and padlock limits.",
    "syntax": {
      "code": "GET /index.html HTTP/1.1\nHost: www.example.com\nAccept: text/html\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8",
      "language": "http",
      "highlights": [
        "HTTP, HTTPS, Requests, Responses & HTTP/3"
      ]
    },
    "lineByLine": [
      {
        "line": "GET /index.html HTTP/1.1",
        "explanation": "Executes or declares `GET /index.html HTTP/1.1` as part of `HTTP, HTTPS, Requests, Responses & HTTP/3`."
      },
      {
        "line": "Host: www.example.com",
        "explanation": "Executes or declares `Host: www.example.com` as part of `HTTP, HTTPS, Requests, Responses & HTTP/3`."
      },
      {
        "line": "Accept: text/html",
        "explanation": "Executes or declares `Accept: text/html` as part of `HTTP, HTTPS, Requests, Responses & HTTP/3`."
      },
      {
        "line": "HTTP/1.1 200 OK",
        "explanation": "Executes or declares `HTTP/1.1 200 OK` as part of `HTTP, HTTPS, Requests, Responses & HTTP/3`."
      },
      {
        "line": "Content-Type: text/html; charset=UTF-8",
        "explanation": "Executes or declares `Content-Type: text/html; charset=UTF-8` as part of `HTTP, HTTPS, Requests, Responses & HTTP/3`."
      }
    ],
    "whenAndWhere": [
      "Use HTTP, HTTPS, Requests, Responses & HTTP/3 when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTTP, HTTPS, Requests, Responses & HTTP/3 for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTTP, HTTPS, Requests, Responses & HTTP/3` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre class=\"http-box\">GET /index.html HTTP/1.1 -> 200 OK (text/html)</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTTP, HTTPS, Requests, Responses & HTTP/3` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTTP, HTTPS, Requests, Responses & HTTP/3",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTTP, HTTPS, Requests, Responses & HTTP/3",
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
        "wrongCode": "// Assuming a green TLS padlock guarantees a trustworthy website",
        "whyItFails": "Phishing domains obtain free TLS certificates too; HTTPS proves identity/encryption for that domain, not honesty.",
        "correctedCode": "// Always inspect the registered hostname right-to-left plus HTTPS"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTTP, HTTPS, Requests, Responses & HTTP/3 -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTTP, HTTPS, Requests, Responses & HTTP/3 inside the starter workspace.",
          "hints": [
            "Recall the core role of HTTP, HTTPS, Requests, Responses & HTTP/3: HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication.",
            "Check the syntax key tokens: HTTP, HTTPS, Requests, Responses & HTTP/3.",
            "Begin with: GET /index.html HTTP/1.1",
            "Full working snippet:\nGET /index.html HTTP/1.1\nHost: www.example.com\nAccept: text/html\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for HTTP, HTTPS, Requests, Responses & HTTP/3."
          },
          "solutionSnippet": "GET /index.html HTTP/1.1\nHost: www.example.com\nAccept: text/html\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTTP, HTTPS, Requests, Responses & HTTP/3 and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre class=\"http-box\">GET /index.html HTTP/1.1 -> 200 OK (text/html)</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for HTTP, HTTPS, Requests, Responses & HTTP/3."
          },
          "solutionSnippet": ""
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTTP, HTTPS, Requests, Responses & HTTP/3` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTTP, HTTPS, Requests, Responses & HTTP/3` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for HTTP, HTTPS, Requests, Responses & HTTP/3."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for HTTP, HTTPS, Requests, Responses & HTTP/3."
        }
      ],
      "sampleSolution": {
        "html": "<pre class=\"http-box\">GET /index.html HTTP/1.1 -> 200 OK (text/html)</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTTP, HTTPS, Requests, Responses & HTTP/3 and state its primary syntax or role.",
          "modelAnswer": "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication."
        },
        {
          "marks": 5,
          "question": "Explain why HTTP, HTTPS, Requests, Responses & HTTP/3 exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Knowing HTTP/1.1 text framing vs HTTP/2 multiplexing vs HTTP/3 QUIC explains latency, headers, and padlock limits. Example: `GET /index.html HTTP/1.1`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTTP, HTTPS, Requests, Responses & HTTP/3` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTTP, HTTPS, Requests, Responses & HTTP/3 in one sentence?",
          "answer": "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication."
        },
        {
          "question": "What common bug happens with HTTP, HTTPS, Requests, Responses & HTTP/3 and how do you fix it?",
          "answer": "Phishing domains obtain free TLS certificates too; HTTPS proves identity/encryption for that domain, not honesty."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication.",
        "Why: Knowing HTTP/1.1 text framing vs HTTP/2 multiplexing vs HTTP/3 QUIC explains latency, headers, and padlock limits.",
        "Watch out: Phishing domains obtain free TLS certificates too; HTTPS proves identity/encryption for that domain, not honesty."
      ],
      "keySyntax": [
        "GET /index.html HTTP/1.1",
        "Host: www.example.com",
        "Accept: text/html"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTTP, HTTPS, Requests, Responses & HTTP/3.",
          "answer": "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication."
        },
        {
          "prompt": "Fix this mistake: `// Assuming a green TLS padlock guarantees a trustworthy website`",
          "answer": "// Always inspect the registered hostname right-to-left plus HTTPS"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTTP, HTTPS, Requests, Responses & HTTP/3`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity,",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication. (Knowing HTTP/1.1 text framing vs HTTP/2 multiplexing vs HTTP/3 QUIC explains latency, headers, and padlock limits.)"
    },
    "standardClarification": "Chapter 65.3 & RFC 9114: HTTP/3 uses QUIC over UDP with built-in TLS 1.3 rather than a separate TCP 3-way handshake."
  },
  {
    "id": "m01-l06",
    "moduleId": "m01",
    "order": 6,
    "title": "HTTP Methods & Status Code Families",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l05"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "http"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "HTTP methods state the client's intent (`GET` read, `POST` create/submit), while 3-digit status codes summarize the server outcome.",
    "definition": "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error).",
    "whyItExists": "Debugging network requests or REST APIs starts by reading method semantics and status families.",
    "syntax": {
      "code": "200 OK          // Resource retrieved cleanly\n201 Created     // New record saved\n304 Not Modified // Cached copy still fresh\n401 Unauthorized // Missing valid credentials\n403 Forbidden   // Logged in, lacking permission\n404 Not Found   // Absent path",
      "language": "http",
      "highlights": [
        "HTTP Methods & Status Code Families"
      ]
    },
    "lineByLine": [
      {
        "line": "200 OK          // Resource retrieved cleanly",
        "explanation": "Executes or declares `200 OK          // Resource retrieved cleanly` as part of `HTTP Methods & Status Code Families`."
      },
      {
        "line": "201 Created     // New record saved",
        "explanation": "Executes or declares `201 Created     // New record saved` as part of `HTTP Methods & Status Code Families`."
      },
      {
        "line": "304 Not Modified // Cached copy still fresh",
        "explanation": "Executes or declares `304 Not Modified // Cached copy still fresh` as part of `HTTP Methods & Status Code Families`."
      },
      {
        "line": "401 Unauthorized // Missing valid credentials",
        "explanation": "Executes or declares `401 Unauthorized // Missing valid credentials` as part of `HTTP Methods & Status Code Families`."
      },
      {
        "line": "403 Forbidden   // Logged in, lacking permission",
        "explanation": "Executes or declares `403 Forbidden   // Logged in, lacking permission` as part of `HTTP Methods & Status Code Families`."
      },
      {
        "line": "404 Not Found   // Absent path",
        "explanation": "Executes or declares `404 Not Found   // Absent path` as part of `HTTP Methods & Status Code Families`."
      }
    ],
    "whenAndWhere": [
      "Use HTTP Methods & Status Code Families when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing HTTP Methods & Status Code Families for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `HTTP Methods & Status Code Families` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul id=\"codes\"><li><strong>200 OK</strong>: Success</li><li><strong>404 Not Found</strong>: Missing resource</li></ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `HTTP Methods & Status Code Families` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "HTTP Methods & Status Code Families",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built HTTP Methods & Status Code Families",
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
        "wrongCode": "GET /deleteAccount?id=42",
        "whyItFails": "Changing server state with GET lets pre-fetchers or image links trigger destructive mutations.",
        "correctedCode": "POST /account/delete  (or DELETE /api/account with auth & CSRF protection)"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: HTTP Methods & Status Code Families -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for HTTP Methods & Status Code Families inside the starter workspace.",
          "hints": [
            "Recall the core role of HTTP Methods & Status Code Families: Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error).",
            "Check the syntax key tokens: HTTP Methods & Status Code Families.",
            "Begin with: 200 OK          // Resource retrieved cleanly",
            "Full working snippet:\n200 OK          // Resource retrieved cleanly\n201 Created     // New record saved\n304 Not Modified // Cached copy still fresh\n401 Unauthorized // Missing valid credentials\n403 Forbidden   // Logged in, lacking permission\n404 Not Found   // Absent path"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#codes",
            "description": "Rendered output includes a valid target element for HTTP Methods & Status Code Families."
          },
          "solutionSnippet": "200 OK          // Resource retrieved cleanly\n201 Created     // New record saved\n304 Not Modified // Cached copy still fresh\n401 Unauthorized // Missing valid credentials\n403 Forbidden   // Logged in, lacking permission\n404 Not Found   // Absent path"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for HTTP Methods & Status Code Families and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul id=\"codes\"><li><strong>200 OK</strong>: Success</li><li><strong>404 Not Found</strong>: Missing resource</li></ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "li",
            "description": "Structure or style constraint verified for HTTP Methods & Status Code Families."
          },
          "solutionSnippet": ""
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `HTTP Methods & Status Code Families` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `HTTP Methods & Status Code Families` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#codes",
          "description": "Rendered output includes a valid target element for HTTP Methods & Status Code Families."
        },
        {
          "kind": "dom-exists",
          "selector": "li",
          "description": "Structure or style constraint verified for HTTP Methods & Status Code Families."
        }
      ],
      "sampleSolution": {
        "html": "<ul id=\"codes\"><li><strong>200 OK</strong>: Success</li><li><strong>404 Not Found</strong>: Missing resource</li></ul>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define HTTP Methods & Status Code Families and state its primary syntax or role.",
          "modelAnswer": "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error)."
        },
        {
          "marks": 5,
          "question": "Explain why HTTP Methods & Status Code Families exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Debugging network requests or REST APIs starts by reading method semantics and status families. Example: `200 OK          // Resource retrieved cleanly`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `HTTP Methods & Status Code Families` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is HTTP Methods & Status Code Families in one sentence?",
          "answer": "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error)."
        },
        {
          "question": "What common bug happens with HTTP Methods & Status Code Families and how do you fix it?",
          "answer": "Changing server state with GET lets pre-fetchers or image links trigger destructive mutations."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error).",
        "Why: Debugging network requests or REST APIs starts by reading method semantics and status families.",
        "Watch out: Changing server state with GET lets pre-fetchers or image links trigger destructive mutations."
      ],
      "keySyntax": [
        "200 OK          // Resource retrieved cleanly",
        "201 Created     // New record saved",
        "304 Not Modified // Cached copy still fresh"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of HTTP Methods & Status Code Families.",
          "answer": "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error)."
        },
        {
          "prompt": "Fix this mistake: `GET /deleteAccount?id=42`",
          "answer": "POST /account/delete  (or DELETE /api/account with auth & CSRF protection)"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `HTTP Methods & Status Code Families`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error). (Debugging network requests or REST APIs starts by reading method semantics and status families.)"
    }
  },
  {
    "id": "m01-l07",
    "moduleId": "m01",
    "order": 7,
    "title": "Request/Response Headers & HTTP Caching",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l06"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "request/response"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "HTTP headers carry metadata such as `Content-Type`, cookies, content length, and browser cache freshness directives.",
    "definition": "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading.",
    "whyItExists": "Misconfigured cache headers cause the classic bug where updated CSS does not appear or sensitive private pages linger.",
    "syntax": {
      "code": "Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)\nCache-Control: no-store                     # Private/banking pages\nETag: \"33a64df5\"",
      "language": "http",
      "highlights": [
        "Request/Response Headers & HTTP Caching"
      ]
    },
    "lineByLine": [
      {
        "line": "Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)",
        "explanation": "Executes or declares `Cache-Control: max-age=31536000, immutable   # Hashe` as part of `Request/Response Headers & HTTP Caching`."
      },
      {
        "line": "Cache-Control: no-store                     # Private/banking pages",
        "explanation": "Executes or declares `Cache-Control: no-store                     # Privat` as part of `Request/Response Headers & HTTP Caching`."
      },
      {
        "line": "ETag: \"33a64df5\"",
        "explanation": "Executes or declares `ETag: \"33a64df5\"` as part of `Request/Response Headers & HTTP Caching`."
      }
    ],
    "whenAndWhere": [
      "Use Request/Response Headers & HTTP Caching when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Request/Response Headers & HTTP Caching for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Request/Response Headers & HTTP Caching` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"cache-card\"><code>Cache-Control: max-age=3600</code> vs <code>no-store</code></div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Request/Response Headers & HTTP Caching` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Request/Response Headers & HTTP Caching",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Request/Response Headers & HTTP Caching",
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
        "wrongCode": "Cache-Control: public, max-age=86400   # on a logged-in gradebook API",
        "whyItFails": "Shared CDNs or proxies can cache one student's private page and serve it to another.",
        "correctedCode": "Cache-Control: private, no-store"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Request/Response Headers & HTTP Caching -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Request/Response Headers & HTTP Caching inside the starter workspace.",
          "hints": [
            "Recall the core role of Request/Response Headers & HTTP Caching: HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading.",
            "Check the syntax key tokens: Request/Response Headers & HTTP Caching.",
            "Begin with: Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)",
            "Full working snippet:\nCache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)\nCache-Control: no-store                     # Private/banking pages\nETag: \"33a64df5\""
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div",
            "description": "Rendered output includes a valid target element for Request/Response Headers & HTTP Caching."
          },
          "solutionSnippet": "Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)\nCache-Control: no-store                     # Private/banking pages\nETag: \"33a64df5\""
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Request/Response Headers & HTTP Caching and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"cache-card\"><code>Cache-Control: max-age=3600</code> vs <code>no-store</code></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div",
            "description": "Structure or style constraint verified for Request/Response Headers & HTTP Caching."
          },
          "solutionSnippet": ""
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Request/Response Headers & HTTP Caching` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Request/Response Headers & HTTP Caching` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "div",
          "description": "Rendered output includes a valid target element for Request/Response Headers & HTTP Caching."
        },
        {
          "kind": "dom-exists",
          "selector": "div",
          "description": "Structure or style constraint verified for Request/Response Headers & HTTP Caching."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"cache-card\"><code>Cache-Control: max-age=3600</code> vs <code>no-store</code></div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Request/Response Headers & HTTP Caching and state its primary syntax or role.",
          "modelAnswer": "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading."
        },
        {
          "marks": 5,
          "question": "Explain why Request/Response Headers & HTTP Caching exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Misconfigured cache headers cause the classic bug where updated CSS does not appear or sensitive private pages linger. Example: `Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Request/Response Headers & HTTP Caching` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Request/Response Headers & HTTP Caching in one sentence?",
          "answer": "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading."
        },
        {
          "question": "What common bug happens with Request/Response Headers & HTTP Caching and how do you fix it?",
          "answer": "Shared CDNs or proxies can cache one student's private page and serve it to another."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading.",
        "Why: Misconfigured cache headers cause the classic bug where updated CSS does not appear or sensitive private pages linger.",
        "Watch out: Shared CDNs or proxies can cache one student's private page and serve it to another."
      ],
      "keySyntax": [
        "Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)",
        "Cache-Control: no-store                     # Private/banking pages",
        "ETag: \"33a64df5\""
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Request/Response Headers & HTTP Caching.",
          "answer": "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading."
        },
        {
          "prompt": "Fix this mistake: `Cache-Control: public, max-age=86400   # on a logged-in gradebook API`",
          "answer": "Cache-Control: private, no-store"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Request/Response Headers & HTTP Caching`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let br"
      ],
      "correctIndex": 3,
      "explanation": "Correct: HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading. (Misconfigured cache headers cause the classic bug where updated CSS does not appear or sensitive private pages linger.)"
    }
  },
  {
    "id": "m01-l08",
    "moduleId": "m01",
    "order": 8,
    "title": "Browsers, Engines & Web Standards (HTML/CSS/JS Trio)",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l07"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "browsers,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Three core browser engine families—Blink (Chrome/Edge), WebKit (Safari), and Gecko (Firefox)—turn three standardized languages into pixels.",
    "definition": "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39).",
    "whyItExists": "Respecting separation of concerns keeps markup semantic, styling maintainable, and scripts optional where native HTML works.",
    "syntax": {
      "code": "<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>",
      "language": "html",
      "highlights": [
        "Browsers, Engines & Web Standards (HTML/CSS/JS Trio)"
      ]
    },
    "lineByLine": [
      {
        "line": "<article class=\"lesson-card\">",
        "explanation": "Executes or declares `<article class=\"lesson-card\">` as part of `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)`."
      },
      {
        "line": "<h2>Three Web Languages</h2>",
        "explanation": "Executes or declares `<h2>Three Web Languages</h2>` as part of `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)`."
      },
      {
        "line": "<p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>",
        "explanation": "Executes or declares `<p>HTML builds structure; CSS paints layout; JS wire` as part of `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)`."
      },
      {
        "line": "</article>",
        "explanation": "Executes or declares `</article>` as part of `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)`."
      }
    ],
    "whenAndWhere": [
      "Use Browsers, Engines & Web Standards (HTML/CSS/JS Trio) when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Browsers, Engines & Web Standards (HTML/CSS/JS Trio) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Browsers, Engines & Web Standards (HTML/CSS/JS Trio)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Browsers, Engines & Web Standards (HTML/CSS/JS Trio)",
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
        "wrongCode": "<div onclick=\"location='/about'\" style=\"font-size:24px;color:blue\">About</div>",
        "whyItFails": "Uses a non-focusable generic div with inline CSS and inline JS instead of a standard accessible `<a>` link.",
        "correctedCode": "<a class=\"nav-link\" href=\"/about\">About</a>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Browsers, Engines & Web Standards (HTML/CSS/JS Trio) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Browsers, Engines & Web Standards (HTML/CSS/JS Trio) inside the starter workspace.",
          "hints": [
            "Recall the core role of Browsers, Engines & Web Standards (HTML/CSS/JS Trio): HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39).",
            "Check the syntax key tokens: Browsers, Engines & Web Standards (HTML/CSS/JS Trio).",
            "Begin with: <article class=\"lesson-card\">",
            "Full working snippet:\n<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article",
            "description": "Rendered output includes a valid target element for Browsers, Engines & Web Standards (HTML/CSS/JS Trio)."
          },
          "solutionSnippet": "<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Browsers, Engines & Web Standards (HTML/CSS/JS Trio) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "article",
            "description": "Structure or style constraint verified for Browsers, Engines & Web Standards (HTML/CSS/JS Trio)."
          },
          "solutionSnippet": "<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "article",
          "description": "Rendered output includes a valid target element for Browsers, Engines & Web Standards (HTML/CSS/JS Trio)."
        },
        {
          "kind": "dom-exists",
          "selector": "article",
          "description": "Structure or style constraint verified for Browsers, Engines & Web Standards (HTML/CSS/JS Trio)."
        }
      ],
      "sampleSolution": {
        "html": "<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Browsers, Engines & Web Standards (HTML/CSS/JS Trio) and state its primary syntax or role.",
          "modelAnswer": "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39)."
        },
        {
          "marks": 5,
          "question": "Explain why Browsers, Engines & Web Standards (HTML/CSS/JS Trio) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Respecting separation of concerns keeps markup semantic, styling maintainable, and scripts optional where native HTML works. Example: `<article class=\"lesson-card\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Browsers, Engines & Web Standards (HTML/CSS/JS Trio) in one sentence?",
          "answer": "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39)."
        },
        {
          "question": "What common bug happens with Browsers, Engines & Web Standards (HTML/CSS/JS Trio) and how do you fix it?",
          "answer": "Uses a non-focusable generic div with inline CSS and inline JS instead of a standard accessible `<a>` link."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39).",
        "Why: Respecting separation of concerns keeps markup semantic, styling maintainable, and scripts optional where native HTML works.",
        "Watch out: Uses a non-focusable generic div with inline CSS and inline JS instead of a standard accessible `<a>` link."
      ],
      "keySyntax": [
        "<article class=\"lesson-card\">",
        "<h2>Three Web Languages</h2>",
        "<p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Browsers, Engines & Web Standards (HTML/CSS/JS Trio).",
          "answer": "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39)."
        },
        {
          "prompt": "Fix this mistake: `<div onclick=\"location='/about'\" style=\"font-size:24px;color:blue\">About</div>`",
          "answer": "<a class=\"nav-link\" href=\"/about\">About</a>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Browsers, Engines & Web Standards (HTML/CSS/JS Trio)`?",
      "options": [
        "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaSc",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39). (Respecting separation of concerns keeps markup semantic, styling maintainable, and scripts optional where native HTML works.)"
    }
  },
  {
    "id": "m01-l09",
    "moduleId": "m01",
    "order": 9,
    "title": "Browser Critical Rendering Pipeline (DOM & CSSOM)",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l08"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "browser"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A browser converts plain text bytes into pixels on screen through a predictable sequence called the critical rendering path.",
    "definition": "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU.",
    "whyItExists": "Animating `transform` or `opacity` skips Layout and Paint, whereas mutating `width` triggers expensive reflows.",
    "syntax": {
      "code": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>",
      "language": "html",
      "highlights": [
        "Browser Critical Rendering Pipeline (DOM & CSSOM)"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->",
        "explanation": "Executes or declares `<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | St` as part of `Browser Critical Rendering Pipeline (DOM & CSSOM)`."
      },
      {
        "line": "<div class=\"pill\">GPU Composited Layer</div>",
        "explanation": "Executes or declares `<div class=\"pill\">GPU Composited Layer</div>` as part of `Browser Critical Rendering Pipeline (DOM & CSSOM)`."
      }
    ],
    "whenAndWhere": [
      "Use Browser Critical Rendering Pipeline (DOM & CSSOM) when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Browser Critical Rendering Pipeline (DOM & CSSOM) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Browser Critical Rendering Pipeline (DOM & CSSOM)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>",
      "css": ".pill { display: inline-block; padding: 8px 16px; background: #2451e6; color: #fff; border-radius: 999px; transition: transform 150ms; }\n.pill:hover { transform: translateY(-2px); }",
      "js": "",
      "description": "Modify the code tabs to observe how `Browser Critical Rendering Pipeline (DOM & CSSOM)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Browser Critical Rendering Pipeline (DOM & CSSOM)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Browser Critical Rendering Pipeline (DOM & CSSOM)",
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
        "wrongCode": ".anim { left: 0; transition: left 0.3s; }",
        "whyItFails": "Animating `left` or `width` forces full Layout recalculation on every frame.",
        "correctedCode": ".anim { transition: transform 0.3s; }\n.anim:hover { transform: translateX(16px); }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Browser Critical Rendering Pipeline (DOM & CSSOM) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Browser Critical Rendering Pipeline (DOM & CSSOM) inside the starter workspace.",
          "hints": [
            "Recall the core role of Browser Critical Rendering Pipeline (DOM & CSSOM): The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU.",
            "Check the syntax key tokens: Browser Critical Rendering Pipeline (DOM & CSSOM).",
            "Begin with: <!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->",
            "Full working snippet:\n<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".pill",
            "description": "Rendered output includes a valid target element for Browser Critical Rendering Pipeline (DOM & CSSOM)."
          },
          "solutionSnippet": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Browser Critical Rendering Pipeline (DOM & CSSOM) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".pill",
            "description": "Structure or style constraint verified for Browser Critical Rendering Pipeline (DOM & CSSOM)."
          },
          "solutionSnippet": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Browser Critical Rendering Pipeline (DOM & CSSOM)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Browser Critical Rendering Pipeline (DOM & CSSOM)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".pill",
          "description": "Rendered output includes a valid target element for Browser Critical Rendering Pipeline (DOM & CSSOM)."
        },
        {
          "kind": "dom-exists",
          "selector": ".pill",
          "description": "Structure or style constraint verified for Browser Critical Rendering Pipeline (DOM & CSSOM)."
        }
      ],
      "sampleSolution": {
        "html": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>",
        "css": ".pill { display: inline-block; padding: 8px 16px; background: #2451e6; color: #fff; border-radius: 999px; transition: transform 150ms; }\n.pill:hover { transform: translateY(-2px); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Browser Critical Rendering Pipeline (DOM & CSSOM) and state its primary syntax or role.",
          "modelAnswer": "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU."
        },
        {
          "marks": 5,
          "question": "Explain why Browser Critical Rendering Pipeline (DOM & CSSOM) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Animating `transform` or `opacity` skips Layout and Paint, whereas mutating `width` triggers expensive reflows. Example: `<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Browser Critical Rendering Pipeline (DOM & CSSOM)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Browser Critical Rendering Pipeline (DOM & CSSOM) in one sentence?",
          "answer": "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU."
        },
        {
          "question": "What common bug happens with Browser Critical Rendering Pipeline (DOM & CSSOM) and how do you fix it?",
          "answer": "Animating `left` or `width` forces full Layout recalculation on every frame."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU.",
        "Why: Animating `transform` or `opacity` skips Layout and Paint, whereas mutating `width` triggers expensive reflows.",
        "Watch out: Animating `left` or `width` forces full Layout recalculation on every frame."
      ],
      "keySyntax": [
        "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->",
        "<div class=\"pill\">GPU Composited Layer</div>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Browser Critical Rendering Pipeline (DOM & CSSOM).",
          "answer": "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU."
        },
        {
          "prompt": "Fix this mistake: `.anim { left: 0; transition: left 0.3s; }`",
          "answer": ".anim { transition: transform 0.3s; }\n.anim:hover { transform: translateX(16px); }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Browser Critical Rendering Pipeline (DOM & CSSOM)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tr",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU. (Animating `transform` or `opacity` skips Layout and Paint, whereas mutating `width` triggers expensive reflows.)"
    },
    "labId": "lab-dom-tree"
  },
  {
    "id": "m01-l10",
    "moduleId": "m01",
    "order": 10,
    "title": "Browser Developer Tools & Debugging Workflow",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l09"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "browser"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Pressing F12 opens Developer Tools—allowing real-time inspection of the live parsed DOM, computed CSS, console errors, and network requests.",
    "definition": "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run.",
    "whyItExists": "Debugging layout shifts, failing fetches, or storage bugs without DevTools wastes hours guessing.",
    "syntax": {
      "code": "// Run in DevTools Console:\nconsole.log(\"Compat mode:\", document.compatMode);\nconsole.log(\"Selected elements ($0 works in Console)\");",
      "language": "javascript",
      "highlights": [
        "Browser Developer Tools & Debugging Workflow"
      ]
    },
    "lineByLine": [
      {
        "line": "console.log(\"Compat mode:\", document.compatMode);",
        "explanation": "Executes or declares `console.log(\"Compat mode:\", document.compatMode);` as part of `Browser Developer Tools & Debugging Workflow`."
      },
      {
        "line": "console.log(\"Selected elements ($0 works in Console)\");",
        "explanation": "Executes or declares `console.log(\"Selected elements ($0 works in Console)` as part of `Browser Developer Tools & Debugging Workflow`."
      }
    ],
    "whenAndWhere": [
      "Use Browser Developer Tools & Debugging Workflow when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Browser Developer Tools & Debugging Workflow for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Browser Developer Tools & Debugging Workflow` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"compat\">Check compat mode</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('compat').textContent = 'document.compatMode = ' + document.compatMode;",
      "description": "Modify the code tabs to observe how `Browser Developer Tools & Debugging Workflow` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Browser Developer Tools & Debugging Workflow",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Browser Developer Tools & Debugging Workflow",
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
        "wrongCode": "// Debugging JavaScript-built DOM exclusively using Ctrl+U View Source",
        "whyItFails": "View Source shows raw initial HTML before scripts mutate nodes or CSS applies.",
        "correctedCode": "// Always inspect the Elements & Computed panels in DevTools (F12)"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Browser Developer Tools & Debugging Workflow -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Browser Developer Tools & Debugging Workflow inside the starter workspace.",
          "hints": [
            "Recall the core role of Browser Developer Tools & Debugging Workflow: DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run.",
            "Check the syntax key tokens: Browser Developer Tools & Debugging Workflow.",
            "Begin with: // Run in DevTools Console:",
            "Full working snippet:\n// Run in DevTools Console:\nconsole.log(\"Compat mode:\", document.compatMode);\nconsole.log(\"Selected elements ($0 works in Console)\");"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#compat",
            "description": "Rendered output includes a valid target element for Browser Developer Tools & Debugging Workflow."
          },
          "solutionSnippet": "// Run in DevTools Console:\nconsole.log(\"Compat mode:\", document.compatMode);\nconsole.log(\"Selected elements ($0 works in Console)\");"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Browser Developer Tools & Debugging Workflow and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"compat\">Check compat mode</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#compat",
            "description": "Structure or style constraint verified for Browser Developer Tools & Debugging Workflow."
          },
          "solutionSnippet": "document.getElementById('compat').textContent = 'document.compatMode = ' + document.compatMode;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Browser Developer Tools & Debugging Workflow` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Browser Developer Tools & Debugging Workflow` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#compat",
          "description": "Rendered output includes a valid target element for Browser Developer Tools & Debugging Workflow."
        },
        {
          "kind": "dom-exists",
          "selector": "#compat",
          "description": "Structure or style constraint verified for Browser Developer Tools & Debugging Workflow."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"compat\">Check compat mode</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('compat').textContent = 'document.compatMode = ' + document.compatMode;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Browser Developer Tools & Debugging Workflow and state its primary syntax or role.",
          "modelAnswer": "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run."
        },
        {
          "marks": 5,
          "question": "Explain why Browser Developer Tools & Debugging Workflow exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Debugging layout shifts, failing fetches, or storage bugs without DevTools wastes hours guessing. Example: `// Run in DevTools Console:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Browser Developer Tools & Debugging Workflow` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Browser Developer Tools & Debugging Workflow in one sentence?",
          "answer": "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run."
        },
        {
          "question": "What common bug happens with Browser Developer Tools & Debugging Workflow and how do you fix it?",
          "answer": "View Source shows raw initial HTML before scripts mutate nodes or CSS applies."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run.",
        "Why: Debugging layout shifts, failing fetches, or storage bugs without DevTools wastes hours guessing.",
        "Watch out: View Source shows raw initial HTML before scripts mutate nodes or CSS applies."
      ],
      "keySyntax": [
        "// Run in DevTools Console:",
        "console.log(\"Compat mode:\", document.compatMode);",
        "console.log(\"Selected elements ($0 works in Console)\");"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Browser Developer Tools & Debugging Workflow.",
          "answer": "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run."
        },
        {
          "prompt": "Fix this mistake: `// Debugging JavaScript-built DOM exclusively using Ctrl+U View Source`",
          "answer": "// Always inspect the Elements & Computed panels in DevTools (F12)"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Browser Developer Tools & Debugging Workflow`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—ofte",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run. (Debugging layout shifts, failing fetches, or storage bugs without DevTools wastes hours guessing.)"
    }
  },
  {
    "id": "m01-l11",
    "moduleId": "m01",
    "order": 11,
    "title": "VS Code, Live Server, File Extensions & Paths",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l10"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "vs"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Web projects are organized into clean folders with distinct extensions (`.html`, `.css`, `.js`, `.svg`) connected via relative or root-relative paths.",
    "definition": "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root.",
    "whyItExists": "Root-relative `/style.css` breaks when opening files via `file://`, which is why serving over HTTP via Live Server or `python3 -m http.server` matters.",
    "syntax": {
      "code": "<!-- Project: my-website/index.html linking css/ and js/ -->\n<link rel=\"stylesheet\" href=\"css/style.css\">\n<img src=\"images/logo.svg\" alt=\"Site Logo\">\n<script src=\"js/script.js\" defer></script>",
      "language": "html",
      "highlights": [
        "VS Code, Live Server, File Extensions & Paths"
      ]
    },
    "lineByLine": [
      {
        "line": "<!-- Project: my-website/index.html linking css/ and js/ -->",
        "explanation": "Executes or declares `<!-- Project: my-website/index.html linking css/ and` as part of `VS Code, Live Server, File Extensions & Paths`."
      },
      {
        "line": "<link rel=\"stylesheet\" href=\"css/style.css\">",
        "explanation": "Executes or declares `<link rel=\"stylesheet\" href=\"css/style.css\">` as part of `VS Code, Live Server, File Extensions & Paths`."
      },
      {
        "line": "<img src=\"images/logo.svg\" alt=\"Site Logo\">",
        "explanation": "Executes or declares `<img src=\"images/logo.svg\" alt=\"Site Logo\">` as part of `VS Code, Live Server, File Extensions & Paths`."
      },
      {
        "line": "<script src=\"js/script.js\" defer></script>",
        "explanation": "Executes or declares `<script src=\"js/script.js\" defer></script>` as part of `VS Code, Live Server, File Extensions & Paths`."
      }
    ],
    "whenAndWhere": [
      "Use VS Code, Live Server, File Extensions & Paths when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing VS Code, Live Server, File Extensions & Paths for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `VS Code, Live Server, File Extensions & Paths` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<nav class=\"site-nav\">\n  <a href=\"index.html\">Home</a> · <a href=\"about.html\">About</a> · <a href=\"contact.html\">Contact</a>\n</nav>\n<p>Linked css/style.css + js/script.js cleanly.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `VS Code, Live Server, File Extensions & Paths` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "VS Code, Live Server, File Extensions & Paths",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built VS Code, Live Server, File Extensions & Paths",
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
        "wrongCode": "<link rel=\"stylesheet\" href=\"C:\\Users\\LENOVO\\Desktop\\style.css\">",
        "whyItFails": "Local disk filesystem paths fail completely when hosted on a server or opened on another device.",
        "correctedCode": "<link rel=\"stylesheet\" href=\"css/style.css\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: VS Code, Live Server, File Extensions & Paths -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for VS Code, Live Server, File Extensions & Paths inside the starter workspace.",
          "hints": [
            "Recall the core role of VS Code, Live Server, File Extensions & Paths: Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root.",
            "Check the syntax key tokens: VS Code, Live Server, File Extensions & Paths.",
            "Begin with: <!-- Project: my-website/index.html linking css/ and js/ -->",
            "Full working snippet:\n<!-- Project: my-website/index.html linking css/ and js/ -->\n<link rel=\"stylesheet\" href=\"css/style.css\">\n<img src=\"images/logo.svg\" alt=\"Site Logo\">\n<script src=\"js/script.js\" defer></script>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "nav",
            "description": "Rendered output includes a valid target element for VS Code, Live Server, File Extensions & Paths."
          },
          "solutionSnippet": "<!-- Project: my-website/index.html linking css/ and js/ -->\n<link rel=\"stylesheet\" href=\"css/style.css\">\n<img src=\"images/logo.svg\" alt=\"Site Logo\">\n<script src=\"js/script.js\" defer></script>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for VS Code, Live Server, File Extensions & Paths and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<nav class=\"site-nav\">\n  <a href=\"index.html\">Home</a> · <a href=\"about.html\">About</a> · <a href=\"contact.html\">Contact</a>\n</nav>\n<p>Linked css/style.css + js/script.js cleanly.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "nav",
            "description": "Structure or style constraint verified for VS Code, Live Server, File Extensions & Paths."
          },
          "solutionSnippet": "<nav class=\"site-nav\">\n  <a href=\"index.html\">Home</a> · <a href=\"about.html\">About</a> · <a href=\"contact.html\">Contact</a>\n</nav>\n<p>Linked css/style.css + js/script.js cleanly.</p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `VS Code, Live Server, File Extensions & Paths` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `VS Code, Live Server, File Extensions & Paths` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "nav",
          "description": "Rendered output includes a valid target element for VS Code, Live Server, File Extensions & Paths."
        },
        {
          "kind": "dom-exists",
          "selector": "nav",
          "description": "Structure or style constraint verified for VS Code, Live Server, File Extensions & Paths."
        }
      ],
      "sampleSolution": {
        "html": "<nav class=\"site-nav\">\n  <a href=\"index.html\">Home</a> · <a href=\"about.html\">About</a> · <a href=\"contact.html\">Contact</a>\n</nav>\n<p>Linked css/style.css + js/script.js cleanly.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define VS Code, Live Server, File Extensions & Paths and state its primary syntax or role.",
          "modelAnswer": "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root."
        },
        {
          "marks": 5,
          "question": "Explain why VS Code, Live Server, File Extensions & Paths exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Root-relative `/style.css` breaks when opening files via `file://`, which is why serving over HTTP via Live Server or `python3 -m http.server` matters. Example: `<!-- Project: my-website/index.html linking css/ and js/ -->`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `VS Code, Live Server, File Extensions & Paths` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is VS Code, Live Server, File Extensions & Paths in one sentence?",
          "answer": "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root."
        },
        {
          "question": "What common bug happens with VS Code, Live Server, File Extensions & Paths and how do you fix it?",
          "answer": "Local disk filesystem paths fail completely when hosted on a server or opened on another device."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root.",
        "Why: Root-relative `/style.css` breaks when opening files via `file://`, which is why serving over HTTP via Live Server or `python3 -m http.server` matters.",
        "Watch out: Local disk filesystem paths fail completely when hosted on a server or opened on another device."
      ],
      "keySyntax": [
        "<!-- Project: my-website/index.html linking css/ and js/ -->",
        "<link rel=\"stylesheet\" href=\"css/style.css\">",
        "<img src=\"images/logo.svg\" alt=\"Site Logo\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of VS Code, Live Server, File Extensions & Paths.",
          "answer": "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root."
        },
        {
          "prompt": "Fix this mistake: `<link rel=\"stylesheet\" href=\"C:\\Users\\LENOVO\\Desktop\\style.css\">`",
          "answer": "<link rel=\"stylesheet\" href=\"css/style.css\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `VS Code, Live Server, File Extensions & Paths`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative "
      ],
      "correctIndex": 3,
      "explanation": "Correct: Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root. (Root-relative `/style.css` breaks when opening files via `file://`, which is why serving over HTTP via Live Server or `python3 -m http.server` matters.)"
    }
  },
  {
    "id": "m01-l12",
    "moduleId": "m01",
    "order": 12,
    "title": "Project Organization & Basic Git Workflow",
    "subject": "web",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m01-l11"
    ],
    "bookRef": {
      "chapters": [
        1,
        65
      ],
      "pages": "7-15"
    },
    "tags": [
      "web",
      "project"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A scalable static or dynamic website separates HTML pages at root, stylesheets in `css/`, scripts in `js/`, and media in `images/` or `assets/`, tracked safely in Git.",
    "definition": "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback.",
    "whyItExists": "Separating assets prevents path collisions, simplifies deployment builds, and keeps `.env` / `node_modules` out of version control.",
    "syntax": {
      "code": "my-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js\n  images/\n  assets/\n\n$ git init && git add index.html css/ js/ && git commit -m \"Initial site structure\"",
      "language": "bash",
      "highlights": [
        "Project Organization & Basic Git Workflow"
      ]
    },
    "lineByLine": [
      {
        "line": "my-website/",
        "explanation": "Executes or declares `my-website/` as part of `Project Organization & Basic Git Workflow`."
      },
      {
        "line": "index.html",
        "explanation": "Executes or declares `index.html` as part of `Project Organization & Basic Git Workflow`."
      },
      {
        "line": "about.html",
        "explanation": "Executes or declares `about.html` as part of `Project Organization & Basic Git Workflow`."
      },
      {
        "line": "contact.html",
        "explanation": "Executes or declares `contact.html` as part of `Project Organization & Basic Git Workflow`."
      },
      {
        "line": "css/style.css",
        "explanation": "Executes or declares `css/style.css` as part of `Project Organization & Basic Git Workflow`."
      },
      {
        "line": "js/script.js",
        "explanation": "Executes or declares `js/script.js` as part of `Project Organization & Basic Git Workflow`."
      }
    ],
    "whenAndWhere": [
      "Use Project Organization & Basic Git Workflow when implementing standard WEB structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Project Organization & Basic Git Workflow for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Project Organization & Basic Git Workflow` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>my-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Project Organization & Basic Git Workflow` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Project Organization & Basic Git Workflow",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Project Organization & Basic Git Workflow",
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
        "wrongCode": "$ git add .   # without a .gitignore file",
        "whyItFails": "Commits `.env` secrets, OS junk, and huge `node_modules` folders permanently into Git history.",
        "correctedCode": "Create .gitignore first (node_modules/, .env.local), then inspect with git status && git diff --cached."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Project Organization & Basic Git Workflow -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Project Organization & Basic Git Workflow inside the starter workspace.",
          "hints": [
            "Recall the core role of Project Organization & Basic Git Workflow: Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback.",
            "Check the syntax key tokens: Project Organization & Basic Git Workflow.",
            "Begin with: my-website/",
            "Full working snippet:\nmy-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js\n  images/\n  assets/\n\n$ git init && git add index.html css/ js/ && git commit -m \"Initial site structure\""
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for Project Organization & Basic Git Workflow."
          },
          "solutionSnippet": "my-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js\n  images/\n  assets/\n\n$ git init && git add index.html css/ js/ && git commit -m \"Initial site structure\""
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Project Organization & Basic Git Workflow and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>my-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for Project Organization & Basic Git Workflow."
          },
          "solutionSnippet": ""
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Project Organization & Basic Git Workflow` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Project Organization & Basic Git Workflow` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for Project Organization & Basic Git Workflow."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for Project Organization & Basic Git Workflow."
        }
      ],
      "sampleSolution": {
        "html": "<pre>my-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Project Organization & Basic Git Workflow and state its primary syntax or role.",
          "modelAnswer": "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback."
        },
        {
          "marks": 5,
          "question": "Explain why Project Organization & Basic Git Workflow exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Separating assets prevents path collisions, simplifies deployment builds, and keeps `.env` / `node_modules` out of version control. Example: `my-website/`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Project Organization & Basic Git Workflow` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Project Organization & Basic Git Workflow in one sentence?",
          "answer": "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback."
        },
        {
          "question": "What common bug happens with Project Organization & Basic Git Workflow and how do you fix it?",
          "answer": "Commits `.env` secrets, OS junk, and huge `node_modules` folders permanently into Git history."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback.",
        "Why: Separating assets prevents path collisions, simplifies deployment builds, and keeps `.env` / `node_modules` out of version control.",
        "Watch out: Commits `.env` secrets, OS junk, and huge `node_modules` folders permanently into Git history."
      ],
      "keySyntax": [
        "my-website/",
        "index.html",
        "about.html"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Project Organization & Basic Git Workflow.",
          "answer": "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback."
        },
        {
          "prompt": "Fix this mistake: `$ git add .   # without a .gitignore file`",
          "answer": "Create .gitignore first (node_modules/, .env.local), then inspect with git status && git diff --cached."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Project Organization & Basic Git Workflow`?",
      "options": [
        "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `i",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback. (Separating assets prevents path collisions, simplifies deployment builds, and keeps `.env` / `node_modules` out of version control.)"
    }
  }
];
