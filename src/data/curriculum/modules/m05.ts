import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m05-l01",
    "moduleId": "m05",
    "order": 1,
    "title": "Form Structure, `action`, `method`, `name` & `value`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "form"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`<form>` collects user inputs and transmits them to an endpoint using HTTP `GET` or `POST`.",
    "definition": "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted.",
    "whyItExists": "Using `id` without `name` styles labels nicely—yet sends zero data to the server.",
    "syntax": {
      "code": "<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>",
      "language": "html",
      "highlights": [
        "Form Structure, `action`, `method`, `name` & `value`"
      ]
    },
    "lineByLine": [
      {
        "line": "<form action=\"/enroll\" method=\"POST\">",
        "explanation": "Executes or declares `<form action=\"/enroll\" method=\"POST\">` as part of `Form Structure, `action`, `method`, `name` & `value``."
      },
      {
        "line": "<label for=\"roll\">Roll No</label>",
        "explanation": "Executes or declares `<label for=\"roll\">Roll No</label>` as part of `Form Structure, `action`, `method`, `name` & `value``."
      },
      {
        "line": "<input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">",
        "explanation": "Executes or declares `<input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">` as part of `Form Structure, `action`, `method`, `name` & `value``."
      },
      {
        "line": "<button type=\"submit\">Submit</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Submit</button>` as part of `Form Structure, `action`, `method`, `name` & `value``."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Form Structure, `action`, `method`, `name` & `value``."
      }
    ],
    "whenAndWhere": [
      "Use Form Structure, `action`, `method`, `name` & `value` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Form Structure, `action`, `method`, `name` & `value` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Form Structure, `action`, `method`, `name` & `value`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Form Structure, `action`, `method`, `name` & `value`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Form Structure, `action`, `method`, `name` & `value`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Form Structure, `action`, `method`, `name` & `value`",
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
        "wrongCode": "<form><input id=\"email\" type=\"email\"><button>Send</button></form>",
        "whyItFails": "Missing `name` attribute prevents the input's value from appearing in FormData or POST body.",
        "correctedCode": "<form method=\"POST\"><input id=\"email\" name=\"email\" type=\"email\"><button type=\"submit\">Send</button></form>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Form Structure, `action`, `method`, `name` & `value` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Form Structure, `action`, `method`, `name` & `value` inside the starter workspace.",
          "hints": [
            "Recall the core role of Form Structure, `action`, `method`, `name` & `value`: `<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted.",
            "Check the syntax key tokens: Form Structure, `action`, `method`, `name` & `value`.",
            "Begin with: <form action=\"/enroll\" method=\"POST\">",
            "Full working snippet:\n<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form input[name]",
            "description": "Rendered output includes a valid target element for Form Structure, `action`, `method`, `name` & `value`."
          },
          "solutionSnippet": "<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Form Structure, `action`, `method`, `name` & `value` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form input[name]",
            "description": "Structure or style constraint verified for Form Structure, `action`, `method`, `name` & `value`."
          },
          "solutionSnippet": "<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Form Structure, `action`, `method`, `name` & `value`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Form Structure, `action`, `method`, `name` & `value`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "form input[name]",
          "description": "Rendered output includes a valid target element for Form Structure, `action`, `method`, `name` & `value`."
        },
        {
          "kind": "dom-exists",
          "selector": "form input[name]",
          "description": "Structure or style constraint verified for Form Structure, `action`, `method`, `name` & `value`."
        }
      ],
      "sampleSolution": {
        "html": "<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Form Structure, `action`, `method`, `name` & `value` and state its primary syntax or role.",
          "modelAnswer": "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted."
        },
        {
          "marks": 5,
          "question": "Explain why Form Structure, `action`, `method`, `name` & `value` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `id` without `name` styles labels nicely—yet sends zero data to the server. Example: `<form action=\"/enroll\" method=\"POST\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Form Structure, `action`, `method`, `name` & `value`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Form Structure, `action`, `method`, `name` & `value` in one sentence?",
          "answer": "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted."
        },
        {
          "question": "What common bug happens with Form Structure, `action`, `method`, `name` & `value` and how do you fix it?",
          "answer": "Missing `name` attribute prevents the input's value from appearing in FormData or POST body."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted.",
        "Why: Using `id` without `name` styles labels nicely—yet sends zero data to the server.",
        "Watch out: Missing `name` attribute prevents the input's value from appearing in FormData or POST body."
      ],
      "keySyntax": [
        "<form action=\"/enroll\" method=\"POST\">",
        "<label for=\"roll\">Roll No</label>",
        "<input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Form Structure, `action`, `method`, `name` & `value`.",
          "answer": "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted."
        },
        {
          "prompt": "Fix this mistake: `<form><input id=\"email\" type=\"email\"><button>Send</button></form>`",
          "answer": "<form method=\"POST\"><input id=\"email\" name=\"email\" type=\"email\"><button type=\"submit\">Send</button></form>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Form Structure, `action`, `method`, `name` & `value``?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted. (Using `id` without `name` styles labels nicely—yet sends zero data to the server.)"
    },
    "labId": "lab-form-builder"
  },
  {
    "id": "m05-l02",
    "moduleId": "m05",
    "order": 2,
    "title": "GET vs POST & Request Encoding (`enctype`)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l01"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "get"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Knowing exactly how `GET` and `POST` carry bytes over HTTP prevents leaking passwords into URLs and breaking file uploads.",
    "definition": "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`.",
    "whyItExists": "Passwords, tokens, and files must always use `POST` (`multipart/form-data` for files).",
    "syntax": {
      "code": "<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>",
      "language": "html",
      "highlights": [
        "GET vs POST & Request Encoding (`enctype`)"
      ]
    },
    "lineByLine": [
      {
        "line": "<form action=\"/search\" method=\"GET\">",
        "explanation": "Executes or declares `<form action=\"/search\" method=\"GET\">` as part of `GET vs POST & Request Encoding (`enctype`)`."
      },
      {
        "line": "<label for=\"q\">Search</label>",
        "explanation": "Executes or declares `<label for=\"q\">Search</label>` as part of `GET vs POST & Request Encoding (`enctype`)`."
      },
      {
        "line": "<input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">",
        "explanation": "Executes or declares `<input id=\"q\" name=\"q\" type=\"search\" placeholder=\"fl` as part of `GET vs POST & Request Encoding (`enctype`)`."
      },
      {
        "line": "<button type=\"submit\">Search</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Search</button>` as part of `GET vs POST & Request Encoding (`enctype`)`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `GET vs POST & Request Encoding (`enctype`)`."
      }
    ],
    "whenAndWhere": [
      "Use GET vs POST & Request Encoding (`enctype`) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing GET vs POST & Request Encoding (`enctype`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `GET vs POST & Request Encoding (`enctype`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `GET vs POST & Request Encoding (`enctype`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "GET vs POST & Request Encoding (`enctype`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built GET vs POST & Request Encoding (`enctype`)",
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
        "wrongCode": "<form action=\"/login\" method=\"GET\"><input type=\"password\" name=\"pw\"></form>",
        "whyItFails": "Places plaintext password right into browser URL bar, history, proxy logs, and `Referer` headers.",
        "correctedCode": "<form action=\"/login\" method=\"POST\"><input type=\"password\" name=\"pw\"></form>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: GET vs POST & Request Encoding (`enctype`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for GET vs POST & Request Encoding (`enctype`) inside the starter workspace.",
          "hints": [
            "Recall the core role of GET vs POST & Request Encoding (`enctype`): `GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`.",
            "Check the syntax key tokens: GET vs POST & Request Encoding (`enctype`).",
            "Begin with: <form action=\"/search\" method=\"GET\">",
            "Full working snippet:\n<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form[method='GET']",
            "description": "Rendered output includes a valid target element for GET vs POST & Request Encoding (`enctype`)."
          },
          "solutionSnippet": "<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for GET vs POST & Request Encoding (`enctype`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form[method='GET']",
            "description": "Structure or style constraint verified for GET vs POST & Request Encoding (`enctype`)."
          },
          "solutionSnippet": "<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `GET vs POST & Request Encoding (`enctype`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `GET vs POST & Request Encoding (`enctype`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "form[method='GET']",
          "description": "Rendered output includes a valid target element for GET vs POST & Request Encoding (`enctype`)."
        },
        {
          "kind": "dom-exists",
          "selector": "form[method='GET']",
          "description": "Structure or style constraint verified for GET vs POST & Request Encoding (`enctype`)."
        }
      ],
      "sampleSolution": {
        "html": "<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define GET vs POST & Request Encoding (`enctype`) and state its primary syntax or role.",
          "modelAnswer": "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`."
        },
        {
          "marks": 5,
          "question": "Explain why GET vs POST & Request Encoding (`enctype`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Passwords, tokens, and files must always use `POST` (`multipart/form-data` for files). Example: `<form action=\"/search\" method=\"GET\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `GET vs POST & Request Encoding (`enctype`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is GET vs POST & Request Encoding (`enctype`) in one sentence?",
          "answer": "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`."
        },
        {
          "question": "What common bug happens with GET vs POST & Request Encoding (`enctype`) and how do you fix it?",
          "answer": "Places plaintext password right into browser URL bar, history, proxy logs, and `Referer` headers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`.",
        "Why: Passwords, tokens, and files must always use `POST` (`multipart/form-data` for files).",
        "Watch out: Places plaintext password right into browser URL bar, history, proxy logs, and `Referer` headers."
      ],
      "keySyntax": [
        "<form action=\"/search\" method=\"GET\">",
        "<label for=\"q\">Search</label>",
        "<input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of GET vs POST & Request Encoding (`enctype`).",
          "answer": "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`."
        },
        {
          "prompt": "Fix this mistake: `<form action=\"/login\" method=\"GET\"><input type=\"password\" name=\"pw\"></form>`",
          "answer": "<form action=\"/login\" method=\"POST\"><input type=\"password\" name=\"pw\"></form>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `GET vs POST & Request Encoding (`enctype`)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history)",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`. (Passwords, tokens, and files must always use `POST` (`multipart/form-data` for files).)"
    },
    "labId": "lab-form-builder"
  },
  {
    "id": "m05-l03",
    "moduleId": "m05",
    "order": 3,
    "title": "Accessible Labels, `<fieldset>` & `<legend>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l02"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "accessible"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A placeholder vanishes as soon as typing begins and isn't an accessible name; every control needs an explicit `<label>`.",
    "definition": "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios.",
    "whyItExists": "Clicking the label text focuses inputs or toggles checkboxes automatically.",
    "syntax": {
      "code": "<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>",
      "language": "html",
      "highlights": [
        "Accessible Labels, `<fieldset>` & `<legend>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<fieldset>",
        "explanation": "Executes or declares `<fieldset>` as part of `Accessible Labels, `<fieldset>` & `<legend>``."
      },
      {
        "line": "<legend>Exam Track</legend>",
        "explanation": "Executes or declares `<legend>Exam Track</legend>` as part of `Accessible Labels, `<fieldset>` & `<legend>``."
      },
      {
        "line": "<label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>",
        "explanation": "Executes or declares `<label><input type=\"radio\" name=\"track\" value=\"mid\" ` as part of `Accessible Labels, `<fieldset>` & `<legend>``."
      },
      {
        "line": "<label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>",
        "explanation": "Executes or declares `<label><input type=\"radio\" name=\"track\" value=\"end\">` as part of `Accessible Labels, `<fieldset>` & `<legend>``."
      },
      {
        "line": "</fieldset>",
        "explanation": "Executes or declares `</fieldset>` as part of `Accessible Labels, `<fieldset>` & `<legend>``."
      }
    ],
    "whenAndWhere": [
      "Use Accessible Labels, `<fieldset>` & `<legend>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Accessible Labels, `<fieldset>` & `<legend>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Accessible Labels, `<fieldset>` & `<legend>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Accessible Labels, `<fieldset>` & `<legend>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Accessible Labels, `<fieldset>` & `<legend>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Accessible Labels, `<fieldset>` & `<legend>`",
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
        "wrongCode": "<span>Email:</span> <input type=\"text\" placeholder=\"Email\">",
        "whyItFails": "Screen readers cannot associate the span with the input and placeholders fail contrast rules.",
        "correctedCode": "<label for=\"em\">Email</label><input id=\"em\" name=\"email\" type=\"email\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Accessible Labels, `<fieldset>` & `<legend>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Accessible Labels, `<fieldset>` & `<legend>` inside the starter workspace.",
          "hints": [
            "Recall the core role of Accessible Labels, `<fieldset>` & `<legend>`: `<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios.",
            "Check the syntax key tokens: Accessible Labels, `<fieldset>` & `<legend>`.",
            "Begin with: <fieldset>",
            "Full working snippet:\n<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "fieldset legend",
            "description": "Rendered output includes a valid target element for Accessible Labels, `<fieldset>` & `<legend>`."
          },
          "solutionSnippet": "<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Accessible Labels, `<fieldset>` & `<legend>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "label input[type='radio']",
            "description": "Structure or style constraint verified for Accessible Labels, `<fieldset>` & `<legend>`."
          },
          "solutionSnippet": "<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Accessible Labels, `<fieldset>` & `<legend>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Accessible Labels, `<fieldset>` & `<legend>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "fieldset legend",
          "description": "Rendered output includes a valid target element for Accessible Labels, `<fieldset>` & `<legend>`."
        },
        {
          "kind": "dom-exists",
          "selector": "label input[type='radio']",
          "description": "Structure or style constraint verified for Accessible Labels, `<fieldset>` & `<legend>`."
        }
      ],
      "sampleSolution": {
        "html": "<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Accessible Labels, `<fieldset>` & `<legend>` and state its primary syntax or role.",
          "modelAnswer": "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios."
        },
        {
          "marks": 5,
          "question": "Explain why Accessible Labels, `<fieldset>` & `<legend>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Clicking the label text focuses inputs or toggles checkboxes automatically. Example: `<fieldset>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Accessible Labels, `<fieldset>` & `<legend>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Accessible Labels, `<fieldset>` & `<legend>` in one sentence?",
          "answer": "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios."
        },
        {
          "question": "What common bug happens with Accessible Labels, `<fieldset>` & `<legend>` and how do you fix it?",
          "answer": "Screen readers cannot associate the span with the input and placeholders fail contrast rules."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios.",
        "Why: Clicking the label text focuses inputs or toggles checkboxes automatically.",
        "Watch out: Screen readers cannot associate the span with the input and placeholders fail contrast rules."
      ],
      "keySyntax": [
        "<fieldset>",
        "<legend>Exam Track</legend>",
        "<label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Accessible Labels, `<fieldset>` & `<legend>`.",
          "answer": "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios."
        },
        {
          "prompt": "Fix this mistake: `<span>Email:</span> <input type=\"text\" placeholder=\"Email\">`",
          "answer": "<label for=\"em\">Email</label><input id=\"em\" name=\"email\" type=\"email\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Accessible Labels, `<fieldset>` & `<legend>``?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios. (Clicking the label text focuses inputs or toggles checkboxes automatically.)"
    }
  },
  {
    "id": "m05-l04",
    "moduleId": "m05",
    "order": 4,
    "title": "Text, Password, Email, URL, Search, Tel & Number Inputs",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l03"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "text,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Choosing specific HTML5 `type` values triggers mobile virtual keyboards (`@`, numeric keypad) and native syntax checks automatically.",
    "definition": "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish.",
    "whyItExists": "Using `type=\"email\"` prevents malformed emails on submit and offers `@` on mobile phones.",
    "syntax": {
      "code": "<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>",
      "language": "html",
      "highlights": [
        "Text, Password, Email, URL, Search, Tel & Number Inputs"
      ]
    },
    "lineByLine": [
      {
        "line": "<form style=\"display:grid;gap:8px;max-width:320px\">",
        "explanation": "Executes or declares `<form style=\"display:grid;gap:8px;max-width:320px\">` as part of `Text, Password, Email, URL, Search, Tel & Number Inputs`."
      },
      {
        "line": "<label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>",
        "explanation": "Executes or declares `<label>Email <input type=\"email\" name=\"email\" autoco` as part of `Text, Password, Email, URL, Search, Tel & Number Inputs`."
      },
      {
        "line": "<label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>",
        "explanation": "Executes or declares `<label>Password <input type=\"password\" name=\"pw\" aut` as part of `Text, Password, Email, URL, Search, Tel & Number Inputs`."
      },
      {
        "line": "<label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>",
        "explanation": "Executes or declares `<label>Phone <input type=\"tel\" name=\"phone\" inputmod` as part of `Text, Password, Email, URL, Search, Tel & Number Inputs`."
      },
      {
        "line": "<label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>",
        "explanation": "Executes or declares `<label>Credits <input type=\"number\" name=\"credits\" m` as part of `Text, Password, Email, URL, Search, Tel & Number Inputs`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Text, Password, Email, URL, Search, Tel & Number Inputs`."
      }
    ],
    "whenAndWhere": [
      "Use Text, Password, Email, URL, Search, Tel & Number Inputs when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Text, Password, Email, URL, Search, Tel & Number Inputs for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Text, Password, Email, URL, Search, Tel & Number Inputs` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Text, Password, Email, URL, Search, Tel & Number Inputs` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Text, Password, Email, URL, Search, Tel & Number Inputs",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Text, Password, Email, URL, Search, Tel & Number Inputs",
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
        "wrongCode": "<input type=\"text\" name=\"password\">",
        "whyItFails": "Exposes typed passwords visibly on screen and misses password manager autofill cues.",
        "correctedCode": "<input type=\"password\" name=\"password\" autocomplete=\"current-password\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Text, Password, Email, URL, Search, Tel & Number Inputs -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Text, Password, Email, URL, Search, Tel & Number Inputs inside the starter workspace.",
          "hints": [
            "Recall the core role of Text, Password, Email, URL, Search, Tel & Number Inputs: Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish.",
            "Check the syntax key tokens: Text, Password, Email, URL, Search, Tel & Number Inputs.",
            "Begin with: <form style=\"display:grid;gap:8px;max-width:320px\">",
            "Full working snippet:\n<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[type='email']",
            "description": "Rendered output includes a valid target element for Text, Password, Email, URL, Search, Tel & Number Inputs."
          },
          "solutionSnippet": "<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Text, Password, Email, URL, Search, Tel & Number Inputs and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[type='password']",
            "description": "Structure or style constraint verified for Text, Password, Email, URL, Search, Tel & Number Inputs."
          },
          "solutionSnippet": "<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Text, Password, Email, URL, Search, Tel & Number Inputs` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Text, Password, Email, URL, Search, Tel & Number Inputs` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input[type='email']",
          "description": "Rendered output includes a valid target element for Text, Password, Email, URL, Search, Tel & Number Inputs."
        },
        {
          "kind": "dom-exists",
          "selector": "input[type='password']",
          "description": "Structure or style constraint verified for Text, Password, Email, URL, Search, Tel & Number Inputs."
        }
      ],
      "sampleSolution": {
        "html": "<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Text, Password, Email, URL, Search, Tel & Number Inputs and state its primary syntax or role.",
          "modelAnswer": "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish."
        },
        {
          "marks": 5,
          "question": "Explain why Text, Password, Email, URL, Search, Tel & Number Inputs exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `type=\"email\"` prevents malformed emails on submit and offers `@` on mobile phones. Example: `<form style=\"display:grid;gap:8px;max-width:320px\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Text, Password, Email, URL, Search, Tel & Number Inputs` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Text, Password, Email, URL, Search, Tel & Number Inputs in one sentence?",
          "answer": "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish."
        },
        {
          "question": "What common bug happens with Text, Password, Email, URL, Search, Tel & Number Inputs and how do you fix it?",
          "answer": "Exposes typed passwords visibly on screen and misses password manager autofill cues."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish.",
        "Why: Using `type=\"email\"` prevents malformed emails on submit and offers `@` on mobile phones.",
        "Watch out: Exposes typed passwords visibly on screen and misses password manager autofill cues."
      ],
      "keySyntax": [
        "<form style=\"display:grid;gap:8px;max-width:320px\">",
        "<label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>",
        "<label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Text, Password, Email, URL, Search, Tel & Number Inputs.",
          "answer": "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish."
        },
        {
          "prompt": "Fix this mistake: `<input type=\"text\" name=\"password\">`",
          "answer": "<input type=\"password\" name=\"password\" autocomplete=\"current-password\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Text, Password, Email, URL, Search, Tel & Number Inputs`?",
      "options": [
        "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and bu",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish. (Using `type=\"email\"` prevents malformed emails on submit and offers `@` on mobile phones.)"
    }
  },
  {
    "id": "m05-l05",
    "moduleId": "m05",
    "order": 5,
    "title": "Checkboxes & Radio Buttons (`checked`, Grouping)",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l04"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "checkboxes"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Use checkboxes when users can pick zero or many options, and radio buttons with a shared `name` for mutually exclusive choices.",
    "definition": "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans.",
    "whyItExists": "Giving radio buttons different `name` attributes allows selecting all options at once and prevents unchecking.",
    "syntax": {
      "code": "<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>",
      "language": "html",
      "highlights": [
        "Checkboxes & Radio Buttons (`checked`, Grouping)"
      ]
    },
    "lineByLine": [
      {
        "line": "<form>",
        "explanation": "Executes or declares `<form>` as part of `Checkboxes & Radio Buttons (`checked`, Grouping)`."
      },
      {
        "line": "<label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>",
        "explanation": "Executes or declares `<label><input type=\"checkbox\" name=\"terms\" value=\"ye` as part of `Checkboxes & Radio Buttons (`checked`, Grouping)`."
      },
      {
        "line": "<label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>",
        "explanation": "Executes or declares `<label><input type=\"radio\" name=\"mode\" value=\"lab\" c` as part of `Checkboxes & Radio Buttons (`checked`, Grouping)`."
      },
      {
        "line": "<label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>",
        "explanation": "Executes or declares `<label><input type=\"radio\" name=\"mode\" value=\"theory` as part of `Checkboxes & Radio Buttons (`checked`, Grouping)`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Checkboxes & Radio Buttons (`checked`, Grouping)`."
      }
    ],
    "whenAndWhere": [
      "Use Checkboxes & Radio Buttons (`checked`, Grouping) when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Checkboxes & Radio Buttons (`checked`, Grouping) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Checkboxes & Radio Buttons (`checked`, Grouping)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Checkboxes & Radio Buttons (`checked`, Grouping)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Checkboxes & Radio Buttons (`checked`, Grouping)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Checkboxes & Radio Buttons (`checked`, Grouping)",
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
        "wrongCode": "<input type=\"radio\" name=\"opt1\" value=\"a\"> A\n<input type=\"radio\" name=\"opt2\" value=\"b\"> B",
        "whyItFails": "Mismatched `name` breaks mutual exclusivity.",
        "correctedCode": "<input type=\"radio\" name=\"opt\" value=\"a\"> A\n<input type=\"radio\" name=\"opt\" value=\"b\"> B"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Checkboxes & Radio Buttons (`checked`, Grouping) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Checkboxes & Radio Buttons (`checked`, Grouping) inside the starter workspace.",
          "hints": [
            "Recall the core role of Checkboxes & Radio Buttons (`checked`, Grouping): Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans.",
            "Check the syntax key tokens: Checkboxes & Radio Buttons (`checked`, Grouping).",
            "Begin with: <form>",
            "Full working snippet:\n<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[type='checkbox']",
            "description": "Rendered output includes a valid target element for Checkboxes & Radio Buttons (`checked`, Grouping)."
          },
          "solutionSnippet": "<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Checkboxes & Radio Buttons (`checked`, Grouping) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[type='radio'][name='mode']",
            "description": "Structure or style constraint verified for Checkboxes & Radio Buttons (`checked`, Grouping)."
          },
          "solutionSnippet": "<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Checkboxes & Radio Buttons (`checked`, Grouping)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Checkboxes & Radio Buttons (`checked`, Grouping)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input[type='checkbox']",
          "description": "Rendered output includes a valid target element for Checkboxes & Radio Buttons (`checked`, Grouping)."
        },
        {
          "kind": "dom-exists",
          "selector": "input[type='radio'][name='mode']",
          "description": "Structure or style constraint verified for Checkboxes & Radio Buttons (`checked`, Grouping)."
        }
      ],
      "sampleSolution": {
        "html": "<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Checkboxes & Radio Buttons (`checked`, Grouping) and state its primary syntax or role.",
          "modelAnswer": "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans."
        },
        {
          "marks": 5,
          "question": "Explain why Checkboxes & Radio Buttons (`checked`, Grouping) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Giving radio buttons different `name` attributes allows selecting all options at once and prevents unchecking. Example: `<form>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Checkboxes & Radio Buttons (`checked`, Grouping)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Checkboxes & Radio Buttons (`checked`, Grouping) in one sentence?",
          "answer": "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans."
        },
        {
          "question": "What common bug happens with Checkboxes & Radio Buttons (`checked`, Grouping) and how do you fix it?",
          "answer": "Mismatched `name` breaks mutual exclusivity."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans.",
        "Why: Giving radio buttons different `name` attributes allows selecting all options at once and prevents unchecking.",
        "Watch out: Mismatched `name` breaks mutual exclusivity."
      ],
      "keySyntax": [
        "<form>",
        "<label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>",
        "<label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Checkboxes & Radio Buttons (`checked`, Grouping).",
          "answer": "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans."
        },
        {
          "prompt": "Fix this mistake: `<input type=\"radio\" name=\"opt1\" value=\"a\"> A\n<input type=\"radio\" name=\"opt2\" value=\"b\"> B`",
          "answer": "<input type=\"radio\" name=\"opt\" value=\"a\"> A\n<input type=\"radio\" name=\"opt\" value=\"b\"> B"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Checkboxes & Radio Buttons (`checked`, Grouping)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<inp",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans. (Giving radio buttons different `name` attributes allows selecting all options at once and prevents unchecking.)"
    }
  },
  {
    "id": "m05-l06",
    "moduleId": "m05",
    "order": 6,
    "title": "Date, Time, Color, Range (`<output>`) & Hidden Inputs",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l05"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "date,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Browsers ship native date/time pickers, color palettes, sliders, and hidden metadata controls out of the box.",
    "definition": "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices).",
    "whyItExists": "Native controls support keyboard arrows and localization cleanly without heavy JS datepicker libraries.",
    "syntax": {
      "code": "<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>",
      "language": "html",
      "highlights": [
        "Date, Time, Color, Range (`<output>`) & Hidden Inputs"
      ]
    },
    "lineByLine": [
      {
        "line": "<form oninput=\"scoreOut.value = score.value\">",
        "explanation": "Executes or declares `<form oninput=\"scoreOut.value = score.value\">` as part of `Date, Time, Color, Range (`<output>`) & Hidden Inputs`."
      },
      {
        "line": "<label>Date <input type=\"date\" name=\"examDate\"></label>",
        "explanation": "Executes or declares `<label>Date <input type=\"date\" name=\"examDate\"></lab` as part of `Date, Time, Color, Range (`<output>`) & Hidden Inputs`."
      },
      {
        "line": "<label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>",
        "explanation": "Executes or declares `<label>Accent <input type=\"color\" name=\"accent\" valu` as part of `Date, Time, Color, Range (`<output>`) & Hidden Inputs`."
      },
      {
        "line": "<label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>",
        "explanation": "Executes or declares `<label>Target Score <input id=\"score\" name=\"score\" t` as part of `Date, Time, Color, Range (`<output>`) & Hidden Inputs`."
      },
      {
        "line": "<output name=\"scoreOut\" for=\"score\">80</output>",
        "explanation": "Executes or declares `<output name=\"scoreOut\" for=\"score\">80</output>` as part of `Date, Time, Color, Range (`<output>`) & Hidden Inputs`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Date, Time, Color, Range (`<output>`) & Hidden Inputs`."
      }
    ],
    "whenAndWhere": [
      "Use Date, Time, Color, Range (`<output>`) & Hidden Inputs when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Date, Time, Color, Range (`<output>`) & Hidden Inputs for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Date, Time, Color, Range (`<output>`) & Hidden Inputs` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Date, Time, Color, Range (`<output>`) & Hidden Inputs` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Date, Time, Color, Range (`<output>`) & Hidden Inputs",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Date, Time, Color, Range (`<output>`) & Hidden Inputs",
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
        "wrongCode": "<input type=\"hidden\" name=\"courseFee\" value=\"500\"> <!-- trusted on server! -->",
        "whyItFails": "Hidden inputs are trivially editable in DevTools.",
        "correctedCode": "<!-- Send courseId only; look up official fee on the server -->\n<input type=\"hidden\" name=\"courseId\" value=\"cse106\">"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Date, Time, Color, Range (`<output>`) & Hidden Inputs -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Date, Time, Color, Range (`<output>`) & Hidden Inputs inside the starter workspace.",
          "hints": [
            "Recall the core role of Date, Time, Color, Range (`<output>`) & Hidden Inputs: `date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices).",
            "Check the syntax key tokens: Date, Time, Color, Range (`<output>`) & Hidden Inputs.",
            "Begin with: <form oninput=\"scoreOut.value = score.value\">",
            "Full working snippet:\n<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[type='range']",
            "description": "Rendered output includes a valid target element for Date, Time, Color, Range (`<output>`) & Hidden Inputs."
          },
          "solutionSnippet": "<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Date, Time, Color, Range (`<output>`) & Hidden Inputs and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "output",
            "description": "Structure or style constraint verified for Date, Time, Color, Range (`<output>`) & Hidden Inputs."
          },
          "solutionSnippet": "<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Date, Time, Color, Range (`<output>`) & Hidden Inputs` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Date, Time, Color, Range (`<output>`) & Hidden Inputs` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input[type='range']",
          "description": "Rendered output includes a valid target element for Date, Time, Color, Range (`<output>`) & Hidden Inputs."
        },
        {
          "kind": "dom-exists",
          "selector": "output",
          "description": "Structure or style constraint verified for Date, Time, Color, Range (`<output>`) & Hidden Inputs."
        }
      ],
      "sampleSolution": {
        "html": "<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Date, Time, Color, Range (`<output>`) & Hidden Inputs and state its primary syntax or role.",
          "modelAnswer": "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices)."
        },
        {
          "marks": 5,
          "question": "Explain why Date, Time, Color, Range (`<output>`) & Hidden Inputs exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Native controls support keyboard arrows and localization cleanly without heavy JS datepicker libraries. Example: `<form oninput=\"scoreOut.value = score.value\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Date, Time, Color, Range (`<output>`) & Hidden Inputs` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Date, Time, Color, Range (`<output>`) & Hidden Inputs in one sentence?",
          "answer": "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices)."
        },
        {
          "question": "What common bug happens with Date, Time, Color, Range (`<output>`) & Hidden Inputs and how do you fix it?",
          "answer": "Hidden inputs are trivially editable in DevTools."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices).",
        "Why: Native controls support keyboard arrows and localization cleanly without heavy JS datepicker libraries.",
        "Watch out: Hidden inputs are trivially editable in DevTools."
      ],
      "keySyntax": [
        "<form oninput=\"scoreOut.value = score.value\">",
        "<label>Date <input type=\"date\" name=\"examDate\"></label>",
        "<label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Date, Time, Color, Range (`<output>`) & Hidden Inputs.",
          "answer": "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices)."
        },
        {
          "prompt": "Fix this mistake: `<input type=\"hidden\" name=\"courseFee\" value=\"500\"> <!-- trusted on server! -->`",
          "answer": "<!-- Send courseId only; look up official fee on the server -->\n<input type=\"hidden\" name=\"courseId\" value=\"cse106\">"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Date, Time, Color, Range (`<output>`) & Hidden Inputs`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (pa",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices). (Native controls support keyboard arrows and localization cleanly without heavy JS datepicker libraries.)"
    }
  },
  {
    "id": "m05-l07",
    "moduleId": "m05",
    "order": 7,
    "title": "File Inputs (`<input type=\"file\">`) & Upload Security",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l06"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "file"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Uploading files requires switching `<form enctype>` to `multipart/form-data` and enforcing strict server verification.",
    "definition": "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths.",
    "whyItExists": "Uploading `.html` or `.svg` directly into a served origin executes stored XSS scripts.",
    "syntax": {
      "code": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>",
      "language": "html",
      "highlights": [
        "File Inputs (`<input type=\"file\">`) & Upload Security"
      ]
    },
    "lineByLine": [
      {
        "line": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">",
        "explanation": "Executes or declares `<form action=\"/upload\" method=\"POST\" enctype=\"multip` as part of `File Inputs (`<input type=\"file\">`) & Upload Security`."
      },
      {
        "line": "<label for=\"doc\">Assignment PDF</label>",
        "explanation": "Executes or declares `<label for=\"doc\">Assignment PDF</label>` as part of `File Inputs (`<input type=\"file\">`) & Upload Security`."
      },
      {
        "line": "<input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>",
        "explanation": "Executes or declares `<input id=\"doc\" name=\"doc\" type=\"file\" accept=\"appli` as part of `File Inputs (`<input type=\"file\">`) & Upload Security`."
      },
      {
        "line": "<button type=\"submit\">Upload</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Upload</button>` as part of `File Inputs (`<input type=\"file\">`) & Upload Security`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `File Inputs (`<input type=\"file\">`) & Upload Security`."
      }
    ],
    "whenAndWhere": [
      "Use File Inputs (`<input type=\"file\">`) & Upload Security when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing File Inputs (`<input type=\"file\">`) & Upload Security for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `File Inputs (`<input type=\"file\">`) & Upload Security` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `File Inputs (`<input type=\"file\">`) & Upload Security` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "File Inputs (`<input type=\"file\">`) & Upload Security",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built File Inputs (`<input type=\"file\">`) & Upload Security",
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
        "wrongCode": "<form method=\"POST\"><input type=\"file\" name=\"avatar\"></form>",
        "whyItFails": "Default `application/x-www-form-urlencoded` sends only the filename string, not file bytes.",
        "correctedCode": "<form method=\"POST\" enctype=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"></form>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: File Inputs (`<input type=\"file\">`) & Upload Security -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for File Inputs (`<input type=\"file\">`) & Upload Security inside the starter workspace.",
          "hints": [
            "Recall the core role of File Inputs (`<input type=\"file\">`) & Upload Security: `<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths.",
            "Check the syntax key tokens: File Inputs (`<input type=\"file\">`) & Upload Security.",
            "Begin with: <form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">",
            "Full working snippet:\n<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form[enctype='multipart/form-data']",
            "description": "Rendered output includes a valid target element for File Inputs (`<input type=\"file\">`) & Upload Security."
          },
          "solutionSnippet": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for File Inputs (`<input type=\"file\">`) & Upload Security and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "form[enctype='multipart/form-data']",
            "description": "Structure or style constraint verified for File Inputs (`<input type=\"file\">`) & Upload Security."
          },
          "solutionSnippet": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `File Inputs (`<input type=\"file\">`) & Upload Security` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `File Inputs (`<input type=\"file\">`) & Upload Security` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "form[enctype='multipart/form-data']",
          "description": "Rendered output includes a valid target element for File Inputs (`<input type=\"file\">`) & Upload Security."
        },
        {
          "kind": "dom-exists",
          "selector": "form[enctype='multipart/form-data']",
          "description": "Structure or style constraint verified for File Inputs (`<input type=\"file\">`) & Upload Security."
        }
      ],
      "sampleSolution": {
        "html": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define File Inputs (`<input type=\"file\">`) & Upload Security and state its primary syntax or role.",
          "modelAnswer": "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths."
        },
        {
          "marks": 5,
          "question": "Explain why File Inputs (`<input type=\"file\">`) & Upload Security exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Uploading `.html` or `.svg` directly into a served origin executes stored XSS scripts. Example: `<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `File Inputs (`<input type=\"file\">`) & Upload Security` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is File Inputs (`<input type=\"file\">`) & Upload Security in one sentence?",
          "answer": "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths."
        },
        {
          "question": "What common bug happens with File Inputs (`<input type=\"file\">`) & Upload Security and how do you fix it?",
          "answer": "Default `application/x-www-form-urlencoded` sends only the filename string, not file bytes."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths.",
        "Why: Uploading `.html` or `.svg` directly into a served origin executes stored XSS scripts.",
        "Watch out: Default `application/x-www-form-urlencoded` sends only the filename string, not file bytes."
      ],
      "keySyntax": [
        "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">",
        "<label for=\"doc\">Assignment PDF</label>",
        "<input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of File Inputs (`<input type=\"file\">`) & Upload Security.",
          "answer": "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths."
        },
        {
          "prompt": "Fix this mistake: `<form method=\"POST\"><input type=\"file\" name=\"avatar\"></form>`",
          "answer": "<form method=\"POST\" enctype=\"multipart/form-data\"><input type=\"file\" name=\"avatar\"></form>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `File Inputs (`<input type=\"file\">`) & Upload Security`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate f"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths. (Uploading `.html` or `.svg` directly into a served origin executes stored XSS scripts.)"
    }
  },
  {
    "id": "m05-l08",
    "moduleId": "m05",
    "order": 8,
    "title": "`<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l07"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "`<select>`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Dropdown menus, grouped options, autocomplete suggestions, and multi-line text boxes handle structured choices beyond single lines.",
    "definition": "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose.",
    "whyItExists": "Note `<textarea>` puts default text between opening and closing tags (no `value` attribute in HTML!).",
    "syntax": {
      "code": "<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>",
      "language": "html",
      "highlights": [
        "`<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`"
      ]
    },
    "lineByLine": [
      {
        "line": "<label>Language <select name=\"lang\">",
        "explanation": "Executes or declares `<label>Language <select name=\"lang\">` as part of ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>``."
      },
      {
        "line": "<optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>",
        "explanation": "Executes or declares `<optgroup label=\"Core\"><option value=\"html\">HTML</op` as part of ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>``."
      },
      {
        "line": "</select></label>",
        "explanation": "Executes or declares `</select></label>` as part of ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>``."
      },
      {
        "line": "<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>",
        "explanation": "Executes or declares `<label>Notes <textarea name=\"notes\" rows=\"3\" maxleng` as part of ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>``."
      }
    ],
    "whenAndWhere": [
      "Use `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`",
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
        "wrongCode": "<textarea value=\"Hello\" />",
        "whyItFails": "`<textarea>` is neither a void tag nor does it read initial text from `value`.",
        "correctedCode": "<textarea name=\"msg\" rows=\"3\">Hello</textarea>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` inside the starter workspace.",
          "hints": [
            "Recall the core role of `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`: `<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose.",
            "Check the syntax key tokens: `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`.",
            "Begin with: <label>Language <select name=\"lang\">",
            "Full working snippet:\n<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "select optgroup option",
            "description": "Rendered output includes a valid target element for `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`."
          },
          "solutionSnippet": "<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "textarea",
            "description": "Structure or style constraint verified for `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`."
          },
          "solutionSnippet": "<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "select optgroup option",
          "description": "Rendered output includes a valid target element for `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`."
        },
        {
          "kind": "dom-exists",
          "selector": "textarea",
          "description": "Structure or style constraint verified for `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`."
        }
      ],
      "sampleSolution": {
        "html": "<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` and state its primary syntax or role.",
          "modelAnswer": "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose."
        },
        {
          "marks": 5,
          "question": "Explain why `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Note `<textarea>` puts default text between opening and closing tags (no `value` attribute in HTML!). Example: `<label>Language <select name=\"lang\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` in one sentence?",
          "answer": "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose."
        },
        {
          "question": "What common bug happens with `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>` and how do you fix it?",
          "answer": "`<textarea>` is neither a void tag nor does it read initial text from `value`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose.",
        "Why: Note `<textarea>` puts default text between opening and closing tags (no `value` attribute in HTML!).",
        "Watch out: `<textarea>` is neither a void tag nor does it read initial text from `value`."
      ],
      "keySyntax": [
        "<label>Language <select name=\"lang\">",
        "<optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>",
        "</select></label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`.",
          "answer": "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose."
        },
        {
          "prompt": "Fix this mistake: `<textarea value=\"Hello\" />`",
          "answer": "<textarea name=\"msg\" rows=\"3\">Hello</textarea>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>``?",
      "options": [
        "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions at",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose. (Note `<textarea>` puts default text between opening and closing tags (no `value` attribute in HTML!).)"
    }
  },
  {
    "id": "m05-l09",
    "moduleId": "m05",
    "order": 9,
    "title": "Buttons: `submit`, `reset`, `button` & Disabled vs Readonly",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l08"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "buttons:"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "A `<button>` inside a `<form>` submits the form by default unless explicitly marked `type=\"button\"`!",
    "definition": "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values.",
    "whyItExists": "Omitting `type=\"button\"` on a 'Show Password' toggle inside a login form submits prematurely when clicked.",
    "syntax": {
      "code": "<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>",
      "language": "html",
      "highlights": [
        "Buttons: `submit`, `reset`, `button` & Disabled vs Readonly"
      ]
    },
    "lineByLine": [
      {
        "line": "<form>",
        "explanation": "Executes or declares `<form>` as part of `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`."
      },
      {
        "line": "<input name=\"studentId\" value=\"24CSE01\" readonly>",
        "explanation": "Executes or declares `<input name=\"studentId\" value=\"24CSE01\" readonly>` as part of `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`."
      },
      {
        "line": "<button type=\"button\" id=\"peek\">Show Info</button>",
        "explanation": "Executes or declares `<button type=\"button\" id=\"peek\">Show Info</button>` as part of `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`."
      },
      {
        "line": "<button type=\"reset\">Clear</button>",
        "explanation": "Executes or declares `<button type=\"reset\">Clear</button>` as part of `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`."
      },
      {
        "line": "<button type=\"submit\">Save</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Save</button>` as part of `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`."
      }
    ],
    "whenAndWhere": [
      "Use Buttons: `submit`, `reset`, `button` & Disabled vs Readonly when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Buttons: `submit`, `reset`, `button` & Disabled vs Readonly for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Buttons: `submit`, `reset`, `button` & Disabled vs Readonly",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Buttons: `submit`, `reset`, `button` & Disabled vs Readonly",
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
        "wrongCode": "<form><button>Toggle Preview</button><button>Submit</button></form>",
        "whyItFails": "The first button defaults to `type=\"submit\"`, submitting instead of toggling preview.",
        "correctedCode": "<form><button type=\"button\">Toggle Preview</button><button type=\"submit\">Submit</button></form>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Buttons: `submit`, `reset`, `button` & Disabled vs Readonly -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Buttons: `submit`, `reset`, `button` & Disabled vs Readonly inside the starter workspace.",
          "hints": [
            "Recall the core role of Buttons: `submit`, `reset`, `button` & Disabled vs Readonly: `<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values.",
            "Check the syntax key tokens: Buttons: `submit`, `reset`, `button` & Disabled vs Readonly.",
            "Begin with: <form>",
            "Full working snippet:\n<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button[type='button']",
            "description": "Rendered output includes a valid target element for Buttons: `submit`, `reset`, `button` & Disabled vs Readonly."
          },
          "solutionSnippet": "<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Buttons: `submit`, `reset`, `button` & Disabled vs Readonly and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[readonly]",
            "description": "Structure or style constraint verified for Buttons: `submit`, `reset`, `button` & Disabled vs Readonly."
          },
          "solutionSnippet": "<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button[type='button']",
          "description": "Rendered output includes a valid target element for Buttons: `submit`, `reset`, `button` & Disabled vs Readonly."
        },
        {
          "kind": "dom-exists",
          "selector": "input[readonly]",
          "description": "Structure or style constraint verified for Buttons: `submit`, `reset`, `button` & Disabled vs Readonly."
        }
      ],
      "sampleSolution": {
        "html": "<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Buttons: `submit`, `reset`, `button` & Disabled vs Readonly and state its primary syntax or role.",
          "modelAnswer": "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values."
        },
        {
          "marks": 5,
          "question": "Explain why Buttons: `submit`, `reset`, `button` & Disabled vs Readonly exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitting `type=\"button\"` on a 'Show Password' toggle inside a login form submits prematurely when clicked. Example: `<form>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Buttons: `submit`, `reset`, `button` & Disabled vs Readonly in one sentence?",
          "answer": "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values."
        },
        {
          "question": "What common bug happens with Buttons: `submit`, `reset`, `button` & Disabled vs Readonly and how do you fix it?",
          "answer": "The first button defaults to `type=\"submit\"`, submitting instead of toggling preview."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values.",
        "Why: Omitting `type=\"button\"` on a 'Show Password' toggle inside a login form submits prematurely when clicked.",
        "Watch out: The first button defaults to `type=\"submit\"`, submitting instead of toggling preview."
      ],
      "keySyntax": [
        "<form>",
        "<input name=\"studentId\" value=\"24CSE01\" readonly>",
        "<button type=\"button\" id=\"peek\">Show Info</button>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Buttons: `submit`, `reset`, `button` & Disabled vs Readonly.",
          "answer": "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values."
        },
        {
          "prompt": "Fix this mistake: `<form><button>Toggle Preview</button><button>Submit</button></form>`",
          "answer": "<form><button type=\"button\">Toggle Preview</button><button type=\"submit\">Submit</button></form>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Buttons: `submit`, `reset`, `button` & Disabled vs Readonly`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from subm",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values. (Omitting `type=\"button\"` on a 'Show Password' toggle inside a login form submits prematurely when clicked.)"
    }
  },
  {
    "id": "m05-l10",
    "moduleId": "m05",
    "order": 10,
    "title": "Built-in Validation Attributes, `:user-invalid` & Constraints",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l09"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "built-in"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Declarative attributes (`required`, `min`, `max`, `minlength`, `maxlength`, `pattern`) let the browser catch mistakes before sending requests.",
    "definition": "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes.",
    "whyItExists": "`:user-invalid` highlights errors only after user interaction rather than flashing red immediately on page load.",
    "syntax": {
      "code": "<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>",
      "language": "html",
      "highlights": [
        "Built-in Validation Attributes, `:user-invalid` & Constraints"
      ]
    },
    "lineByLine": [
      {
        "line": "<form>",
        "explanation": "Executes or declares `<form>` as part of `Built-in Validation Attributes, `:user-invalid` & Constraints`."
      },
      {
        "line": "<label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>",
        "explanation": "Executes or declares `<label>Course Code <input name=\"code\" required patte` as part of `Built-in Validation Attributes, `:user-invalid` & Constraints`."
      },
      {
        "line": "<button type=\"submit\">Check</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Check</button>` as part of `Built-in Validation Attributes, `:user-invalid` & Constraints`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Built-in Validation Attributes, `:user-invalid` & Constraints`."
      }
    ],
    "whenAndWhere": [
      "Use Built-in Validation Attributes, `:user-invalid` & Constraints when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Built-in Validation Attributes, `:user-invalid` & Constraints for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Built-in Validation Attributes, `:user-invalid` & Constraints` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>",
      "css": "input:user-invalid { border: 2px solid #b91c1c; background: #fef2f2; } input:user-valid { border: 2px solid #15803d; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Built-in Validation Attributes, `:user-invalid` & Constraints` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Built-in Validation Attributes, `:user-invalid` & Constraints",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Built-in Validation Attributes, `:user-invalid` & Constraints",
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
        "wrongCode": "<input type=\"text\" pattern=\"[0-9]{6}\" required> <!-- no hint title -->",
        "whyItFails": "Users receive cryptic 'Please match the requested format' errors with zero explanation.",
        "correctedCode": "<input type=\"text\" pattern=\"[0-9]{6}\" title=\"Enter 6 numeric digits (e.g. 110021)\" required>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Built-in Validation Attributes, `:user-invalid` & Constraints -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Built-in Validation Attributes, `:user-invalid` & Constraints inside the starter workspace.",
          "hints": [
            "Recall the core role of Built-in Validation Attributes, `:user-invalid` & Constraints: HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes.",
            "Check the syntax key tokens: Built-in Validation Attributes, `:user-invalid` & Constraints.",
            "Begin with: <form>",
            "Full working snippet:\n<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[pattern][required]",
            "description": "Rendered output includes a valid target element for Built-in Validation Attributes, `:user-invalid` & Constraints."
          },
          "solutionSnippet": "<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Built-in Validation Attributes, `:user-invalid` & Constraints and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[pattern][required]",
            "description": "Structure or style constraint verified for Built-in Validation Attributes, `:user-invalid` & Constraints."
          },
          "solutionSnippet": "<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Built-in Validation Attributes, `:user-invalid` & Constraints` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Built-in Validation Attributes, `:user-invalid` & Constraints` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input[pattern][required]",
          "description": "Rendered output includes a valid target element for Built-in Validation Attributes, `:user-invalid` & Constraints."
        },
        {
          "kind": "dom-exists",
          "selector": "input[pattern][required]",
          "description": "Structure or style constraint verified for Built-in Validation Attributes, `:user-invalid` & Constraints."
        }
      ],
      "sampleSolution": {
        "html": "<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>",
        "css": "input:user-invalid { border: 2px solid #b91c1c; background: #fef2f2; } input:user-valid { border: 2px solid #15803d; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Built-in Validation Attributes, `:user-invalid` & Constraints and state its primary syntax or role.",
          "modelAnswer": "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes."
        },
        {
          "marks": 5,
          "question": "Explain why Built-in Validation Attributes, `:user-invalid` & Constraints exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`:user-invalid` highlights errors only after user interaction rather than flashing red immediately on page load. Example: `<form>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Built-in Validation Attributes, `:user-invalid` & Constraints` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Built-in Validation Attributes, `:user-invalid` & Constraints in one sentence?",
          "answer": "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes."
        },
        {
          "question": "What common bug happens with Built-in Validation Attributes, `:user-invalid` & Constraints and how do you fix it?",
          "answer": "Users receive cryptic 'Please match the requested format' errors with zero explanation."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes.",
        "Why: `:user-invalid` highlights errors only after user interaction rather than flashing red immediately on page load.",
        "Watch out: Users receive cryptic 'Please match the requested format' errors with zero explanation."
      ],
      "keySyntax": [
        "<form>",
        "<label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>",
        "<button type=\"submit\">Check</button>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Built-in Validation Attributes, `:user-invalid` & Constraints.",
          "answer": "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes."
        },
        {
          "prompt": "Fix this mistake: `<input type=\"text\" pattern=\"[0-9]{6}\" required> <!-- no hint title -->`",
          "answer": "<input type=\"text\" pattern=\"[0-9]{6}\" title=\"Enter 6 numeric digits (e.g. 110021)\" required>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Built-in Validation Attributes, `:user-invalid` & Constraints`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes. (`:user-invalid` highlights errors only after user interaction rather than flashing red immediately on page load.)"
    },
    "standardClarification": "Baseline 2023/2024 note: `:user-invalid` works across modern Chrome, Firefox, and Safari."
  },
  {
    "id": "m05-l11",
    "moduleId": "m05",
    "order": 11,
    "title": "FormData API & Constraint Validation API",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l10"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "formdata"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "JavaScript reads successful form fields reliably using `new FormData(form)` instead of scraping every input DOM element manually.",
    "definition": "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules.",
    "whyItExists": "Calling `form.submit()` directly skips `submit` event listeners and validation—prefer `form.requestSubmit()`.",
    "syntax": {
      "code": "const form = document.querySelector('#f');\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const data = Object.fromEntries(new FormData(form));\n  document.querySelector('#out').textContent = JSON.stringify(data);\n});",
      "language": "html",
      "highlights": [
        "FormData API & Constraint Validation API"
      ]
    },
    "lineByLine": [
      {
        "line": "const form = document.querySelector('#f');",
        "explanation": "Executes or declares `const form = document.querySelector('#f');` as part of `FormData API & Constraint Validation API`."
      },
      {
        "line": "form.addEventListener('submit', (e) => {",
        "explanation": "Executes or declares `form.addEventListener('submit', (e) => {` as part of `FormData API & Constraint Validation API`."
      },
      {
        "line": "e.preventDefault();",
        "explanation": "Executes or declares `e.preventDefault();` as part of `FormData API & Constraint Validation API`."
      },
      {
        "line": "const data = Object.fromEntries(new FormData(form));",
        "explanation": "Executes or declares `const data = Object.fromEntries(new FormData(form));` as part of `FormData API & Constraint Validation API`."
      },
      {
        "line": "document.querySelector('#out').textContent = JSON.stringify(data);",
        "explanation": "Executes or declares `document.querySelector('#out').textContent = JSON.st` as part of `FormData API & Constraint Validation API`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `FormData API & Constraint Validation API`."
      }
    ],
    "whenAndWhere": [
      "Use FormData API & Constraint Validation API when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing FormData API & Constraint Validation API for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `FormData API & Constraint Validation API` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form id=\"f\"><input name=\"topic\" value=\"Forms\" required> <button>Inspect FormData</button></form><p id=\"out\"></p>",
      "css": "",
      "js": "",
      "description": "Modify the code tabs to observe how `FormData API & Constraint Validation API` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "FormData API & Constraint Validation API",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built FormData API & Constraint Validation API",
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
        "wrongCode": "myForm.submit();",
        "whyItFails": "Bypasses native validation checks and skips your `submit` event handler.",
        "correctedCode": "myForm.requestSubmit();"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: FormData API & Constraint Validation API -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for FormData API & Constraint Validation API inside the starter workspace.",
          "hints": [
            "Recall the core role of FormData API & Constraint Validation API: `new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules.",
            "Check the syntax key tokens: FormData API & Constraint Validation API.",
            "Begin with: const form = document.querySelector('#f');",
            "Full working snippet:\nconst form = document.querySelector('#f');\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const data = Object.fromEntries(new FormData(form));\n  document.querySelector('#out').textContent = JSON.stringify(data);\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#f",
            "description": "Rendered output includes a valid target element for FormData API & Constraint Validation API."
          },
          "solutionSnippet": "const form = document.querySelector('#f');\nform.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const data = Object.fromEntries(new FormData(form));\n  document.querySelector('#out').textContent = JSON.stringify(data);\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for FormData API & Constraint Validation API and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form id=\"f\"><input name=\"topic\" value=\"Forms\" required> <button>Inspect FormData</button></form><p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for FormData API & Constraint Validation API."
          },
          "solutionSnippet": "<form id=\"f\"><input name=\"topic\" value=\"Forms\" required> <button>Inspect FormData</button></form><p id=\"out\"></p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `FormData API & Constraint Validation API` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `FormData API & Constraint Validation API` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#f",
          "description": "Rendered output includes a valid target element for FormData API & Constraint Validation API."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for FormData API & Constraint Validation API."
        }
      ],
      "sampleSolution": {
        "html": "<form id=\"f\"><input name=\"topic\" value=\"Forms\" required> <button>Inspect FormData</button></form><p id=\"out\"></p>",
        "css": "",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define FormData API & Constraint Validation API and state its primary syntax or role.",
          "modelAnswer": "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules."
        },
        {
          "marks": 5,
          "question": "Explain why FormData API & Constraint Validation API exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Calling `form.submit()` directly skips `submit` event listeners and validation—prefer `form.requestSubmit()`. Example: `const form = document.querySelector('#f');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `FormData API & Constraint Validation API` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is FormData API & Constraint Validation API in one sentence?",
          "answer": "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules."
        },
        {
          "question": "What common bug happens with FormData API & Constraint Validation API and how do you fix it?",
          "answer": "Bypasses native validation checks and skips your `submit` event handler."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules.",
        "Why: Calling `form.submit()` directly skips `submit` event listeners and validation—prefer `form.requestSubmit()`.",
        "Watch out: Bypasses native validation checks and skips your `submit` event handler."
      ],
      "keySyntax": [
        "const form = document.querySelector('#f');",
        "form.addEventListener('submit', (e) => {",
        "e.preventDefault();"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of FormData API & Constraint Validation API.",
          "answer": "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules."
        },
        {
          "prompt": "Fix this mistake: `myForm.submit();`",
          "answer": "myForm.requestSubmit();"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `FormData API & Constraint Validation API`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules. (Calling `form.submit()` directly skips `submit` event listeners and validation—prefer `form.requestSubmit()`.)"
    }
  },
  {
    "id": "m05-l12",
    "moduleId": "m05",
    "order": 12,
    "title": "Placeholder, `autocomplete` Tokens & Accessible Error Messages",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l11"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "placeholder,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Good form UX speeds up legitimate autofill (`autocomplete=\"email\"`) while wiring field-level errors via `aria-describedby`.",
    "definition": "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly.",
    "whyItExists": "Generic placeholders do not replace `<label>`, and color-only red borders exclude color-blind users.",
    "syntax": {
      "code": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>",
      "language": "html",
      "highlights": [
        "Placeholder, `autocomplete` Tokens & Accessible Error Messages"
      ]
    },
    "lineByLine": [
      {
        "line": "<label for=\"pw\">Password</label>",
        "explanation": "Executes or declares `<label for=\"pw\">Password</label>` as part of `Placeholder, `autocomplete` Tokens & Accessible Error Messages`."
      },
      {
        "line": "<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>",
        "explanation": "Executes or declares `<input id=\"pw\" name=\"pw\" type=\"password\" autocomplet` as part of `Placeholder, `autocomplete` Tokens & Accessible Error Messages`."
      },
      {
        "line": "<small id=\"pw-help\">Use at least 10 characters.</small>",
        "explanation": "Executes or declares `<small id=\"pw-help\">Use at least 10 characters.</sma` as part of `Placeholder, `autocomplete` Tokens & Accessible Error Messages`."
      }
    ],
    "whenAndWhere": [
      "Use Placeholder, `autocomplete` Tokens & Accessible Error Messages when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Placeholder, `autocomplete` Tokens & Accessible Error Messages for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Placeholder, `autocomplete` Tokens & Accessible Error Messages` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Placeholder, `autocomplete` Tokens & Accessible Error Messages` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Placeholder, `autocomplete` Tokens & Accessible Error Messages",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Placeholder, `autocomplete` Tokens & Accessible Error Messages",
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
        "wrongCode": "<input placeholder=\"Enter password (min 10 chars)\">",
        "whyItFails": "Hint disappears while typing; no persistent label or accessible description exists.",
        "correctedCode": "<label for=\"p\">Password</label><input id=\"p\" aria-describedby=\"h\"><small id=\"h\">Min 10 chars.</small>"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Placeholder, `autocomplete` Tokens & Accessible Error Messages -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Placeholder, `autocomplete` Tokens & Accessible Error Messages inside the starter workspace.",
          "hints": [
            "Recall the core role of Placeholder, `autocomplete` Tokens & Accessible Error Messages: Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly.",
            "Check the syntax key tokens: Placeholder, `autocomplete` Tokens & Accessible Error Messages.",
            "Begin with: <label for=\"pw\">Password</label>",
            "Full working snippet:\n<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[aria-describedby]",
            "description": "Rendered output includes a valid target element for Placeholder, `autocomplete` Tokens & Accessible Error Messages."
          },
          "solutionSnippet": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Placeholder, `autocomplete` Tokens & Accessible Error Messages and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[aria-describedby]",
            "description": "Structure or style constraint verified for Placeholder, `autocomplete` Tokens & Accessible Error Messages."
          },
          "solutionSnippet": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Placeholder, `autocomplete` Tokens & Accessible Error Messages` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Placeholder, `autocomplete` Tokens & Accessible Error Messages` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input[aria-describedby]",
          "description": "Rendered output includes a valid target element for Placeholder, `autocomplete` Tokens & Accessible Error Messages."
        },
        {
          "kind": "dom-exists",
          "selector": "input[aria-describedby]",
          "description": "Structure or style constraint verified for Placeholder, `autocomplete` Tokens & Accessible Error Messages."
        }
      ],
      "sampleSolution": {
        "html": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Placeholder, `autocomplete` Tokens & Accessible Error Messages and state its primary syntax or role.",
          "modelAnswer": "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly."
        },
        {
          "marks": 5,
          "question": "Explain why Placeholder, `autocomplete` Tokens & Accessible Error Messages exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Generic placeholders do not replace `<label>`, and color-only red borders exclude color-blind users. Example: `<label for=\"pw\">Password</label>`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Placeholder, `autocomplete` Tokens & Accessible Error Messages` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Placeholder, `autocomplete` Tokens & Accessible Error Messages in one sentence?",
          "answer": "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly."
        },
        {
          "question": "What common bug happens with Placeholder, `autocomplete` Tokens & Accessible Error Messages and how do you fix it?",
          "answer": "Hint disappears while typing; no persistent label or accessible description exists."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly.",
        "Why: Generic placeholders do not replace `<label>`, and color-only red borders exclude color-blind users.",
        "Watch out: Hint disappears while typing; no persistent label or accessible description exists."
      ],
      "keySyntax": [
        "<label for=\"pw\">Password</label>",
        "<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>",
        "<small id=\"pw-help\">Use at least 10 characters.</small>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Placeholder, `autocomplete` Tokens & Accessible Error Messages.",
          "answer": "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly."
        },
        {
          "prompt": "Fix this mistake: `<input placeholder=\"Enter password (min 10 chars)\">`",
          "answer": "<label for=\"p\">Password</label><input id=\"p\" aria-describedby=\"h\"><small id=\"h\">Min 10 chars.</small>"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Placeholder, `autocomplete` Tokens & Accessible Error Messages`?",
      "options": [
        "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly. (Generic placeholders do not replace `<label>`, and color-only red borders exclude color-blind users.)"
    }
  },
  {
    "id": "m05-l13",
    "moduleId": "m05",
    "order": 13,
    "title": "Multipart Uploads, Rate Limits & Form Security",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l12"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "multipart"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Remember the First Law of Web Security: HTML validation (`required`, `maxlength`) improves UX—never security!",
    "definition": "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors.",
    "whyItExists": "'No such user' vs 'Wrong password' lets attackers enumerate registered student emails.",
    "syntax": {
      "code": "<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>",
      "language": "html",
      "highlights": [
        "Multipart Uploads, Rate Limits & Form Security"
      ]
    },
    "lineByLine": [
      {
        "line": "<form action=\"/login\" method=\"POST\">",
        "explanation": "Executes or declares `<form action=\"/login\" method=\"POST\">` as part of `Multipart Uploads, Rate Limits & Form Security`."
      },
      {
        "line": "<input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">",
        "explanation": "Executes or declares `<input type=\"hidden\" name=\"csrf_token\" value=\"server` as part of `Multipart Uploads, Rate Limits & Form Security`."
      },
      {
        "line": "<label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>",
        "explanation": "Executes or declares `<label for=\"u\">Email <input id=\"u\" name=\"email\" type` as part of `Multipart Uploads, Rate Limits & Form Security`."
      },
      {
        "line": "<label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>",
        "explanation": "Executes or declares `<label for=\"p\">Password <input id=\"p\" name=\"password` as part of `Multipart Uploads, Rate Limits & Form Security`."
      },
      {
        "line": "<button type=\"submit\">Sign in</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Sign in</button>` as part of `Multipart Uploads, Rate Limits & Form Security`."
      },
      {
        "line": "</form>",
        "explanation": "Executes or declares `</form>` as part of `Multipart Uploads, Rate Limits & Form Security`."
      }
    ],
    "whenAndWhere": [
      "Use Multipart Uploads, Rate Limits & Form Security when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Multipart Uploads, Rate Limits & Form Security for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Multipart Uploads, Rate Limits & Form Security` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Multipart Uploads, Rate Limits & Form Security` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Multipart Uploads, Rate Limits & Form Security",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Multipart Uploads, Rate Limits & Form Security",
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
        "wrongCode": "<!-- Client checks age >= 18 ONLY in JS without server verification -->",
        "whyItFails": "Direct POST requests bypass HTML and JS entirely.",
        "correctedCode": "<!-- Validate on client for fast UX feedback AND re-validate strictly on server -->"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Multipart Uploads, Rate Limits & Form Security -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Multipart Uploads, Rate Limits & Form Security inside the starter workspace.",
          "hints": [
            "Recall the core role of Multipart Uploads, Rate Limits & Form Security: Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors.",
            "Check the syntax key tokens: Multipart Uploads, Rate Limits & Form Security.",
            "Begin with: <form action=\"/login\" method=\"POST\">",
            "Full working snippet:\n<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[name='csrf_token']",
            "description": "Rendered output includes a valid target element for Multipart Uploads, Rate Limits & Form Security."
          },
          "solutionSnippet": "<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Multipart Uploads, Rate Limits & Form Security and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "input[name='csrf_token']",
            "description": "Structure or style constraint verified for Multipart Uploads, Rate Limits & Form Security."
          },
          "solutionSnippet": "<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Multipart Uploads, Rate Limits & Form Security` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Multipart Uploads, Rate Limits & Form Security` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "input[name='csrf_token']",
          "description": "Rendered output includes a valid target element for Multipart Uploads, Rate Limits & Form Security."
        },
        {
          "kind": "dom-exists",
          "selector": "input[name='csrf_token']",
          "description": "Structure or style constraint verified for Multipart Uploads, Rate Limits & Form Security."
        }
      ],
      "sampleSolution": {
        "html": "<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Multipart Uploads, Rate Limits & Form Security and state its primary syntax or role.",
          "modelAnswer": "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors."
        },
        {
          "marks": 5,
          "question": "Explain why Multipart Uploads, Rate Limits & Form Security exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "'No such user' vs 'Wrong password' lets attackers enumerate registered student emails. Example: `<form action=\"/login\" method=\"POST\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Multipart Uploads, Rate Limits & Form Security` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Multipart Uploads, Rate Limits & Form Security in one sentence?",
          "answer": "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors."
        },
        {
          "question": "What common bug happens with Multipart Uploads, Rate Limits & Form Security and how do you fix it?",
          "answer": "Direct POST requests bypass HTML and JS entirely."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors.",
        "Why: 'No such user' vs 'Wrong password' lets attackers enumerate registered student emails.",
        "Watch out: Direct POST requests bypass HTML and JS entirely."
      ],
      "keySyntax": [
        "<form action=\"/login\" method=\"POST\">",
        "<input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">",
        "<label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Multipart Uploads, Rate Limits & Form Security.",
          "answer": "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors."
        },
        {
          "prompt": "Fix this mistake: `<!-- Client checks age >= 18 ONLY in JS without server verification -->`",
          "answer": "<!-- Validate on client for fast UX feedback AND re-validate strictly on server -->"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Multipart Uploads, Rate Limits & Form Security`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CS",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors. ('No such user' vs 'Wrong password' lets attackers enumerate registered student emails.)"
    }
  },
  {
    "id": "m05-l14",
    "moduleId": "m05",
    "order": 14,
    "title": "Forms Capstone: Accessible Student Registration Form",
    "subject": "html",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m05-l13"
    ],
    "bookRef": {
      "chapters": [
        7
      ],
      "pages": "52-60"
    },
    "tags": [
      "html",
      "forms"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Synthesize fieldsets, semantic inputs, pattern validation, ARIA feedback, and `FormData` inspection into an interactive registration form.",
    "definition": "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message.",
    "whyItExists": "Core practical assessment problem across B.Tech Web Design examinations.",
    "syntax": {
      "code": "<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>",
      "language": "html",
      "highlights": [
        "Forms Capstone: Accessible Student Registration Form"
      ]
    },
    "lineByLine": [
      {
        "line": "<form id=\"reg\">",
        "explanation": "Executes or declares `<form id=\"reg\">` as part of `Forms Capstone: Accessible Student Registration Form`."
      },
      {
        "line": "<fieldset><legend>Student Registration</legend>",
        "explanation": "Executes or declares `<fieldset><legend>Student Registration</legend>` as part of `Forms Capstone: Accessible Student Registration Form`."
      },
      {
        "line": "<label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>",
        "explanation": "Executes or declares `<label for=\"sn\">Name</label><input id=\"sn\" name=\"nam` as part of `Forms Capstone: Accessible Student Registration Form`."
      },
      {
        "line": "<label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>",
        "explanation": "Executes or declares `<label for=\"se\">SAU Email</label><input id=\"se\" name` as part of `Forms Capstone: Accessible Student Registration Form`."
      },
      {
        "line": "<button type=\"submit\">Register</button>",
        "explanation": "Executes or declares `<button type=\"submit\">Register</button>` as part of `Forms Capstone: Accessible Student Registration Form`."
      },
      {
        "line": "</fieldset>",
        "explanation": "Executes or declares `</fieldset>` as part of `Forms Capstone: Accessible Student Registration Form`."
      }
    ],
    "whenAndWhere": [
      "Use Forms Capstone: Accessible Student Registration Form when implementing standard HTML structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Forms Capstone: Accessible Student Registration Form for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Forms Capstone: Accessible Student Registration Form` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('reg').addEventListener('submit', e => { e.preventDefault(); const fd = new FormData(e.currentTarget); document.getElementById('msg').textContent = 'Registered: ' + fd.get('name'); });",
      "description": "Modify the code tabs to observe how `Forms Capstone: Accessible Student Registration Form` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Forms Capstone: Accessible Student Registration Form",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Forms Capstone: Accessible Student Registration Form",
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
        "wrongCode": "<div class=\"form\"><input id=\"n\"><div onclick=\"submit()\">Go</div></div>",
        "whyItFails": "Zero Enter-key submit support, no FormData, no native constraint validation.",
        "correctedCode": "Use real <form> + <button type=\"submit\"> + <label>."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Forms Capstone: Accessible Student Registration Form -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Forms Capstone: Accessible Student Registration Form inside the starter workspace.",
          "hints": [
            "Recall the core role of Forms Capstone: Accessible Student Registration Form: A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message.",
            "Check the syntax key tokens: Forms Capstone: Accessible Student Registration Form.",
            "Begin with: <form id=\"reg\">",
            "Full working snippet:\n<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#reg fieldset",
            "description": "Rendered output includes a valid target element for Forms Capstone: Accessible Student Registration Form."
          },
          "solutionSnippet": "<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Forms Capstone: Accessible Student Registration Form and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#msg[role='status']",
            "description": "Structure or style constraint verified for Forms Capstone: Accessible Student Registration Form."
          },
          "solutionSnippet": "<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Forms Capstone: Accessible Student Registration Form` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Forms Capstone: Accessible Student Registration Form` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#reg fieldset",
          "description": "Rendered output includes a valid target element for Forms Capstone: Accessible Student Registration Form."
        },
        {
          "kind": "dom-exists",
          "selector": "#msg[role='status']",
          "description": "Structure or style constraint verified for Forms Capstone: Accessible Student Registration Form."
        }
      ],
      "sampleSolution": {
        "html": "<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('reg').addEventListener('submit', e => { e.preventDefault(); const fd = new FormData(e.currentTarget); document.getElementById('msg').textContent = 'Registered: ' + fd.get('name'); });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Forms Capstone: Accessible Student Registration Form and state its primary syntax or role.",
          "modelAnswer": "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message."
        },
        {
          "marks": 5,
          "question": "Explain why Forms Capstone: Accessible Student Registration Form exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Core practical assessment problem across B.Tech Web Design examinations. Example: `<form id=\"reg\">`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Forms Capstone: Accessible Student Registration Form` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Forms Capstone: Accessible Student Registration Form in one sentence?",
          "answer": "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message."
        },
        {
          "question": "What common bug happens with Forms Capstone: Accessible Student Registration Form and how do you fix it?",
          "answer": "Zero Enter-key submit support, no FormData, no native constraint validation."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message.",
        "Why: Core practical assessment problem across B.Tech Web Design examinations.",
        "Watch out: Zero Enter-key submit support, no FormData, no native constraint validation."
      ],
      "keySyntax": [
        "<form id=\"reg\">",
        "<fieldset><legend>Student Registration</legend>",
        "<label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Forms Capstone: Accessible Student Registration Form.",
          "answer": "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message."
        },
        {
          "prompt": "Fix this mistake: `<div class=\"form\"><input id=\"n\"><div onclick=\"submit()\">Go</div></div>`",
          "answer": "Use real <form> + <button type=\"submit\"> + <label>."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Forms Capstone: Accessible Student Registration Form`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocom",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message. (Core practical assessment problem across B.Tech Web Design examinations.)"
    }
  }
];
