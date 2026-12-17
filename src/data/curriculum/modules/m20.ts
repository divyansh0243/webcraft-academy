import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m20-l01",
    "moduleId": "m20",
    "order": 1,
    "title": "The Document Object Model (DOM) & Nodes vs Elements",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "the"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Every open webpage lives in memory as a tree of Node objects rooted at `document`.",
    "definition": "Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too.",
    "whyItExists": "Using `firstElementChild` instead of `firstChild` avoids grabbing an accidental indentation text node.",
    "syntax": {
      "code": "const ul = document.getElementById('list');\nconsole.log('Elements:', ul.children.length, 'All Nodes:', ul.childNodes.length);",
      "language": "javascript",
      "highlights": [
        "The Document Object Model (DOM) & Nodes vs Elements"
      ]
    },
    "lineByLine": [
      {
        "line": "const ul = document.getElementById('list');",
        "explanation": "Executes or declares `const ul = document.getElementById('list');` as part of `The Document Object Model (DOM) & Nodes vs Elements`."
      },
      {
        "line": "console.log('Elements:', ul.children.length, 'All Nodes:', ul.childNodes.length);",
        "explanation": "Executes or declares `console.log('Elements:', ul.children.length, 'All No` as part of `The Document Object Model (DOM) & Nodes vs Elements`."
      }
    ],
    "whenAndWhere": [
      "Use The Document Object Model (DOM) & Nodes vs Elements when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing The Document Object Model (DOM) & Nodes vs Elements for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `The Document Object Model (DOM) & Nodes vs Elements` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul id=\"list\">\n  <li>HTML</li>\n  <li>CSS</li>\n</ul><p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const ul = document.getElementById('list'); document.getElementById('out').textContent = `children=${ul.children.length}, childNodes=${ul.childNodes.length}`;",
      "description": "Modify the code tabs to observe how `The Document Object Model (DOM) & Nodes vs Elements` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "The Document Object Model (DOM) & Nodes vs Elements",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built The Document Object Model (DOM) & Nodes vs Elements",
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
        "wrongCode": "ul.firstChild.classList.add('active'); // crashes on newline text node!",
        "whyItFails": "`firstChild` returns `#text` (indentation whitespace) which lacks `.classList`.",
        "correctedCode": "Use `ul.firstElementChild`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: The Document Object Model (DOM) & Nodes vs Elements -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for The Document Object Model (DOM) & Nodes vs Elements inside the starter workspace.",
          "hints": [
            "Recall the core role of The Document Object Model (DOM) & Nodes vs Elements: Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too.",
            "Check the syntax key tokens: The Document Object Model (DOM) & Nodes vs Elements.",
            "Begin with: const ul = document.getElementById('list');",
            "Full working snippet:\nconst ul = document.getElementById('list');\nconsole.log('Elements:', ul.children.length, 'All Nodes:', ul.childNodes.length);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for The Document Object Model (DOM) & Nodes vs Elements."
          },
          "solutionSnippet": "const ul = document.getElementById('list');\nconsole.log('Elements:', ul.children.length, 'All Nodes:', ul.childNodes.length);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for The Document Object Model (DOM) & Nodes vs Elements and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul id=\"list\">\n  <li>HTML</li>\n  <li>CSS</li>\n</ul><p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for The Document Object Model (DOM) & Nodes vs Elements."
          },
          "solutionSnippet": "const ul = document.getElementById('list'); document.getElementById('out').textContent = `children=${ul.children.length}, childNodes=${ul.childNodes.length}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `The Document Object Model (DOM) & Nodes vs Elements` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `The Document Object Model (DOM) & Nodes vs Elements` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for The Document Object Model (DOM) & Nodes vs Elements."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for The Document Object Model (DOM) & Nodes vs Elements."
        }
      ],
      "sampleSolution": {
        "html": "<ul id=\"list\">\n  <li>HTML</li>\n  <li>CSS</li>\n</ul><p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const ul = document.getElementById('list'); document.getElementById('out').textContent = `children=${ul.children.length}, childNodes=${ul.childNodes.length}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define The Document Object Model (DOM) & Nodes vs Elements and state its primary syntax or role.",
          "modelAnswer": "Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too."
        },
        {
          "marks": 5,
          "question": "Explain why The Document Object Model (DOM) & Nodes vs Elements exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `firstElementChild` instead of `firstChild` avoids grabbing an accidental indentation text node. Example: `const ul = document.getElementById('list');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `The Document Object Model (DOM) & Nodes vs Elements` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is The Document Object Model (DOM) & Nodes vs Elements in one sentence?",
          "answer": "Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too."
        },
        {
          "question": "What common bug happens with The Document Object Model (DOM) & Nodes vs Elements and how do you fix it?",
          "answer": "`firstChild` returns `#text` (indentation whitespace) which lacks `.classList`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too.",
        "Why: Using `firstElementChild` instead of `firstChild` avoids grabbing an accidental indentation text node.",
        "Watch out: `firstChild` returns `#text` (indentation whitespace) which lacks `.classList`."
      ],
      "keySyntax": [
        "const ul = document.getElementById('list');",
        "console.log('Elements:', ul.children.length, 'All Nodes:', ul.childNodes.length);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of The Document Object Model (DOM) & Nodes vs Elements.",
          "answer": "Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too."
        },
        {
          "prompt": "Fix this mistake: `ul.firstChild.classList.add('active'); // crashes on newline text node!`",
          "answer": "Use `ul.firstElementChild`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `The Document Object Model (DOM) & Nodes vs Elements`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns eleme",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Elements represent HTML tags (`div`, `li`), while text and comments are non-element Nodes; `children` returns element children only whereas `childNodes` includes whitespace text nodes too. (Using `firstElementChild` instead of `firstChild` avoids grabbing an accidental indentation text node.)"
    },
    "labId": "lab-dom-tree"
  },
  {
    "id": "m20-l02",
    "moduleId": "m20",
    "order": 2,
    "title": "Selecting Elements (`getElementById`, `querySelector`, Static vs Live)",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l01"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "selecting"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`querySelector` returns the first match (`null` if missing), while `querySelectorAll` captures a static `NodeList` snapshot.",
    "definition": "`getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops.",
    "whyItExists": "Removing elements while looping over a live `HTMLCollection` shifts indices and skips every other item!",
    "syntax": {
      "code": "const items = document.querySelectorAll('.topic');\nconsole.log('Matched:', items.length, 'First:', items[0]?.textContent);",
      "language": "javascript",
      "highlights": [
        "Selecting Elements (`getElementById`, `querySelector`, Static vs Live)"
      ]
    },
    "lineByLine": [
      {
        "line": "const items = document.querySelectorAll('.topic');",
        "explanation": "Executes or declares `const items = document.querySelectorAll('.topic');` as part of `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)`."
      },
      {
        "line": "console.log('Matched:', items.length, 'First:', items[0]?.textContent);",
        "explanation": "Executes or declares `console.log('Matched:', items.length, 'First:', item` as part of `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)`."
      }
    ],
    "whenAndWhere": [
      "Use Selecting Elements (`getElementById`, `querySelector`, Static vs Live) when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Selecting Elements (`getElementById`, `querySelector`, Static vs Live) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"topic\">HTML</div><div class=\"topic\">DOM</div><p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('out').textContent = 'Count: ' + document.querySelectorAll('.topic').length;",
      "description": "Modify the code tabs to observe how `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Selecting Elements (`getElementById`, `querySelector`, Static vs Live)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Selecting Elements (`getElementById`, `querySelector`, Static vs Live)",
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
        "wrongCode": "const title = document.querySelector('#missing'); title.textContent = 'Hi';",
        "whyItFails": "`querySelector` returns `null` when absent—always guard optional selections before accessing properties.",
        "correctedCode": "if (title) title.textContent = 'Hi';"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Selecting Elements (`getElementById`, `querySelector`, Static vs Live) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Selecting Elements (`getElementById`, `querySelector`, Static vs Live) inside the starter workspace.",
          "hints": [
            "Recall the core role of Selecting Elements (`getElementById`, `querySelector`, Static vs Live): `getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops.",
            "Check the syntax key tokens: Selecting Elements (`getElementById`, `querySelector`, Static vs Live).",
            "Begin with: const items = document.querySelectorAll('.topic');",
            "Full working snippet:\nconst items = document.querySelectorAll('.topic');\nconsole.log('Matched:', items.length, 'First:', items[0]?.textContent);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Selecting Elements (`getElementById`, `querySelector`, Static vs Live)."
          },
          "solutionSnippet": "const items = document.querySelectorAll('.topic');\nconsole.log('Matched:', items.length, 'First:', items[0]?.textContent);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Selecting Elements (`getElementById`, `querySelector`, Static vs Live) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"topic\">HTML</div><div class=\"topic\">DOM</div><p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Selecting Elements (`getElementById`, `querySelector`, Static vs Live)."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'Count: ' + document.querySelectorAll('.topic').length;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Selecting Elements (`getElementById`, `querySelector`, Static vs Live)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Selecting Elements (`getElementById`, `querySelector`, Static vs Live)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"topic\">HTML</div><div class=\"topic\">DOM</div><p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'Count: ' + document.querySelectorAll('.topic').length;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Selecting Elements (`getElementById`, `querySelector`, Static vs Live) and state its primary syntax or role.",
          "modelAnswer": "`getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops."
        },
        {
          "marks": 5,
          "question": "Explain why Selecting Elements (`getElementById`, `querySelector`, Static vs Live) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Removing elements while looping over a live `HTMLCollection` shifts indices and skips every other item! Example: `const items = document.querySelectorAll('.topic');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Selecting Elements (`getElementById`, `querySelector`, Static vs Live) in one sentence?",
          "answer": "`getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops."
        },
        {
          "question": "What common bug happens with Selecting Elements (`getElementById`, `querySelector`, Static vs Live) and how do you fix it?",
          "answer": "`querySelector` returns `null` when absent—always guard optional selections before accessing properties."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops.",
        "Why: Removing elements while looping over a live `HTMLCollection` shifts indices and skips every other item!",
        "Watch out: `querySelector` returns `null` when absent—always guard optional selections before accessing properties."
      ],
      "keySyntax": [
        "const items = document.querySelectorAll('.topic');",
        "console.log('Matched:', items.length, 'First:', items[0]?.textContent);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Selecting Elements (`getElementById`, `querySelector`, Static vs Live).",
          "answer": "`getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops."
        },
        {
          "prompt": "Fix this mistake: `const title = document.querySelector('#missing'); title.textContent = 'Hi';`",
          "answer": "if (title) title.textContent = 'Hi';"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Selecting Elements (`getElementById`, `querySelector`, Static vs Live)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `Node",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `getElementById` selects by raw ID (no `#`); `querySelector`/`All` accept any CSS selector returning a static `NodeList`; `getElementsByClassName`/`TagName` return live `HTMLCollection`s that mutate automatically during loops. (Removing elements while looping over a live `HTMLCollection` shifts indices and skips every other item!)"
    }
  },
  {
    "id": "m20-l03",
    "moduleId": "m20",
    "order": 3,
    "title": "`textContent` vs `innerText` vs `innerHTML` Security Risks",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l02"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "`textcontent`"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Writing user input into `innerHTML` lets the browser parse arbitrary markup and run XSS event handlers—`textContent` treats it strictly as safe text.",
    "definition": "`textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings.",
    "whyItExists": "Even `<img src=x onerror=alert(1)>` injected via `innerHTML` executes JavaScript cleanly!",
    "syntax": {
      "code": "const untrusted = '<img src=x onerror=alert(1)>';\ndocument.getElementById('safe').textContent = untrusted;",
      "language": "javascript",
      "highlights": [
        "`textContent` vs `innerText` vs `innerHTML` Security Risks"
      ]
    },
    "lineByLine": [
      {
        "line": "const untrusted = '<img src=x onerror=alert(1)>';",
        "explanation": "Executes or declares `const untrusted = '<img src=x onerror=alert(1)>';` as part of ``textContent` vs `innerText` vs `innerHTML` Security Risks`."
      },
      {
        "line": "document.getElementById('safe').textContent = untrusted;",
        "explanation": "Executes or declares `document.getElementById('safe').textContent = untrus` as part of ``textContent` vs `innerText` vs `innerHTML` Security Risks`."
      }
    ],
    "whenAndWhere": [
      "Use `textContent` vs `innerText` vs `innerHTML` Security Risks when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `textContent` vs `innerText` vs `innerHTML` Security Risks for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``textContent` vs `innerText` vs `innerHTML` Security Risks` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"safe\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('safe').textContent = '<img src=x onerror=alert(1)> rendered safely as text!';",
      "description": "Modify the code tabs to observe how ``textContent` vs `innerText` vs `innerHTML` Security Risks` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`textContent` vs `innerText` vs `innerHTML` Security Risks",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `textContent` vs `innerText` vs `innerHTML` Security Risks",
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
        "wrongCode": "commentBox.innerHTML = userComment;",
        "whyItFails": "Classic DOM Cross-Site Scripting (XSS) vulnerability.",
        "correctedCode": "commentBox.textContent = userComment; // or sanitize with strict DOMPurify allowlist"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `textContent` vs `innerText` vs `innerHTML` Security Risks -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `textContent` vs `innerText` vs `innerHTML` Security Risks inside the starter workspace.",
          "hints": [
            "Recall the core role of `textContent` vs `innerText` vs `innerHTML` Security Risks: `textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings.",
            "Check the syntax key tokens: `textContent` vs `innerText` vs `innerHTML` Security Risks.",
            "Begin with: const untrusted = '<img src=x onerror=alert(1)>';",
            "Full working snippet:\nconst untrusted = '<img src=x onerror=alert(1)>';\ndocument.getElementById('safe').textContent = untrusted;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#safe",
            "description": "Rendered output includes a valid target element for `textContent` vs `innerText` vs `innerHTML` Security Risks."
          },
          "solutionSnippet": "const untrusted = '<img src=x onerror=alert(1)>';\ndocument.getElementById('safe').textContent = untrusted;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `textContent` vs `innerText` vs `innerHTML` Security Risks and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"safe\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#safe",
            "description": "Structure or style constraint verified for `textContent` vs `innerText` vs `innerHTML` Security Risks."
          },
          "solutionSnippet": "document.getElementById('safe').textContent = '<img src=x onerror=alert(1)> rendered safely as text!';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``textContent` vs `innerText` vs `innerHTML` Security Risks` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``textContent` vs `innerText` vs `innerHTML` Security Risks` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#safe",
          "description": "Rendered output includes a valid target element for `textContent` vs `innerText` vs `innerHTML` Security Risks."
        },
        {
          "kind": "dom-exists",
          "selector": "#safe",
          "description": "Structure or style constraint verified for `textContent` vs `innerText` vs `innerHTML` Security Risks."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"safe\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('safe').textContent = '<img src=x onerror=alert(1)> rendered safely as text!';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `textContent` vs `innerText` vs `innerHTML` Security Risks and state its primary syntax or role.",
          "modelAnswer": "`textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings."
        },
        {
          "marks": 5,
          "question": "Explain why `textContent` vs `innerText` vs `innerHTML` Security Risks exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Even `<img src=x onerror=alert(1)>` injected via `innerHTML` executes JavaScript cleanly! Example: `const untrusted = '<img src=x onerror=alert(1)>';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``textContent` vs `innerText` vs `innerHTML` Security Risks` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `textContent` vs `innerText` vs `innerHTML` Security Risks in one sentence?",
          "answer": "`textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings."
        },
        {
          "question": "What common bug happens with `textContent` vs `innerText` vs `innerHTML` Security Risks and how do you fix it?",
          "answer": "Classic DOM Cross-Site Scripting (XSS) vulnerability."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings.",
        "Why: Even `<img src=x onerror=alert(1)>` injected via `innerHTML` executes JavaScript cleanly!",
        "Watch out: Classic DOM Cross-Site Scripting (XSS) vulnerability."
      ],
      "keySyntax": [
        "const untrusted = '<img src=x onerror=alert(1)>';",
        "document.getElementById('safe').textContent = untrusted;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `textContent` vs `innerText` vs `innerHTML` Security Risks.",
          "answer": "`textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings."
        },
        {
          "prompt": "Fix this mistake: `commentBox.innerHTML = userComment;`",
          "answer": "commentBox.textContent = userComment; // or sanitize with strict DOMPurify allowlist"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``textContent` vs `innerText` vs `innerHTML` Security Risks`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rend"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `textContent` gets/sets raw unstyled text safely without reflow or HTML parsing; `innerText` reads CSS-visible rendered text (forcing layout); `innerHTML` parses HTML markup strings. (Even `<img src=x onerror=alert(1)>` injected via `innerHTML` executes JavaScript cleanly!)"
    }
  },
  {
    "id": "m20-l04",
    "moduleId": "m20",
    "order": 4,
    "title": "Creating, Appending, Removing & Replacing Elements",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l03"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "creating,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Build dynamic DOM interfaces safely step-by-step with `document.createElement()`, configuring `textContent` and attributes before inserting.",
    "definition": "`createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!).",
    "whyItExists": "`append` accepts multiple strings/nodes cleanly; inserting an already-mounted node moves rather than duplicates it.",
    "syntax": {
      "code": "const ul = document.getElementById('tasks');\nconst li = document.createElement('li');\nli.textContent = 'Added dynamically via append()';\nul.append(li);",
      "language": "javascript",
      "highlights": [
        "Creating, Appending, Removing & Replacing Elements"
      ]
    },
    "lineByLine": [
      {
        "line": "const ul = document.getElementById('tasks');",
        "explanation": "Executes or declares `const ul = document.getElementById('tasks');` as part of `Creating, Appending, Removing & Replacing Elements`."
      },
      {
        "line": "const li = document.createElement('li');",
        "explanation": "Executes or declares `const li = document.createElement('li');` as part of `Creating, Appending, Removing & Replacing Elements`."
      },
      {
        "line": "li.textContent = 'Added dynamically via append()';",
        "explanation": "Executes or declares `li.textContent = 'Added dynamically via append()';` as part of `Creating, Appending, Removing & Replacing Elements`."
      },
      {
        "line": "ul.append(li);",
        "explanation": "Executes or declares `ul.append(li);` as part of `Creating, Appending, Removing & Replacing Elements`."
      }
    ],
    "whenAndWhere": [
      "Use Creating, Appending, Removing & Replacing Elements when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Creating, Appending, Removing & Replacing Elements for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Creating, Appending, Removing & Replacing Elements` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul id=\"tasks\"><li>Initial item</li></ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const ul = document.getElementById('tasks');\nconst li = document.createElement('li');\nli.textContent = 'Added dynamically via append()';\nul.append(li);",
      "description": "Modify the code tabs to observe how `Creating, Appending, Removing & Replacing Elements` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Creating, Appending, Removing & Replacing Elements",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Creating, Appending, Removing & Replacing Elements",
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
        "wrongCode": "ul.innerHTML += '<li>New</li>'; // wipes and recreates all existing child nodes & listeners!",
        "whyItFails": "Destroys attached event listeners and input state on existing sibling nodes.",
        "correctedCode": "Create element + `.append(li)` (or `replaceChildren()` for batch resets)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Creating, Appending, Removing & Replacing Elements -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Creating, Appending, Removing & Replacing Elements inside the starter workspace.",
          "hints": [
            "Recall the core role of Creating, Appending, Removing & Replacing Elements: `createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!).",
            "Check the syntax key tokens: Creating, Appending, Removing & Replacing Elements.",
            "Begin with: const ul = document.getElementById('tasks');",
            "Full working snippet:\nconst ul = document.getElementById('tasks');\nconst li = document.createElement('li');\nli.textContent = 'Added dynamically via append()';\nul.append(li);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#tasks li:nth-child(2)",
            "description": "Rendered output includes a valid target element for Creating, Appending, Removing & Replacing Elements."
          },
          "solutionSnippet": "const ul = document.getElementById('tasks');\nconst li = document.createElement('li');\nli.textContent = 'Added dynamically via append()';\nul.append(li);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Creating, Appending, Removing & Replacing Elements and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul id=\"tasks\"><li>Initial item</li></ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#tasks li:nth-child(2)",
            "description": "Structure or style constraint verified for Creating, Appending, Removing & Replacing Elements."
          },
          "solutionSnippet": "const ul = document.getElementById('tasks');\nconst li = document.createElement('li');\nli.textContent = 'Added dynamically via append()';\nul.append(li);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Creating, Appending, Removing & Replacing Elements` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Creating, Appending, Removing & Replacing Elements` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#tasks li:nth-child(2)",
          "description": "Rendered output includes a valid target element for Creating, Appending, Removing & Replacing Elements."
        },
        {
          "kind": "dom-exists",
          "selector": "#tasks li:nth-child(2)",
          "description": "Structure or style constraint verified for Creating, Appending, Removing & Replacing Elements."
        }
      ],
      "sampleSolution": {
        "html": "<ul id=\"tasks\"><li>Initial item</li></ul>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const ul = document.getElementById('tasks');\nconst li = document.createElement('li');\nli.textContent = 'Added dynamically via append()';\nul.append(li);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Creating, Appending, Removing & Replacing Elements and state its primary syntax or role.",
          "modelAnswer": "`createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!)."
        },
        {
          "marks": 5,
          "question": "Explain why Creating, Appending, Removing & Replacing Elements exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`append` accepts multiple strings/nodes cleanly; inserting an already-mounted node moves rather than duplicates it. Example: `const ul = document.getElementById('tasks');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Creating, Appending, Removing & Replacing Elements` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Creating, Appending, Removing & Replacing Elements in one sentence?",
          "answer": "`createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!)."
        },
        {
          "question": "What common bug happens with Creating, Appending, Removing & Replacing Elements and how do you fix it?",
          "answer": "Destroys attached event listeners and input state on existing sibling nodes."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!).",
        "Why: `append` accepts multiple strings/nodes cleanly; inserting an already-mounted node moves rather than duplicates it.",
        "Watch out: Destroys attached event listeners and input state on existing sibling nodes."
      ],
      "keySyntax": [
        "const ul = document.getElementById('tasks');",
        "const li = document.createElement('li');",
        "li.textContent = 'Added dynamically via append()';"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Creating, Appending, Removing & Replacing Elements.",
          "answer": "`createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!)."
        },
        {
          "prompt": "Fix this mistake: `ul.innerHTML += '<li>New</li>'; // wipes and recreates all existing child nodes & listeners!`",
          "answer": "Create element + `.append(li)` (or `replaceChildren()` for batch resets)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Creating, Appending, Removing & Replacing Elements`?",
      "options": [
        "`createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `repl",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `createElement(tag)` instantiates detached nodes; insert with `append()`, `prepend()`, `before()`, `after()`, `replaceWith()`, or remove cleanly with `el.remove()` (no parent lookup needed!). (`append` accepts multiple strings/nodes cleanly; inserting an already-mounted node moves rather than duplicates it.)"
    },
    "labId": "lab-dom-mutation"
  },
  {
    "id": "m20-l05",
    "moduleId": "m20",
    "order": 5,
    "title": "DOM Traversal (`parentElement`, `closest`, Siblings)",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l04"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "dom"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Travel cleanly between related elements when handling clicks inside nested cards or rows.",
    "definition": "`el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes.",
    "whyItExists": "`closest('tr')` lets one click listener find the exact table row of any clicked Delete button.",
    "syntax": {
      "code": "const btn = document.getElementById('b');\nconst card = btn.closest('.card');\ncard.dataset.active = 'true';",
      "language": "javascript",
      "highlights": [
        "DOM Traversal (`parentElement`, `closest`, Siblings)"
      ]
    },
    "lineByLine": [
      {
        "line": "const btn = document.getElementById('b');",
        "explanation": "Executes or declares `const btn = document.getElementById('b');` as part of `DOM Traversal (`parentElement`, `closest`, Siblings)`."
      },
      {
        "line": "const card = btn.closest('.card');",
        "explanation": "Executes or declares `const card = btn.closest('.card');` as part of `DOM Traversal (`parentElement`, `closest`, Siblings)`."
      },
      {
        "line": "card.dataset.active = 'true';",
        "explanation": "Executes or declares `card.dataset.active = 'true';` as part of `DOM Traversal (`parentElement`, `closest`, Siblings)`."
      }
    ],
    "whenAndWhere": [
      "Use DOM Traversal (`parentElement`, `closest`, Siblings) when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing DOM Traversal (`parentElement`, `closest`, Siblings) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `DOM Traversal (`parentElement`, `closest`, Siblings)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"card\" style=\"padding:10px;border:1px solid #2451e6\"><button id=\"b\">Find Parent Card</button></div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const btn = document.getElementById('b');\nconst card = btn.closest('.card');\ncard.dataset.active = 'true';",
      "description": "Modify the code tabs to observe how `DOM Traversal (`parentElement`, `closest`, Siblings)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "DOM Traversal (`parentElement`, `closest`, Siblings)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built DOM Traversal (`parentElement`, `closest`, Siblings)",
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
        "wrongCode": "btn.parentNode.parentNode.parentNode.remove();",
        "whyItFails": "Brittle chain breaks whenever HTML adds one wrapper `<div>`.",
        "correctedCode": "btn.closest('.card')?.remove();"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: DOM Traversal (`parentElement`, `closest`, Siblings) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for DOM Traversal (`parentElement`, `closest`, Siblings) inside the starter workspace.",
          "hints": [
            "Recall the core role of DOM Traversal (`parentElement`, `closest`, Siblings): `el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes.",
            "Check the syntax key tokens: DOM Traversal (`parentElement`, `closest`, Siblings).",
            "Begin with: const btn = document.getElementById('b');",
            "Full working snippet:\nconst btn = document.getElementById('b');\nconst card = btn.closest('.card');\ncard.dataset.active = 'true';"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card[data-active='true']",
            "description": "Rendered output includes a valid target element for DOM Traversal (`parentElement`, `closest`, Siblings)."
          },
          "solutionSnippet": "const btn = document.getElementById('b');\nconst card = btn.closest('.card');\ncard.dataset.active = 'true';"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for DOM Traversal (`parentElement`, `closest`, Siblings) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"card\" style=\"padding:10px;border:1px solid #2451e6\"><button id=\"b\">Find Parent Card</button></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".card[data-active='true']",
            "description": "Structure or style constraint verified for DOM Traversal (`parentElement`, `closest`, Siblings)."
          },
          "solutionSnippet": "const btn = document.getElementById('b');\nconst card = btn.closest('.card');\ncard.dataset.active = 'true';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `DOM Traversal (`parentElement`, `closest`, Siblings)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `DOM Traversal (`parentElement`, `closest`, Siblings)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".card[data-active='true']",
          "description": "Rendered output includes a valid target element for DOM Traversal (`parentElement`, `closest`, Siblings)."
        },
        {
          "kind": "dom-exists",
          "selector": ".card[data-active='true']",
          "description": "Structure or style constraint verified for DOM Traversal (`parentElement`, `closest`, Siblings)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"card\" style=\"padding:10px;border:1px solid #2451e6\"><button id=\"b\">Find Parent Card</button></div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const btn = document.getElementById('b');\nconst card = btn.closest('.card');\ncard.dataset.active = 'true';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define DOM Traversal (`parentElement`, `closest`, Siblings) and state its primary syntax or role.",
          "modelAnswer": "`el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes."
        },
        {
          "marks": 5,
          "question": "Explain why DOM Traversal (`parentElement`, `closest`, Siblings) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`closest('tr')` lets one click listener find the exact table row of any clicked Delete button. Example: `const btn = document.getElementById('b');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `DOM Traversal (`parentElement`, `closest`, Siblings)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is DOM Traversal (`parentElement`, `closest`, Siblings) in one sentence?",
          "answer": "`el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes."
        },
        {
          "question": "What common bug happens with DOM Traversal (`parentElement`, `closest`, Siblings) and how do you fix it?",
          "answer": "Brittle chain breaks whenever HTML adds one wrapper `<div>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes.",
        "Why: `closest('tr')` lets one click listener find the exact table row of any clicked Delete button.",
        "Watch out: Brittle chain breaks whenever HTML adds one wrapper `<div>`."
      ],
      "keySyntax": [
        "const btn = document.getElementById('b');",
        "const card = btn.closest('.card');",
        "card.dataset.active = 'true';"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of DOM Traversal (`parentElement`, `closest`, Siblings).",
          "answer": "`el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes."
        },
        {
          "prompt": "Fix this mistake: `btn.parentNode.parentNode.parentNode.remove();`",
          "answer": "btn.closest('.card')?.remove();"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `DOM Traversal (`parentElement`, `closest`, Siblings)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `el.closest(css)` walks upward returning self or nearest matching ancestor; `parentElement`, `nextElementSibling`, and `previousElementSibling` walk element relationships skipping text nodes. (`closest('tr')` lets one click listener find the exact table row of any clicked Delete button.)"
    }
  },
  {
    "id": "m20-l06",
    "moduleId": "m20",
    "order": 6,
    "title": "Attributes vs Properties & `dataset`",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l05"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "attributes"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "An HTML attribute lives in markup strings (`getAttribute('value')`), whereas a DOM property reflects live JS state (`input.value`).",
    "definition": "Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes.",
    "whyItExists": "Editing an `<input>` updates `el.value`, NOT `el.getAttribute('value')`!",
    "syntax": {
      "code": "const inp = document.getElementById('box');\ninp.value = 'Edited live';\nconsole.log('Attr:', inp.getAttribute('value'), 'Prop:', inp.value, 'Data:', inp.dataset.role);",
      "language": "javascript",
      "highlights": [
        "Attributes vs Properties & `dataset`"
      ]
    },
    "lineByLine": [
      {
        "line": "const inp = document.getElementById('box');",
        "explanation": "Executes or declares `const inp = document.getElementById('box');` as part of `Attributes vs Properties & `dataset``."
      },
      {
        "line": "inp.value = 'Edited live';",
        "explanation": "Executes or declares `inp.value = 'Edited live';` as part of `Attributes vs Properties & `dataset``."
      },
      {
        "line": "console.log('Attr:', inp.getAttribute('value'), 'Prop:', inp.value, 'Data:', inp.dataset.role);",
        "explanation": "Executes or declares `console.log('Attr:', inp.getAttribute('value'), 'Pro` as part of `Attributes vs Properties & `dataset``."
      }
    ],
    "whenAndWhere": [
      "Use Attributes vs Properties & `dataset` when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Attributes vs Properties & `dataset` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Attributes vs Properties & `dataset`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<input id=\"box\" value=\"Initial\" data-role=\"demo\"><p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const i=document.getElementById('box'); i.value='Live'; document.getElementById('out').textContent=`attr='${i.getAttribute('value')}' prop='${i.value}'`;",
      "description": "Modify the code tabs to observe how `Attributes vs Properties & `dataset`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Attributes vs Properties & `dataset`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Attributes vs Properties & `dataset`",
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
        "wrongCode": "input.dataset.userObj = { name: 'Asha' }; // stores '[object Object]'!",
        "whyItFails": "`dataset` stores strings only—never raw JS objects.",
        "correctedCode": "Keep rich state in JS memory maps and pass simple string IDs in `dataset`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Attributes vs Properties & `dataset` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Attributes vs Properties & `dataset` inside the starter workspace.",
          "hints": [
            "Recall the core role of Attributes vs Properties & `dataset`: Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes.",
            "Check the syntax key tokens: Attributes vs Properties & `dataset`.",
            "Begin with: const inp = document.getElementById('box');",
            "Full working snippet:\nconst inp = document.getElementById('box');\ninp.value = 'Edited live';\nconsole.log('Attr:', inp.getAttribute('value'), 'Prop:', inp.value, 'Data:', inp.dataset.role);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Attributes vs Properties & `dataset`."
          },
          "solutionSnippet": "const inp = document.getElementById('box');\ninp.value = 'Edited live';\nconsole.log('Attr:', inp.getAttribute('value'), 'Prop:', inp.value, 'Data:', inp.dataset.role);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Attributes vs Properties & `dataset` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<input id=\"box\" value=\"Initial\" data-role=\"demo\"><p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Attributes vs Properties & `dataset`."
          },
          "solutionSnippet": "const i=document.getElementById('box'); i.value='Live'; document.getElementById('out').textContent=`attr='${i.getAttribute('value')}' prop='${i.value}'`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Attributes vs Properties & `dataset`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Attributes vs Properties & `dataset`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Attributes vs Properties & `dataset`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Attributes vs Properties & `dataset`."
        }
      ],
      "sampleSolution": {
        "html": "<input id=\"box\" value=\"Initial\" data-role=\"demo\"><p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const i=document.getElementById('box'); i.value='Live'; document.getElementById('out').textContent=`attr='${i.getAttribute('value')}' prop='${i.value}'`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Attributes vs Properties & `dataset` and state its primary syntax or role.",
          "modelAnswer": "Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes."
        },
        {
          "marks": 5,
          "question": "Explain why Attributes vs Properties & `dataset` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Editing an `<input>` updates `el.value`, NOT `el.getAttribute('value')`! Example: `const inp = document.getElementById('box');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Attributes vs Properties & `dataset`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Attributes vs Properties & `dataset` in one sentence?",
          "answer": "Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes."
        },
        {
          "question": "What common bug happens with Attributes vs Properties & `dataset` and how do you fix it?",
          "answer": "`dataset` stores strings only—never raw JS objects."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes.",
        "Why: Editing an `<input>` updates `el.value`, NOT `el.getAttribute('value')`!",
        "Watch out: `dataset` stores strings only—never raw JS objects."
      ],
      "keySyntax": [
        "const inp = document.getElementById('box');",
        "inp.value = 'Edited live';",
        "console.log('Attr:', inp.getAttribute('value'), 'Prop:', inp.value, 'Data:', inp.dataset.role);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Attributes vs Properties & `dataset`.",
          "answer": "Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes."
        },
        {
          "prompt": "Fix this mistake: `input.dataset.userObj = { name: 'Asha' }; // stores '[object Object]'!`",
          "answer": "Keep rich state in JS memory maps and pass simple string IDs in `dataset`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Attributes vs Properties & `dataset``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` map",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Attributes initialize default values; live properties (`value`, `checked`) track user edits; `el.dataset.myKey` maps cleanly to `data-my-key` string attributes. (Editing an `<input>` updates `el.value`, NOT `el.getAttribute('value')`!)"
    }
  },
  {
    "id": "m20-l07",
    "moduleId": "m20",
    "order": 7,
    "title": "`classList` vs Inline `style` & Layout Thrashing",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l06"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "`classlist`"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Toggle visual states cleanly using `el.classList.add/remove/toggle/contains` instead of repeating `el.style.*` assignments.",
    "definition": "`classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout.",
    "whyItExists": "Reading `el.offsetHeight` inside a loop immediately after writing `el.style.width` forces browser layout recalculation on every iteration!",
    "syntax": {
      "code": "const card = document.getElementById('card');\ncard.classList.toggle('active');",
      "language": "javascript",
      "highlights": [
        "`classList` vs Inline `style` & Layout Thrashing"
      ]
    },
    "lineByLine": [
      {
        "line": "const card = document.getElementById('card');",
        "explanation": "Executes or declares `const card = document.getElementById('card');` as part of ``classList` vs Inline `style` & Layout Thrashing`."
      },
      {
        "line": "card.classList.toggle('active');",
        "explanation": "Executes or declares `card.classList.toggle('active');` as part of ``classList` vs Inline `style` & Layout Thrashing`."
      }
    ],
    "whenAndWhere": [
      "Use `classList` vs Inline `style` & Layout Thrashing when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `classList` vs Inline `style` & Layout Thrashing for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``classList` vs Inline `style` & Layout Thrashing` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div id=\"card\" style=\"padding:12px;border:1px solid #cbd5e1\">ClassList Active Toggle</div>",
      "css": ".active { border-color: #2451e6 !important; background: #ebf0fe; font-weight: 700; }",
      "js": "const card = document.getElementById('card');\ncard.classList.toggle('active');",
      "description": "Modify the code tabs to observe how ``classList` vs Inline `style` & Layout Thrashing` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`classList` vs Inline `style` & Layout Thrashing",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `classList` vs Inline `style` & Layout Thrashing",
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
        "wrongCode": "el.className = 'active'; // overwrites ALL other existing classes on el!",
        "whyItFails": "Replaces existing layout/utility classes cleanly preserved by `classList.add()`.",
        "correctedCode": "el.classList.add('active');"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `classList` vs Inline `style` & Layout Thrashing -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `classList` vs Inline `style` & Layout Thrashing inside the starter workspace.",
          "hints": [
            "Recall the core role of `classList` vs Inline `style` & Layout Thrashing: `classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout.",
            "Check the syntax key tokens: `classList` vs Inline `style` & Layout Thrashing.",
            "Begin with: const card = document.getElementById('card');",
            "Full working snippet:\nconst card = document.getElementById('card');\ncard.classList.toggle('active');"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#card.active",
            "description": "Rendered output includes a valid target element for `classList` vs Inline `style` & Layout Thrashing."
          },
          "solutionSnippet": "const card = document.getElementById('card');\ncard.classList.toggle('active');"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `classList` vs Inline `style` & Layout Thrashing and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div id=\"card\" style=\"padding:12px;border:1px solid #cbd5e1\">ClassList Active Toggle</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#card.active",
            "description": "Structure or style constraint verified for `classList` vs Inline `style` & Layout Thrashing."
          },
          "solutionSnippet": "const card = document.getElementById('card');\ncard.classList.toggle('active');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``classList` vs Inline `style` & Layout Thrashing` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``classList` vs Inline `style` & Layout Thrashing` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#card.active",
          "description": "Rendered output includes a valid target element for `classList` vs Inline `style` & Layout Thrashing."
        },
        {
          "kind": "dom-exists",
          "selector": "#card.active",
          "description": "Structure or style constraint verified for `classList` vs Inline `style` & Layout Thrashing."
        }
      ],
      "sampleSolution": {
        "html": "<div id=\"card\" style=\"padding:12px;border:1px solid #cbd5e1\">ClassList Active Toggle</div>",
        "css": ".active { border-color: #2451e6 !important; background: #ebf0fe; font-weight: 700; }",
        "js": "const card = document.getElementById('card');\ncard.classList.toggle('active');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `classList` vs Inline `style` & Layout Thrashing and state its primary syntax or role.",
          "modelAnswer": "`classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout."
        },
        {
          "marks": 5,
          "question": "Explain why `classList` vs Inline `style` & Layout Thrashing exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Reading `el.offsetHeight` inside a loop immediately after writing `el.style.width` forces browser layout recalculation on every iteration! Example: `const card = document.getElementById('card');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``classList` vs Inline `style` & Layout Thrashing` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `classList` vs Inline `style` & Layout Thrashing in one sentence?",
          "answer": "`classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout."
        },
        {
          "question": "What common bug happens with `classList` vs Inline `style` & Layout Thrashing and how do you fix it?",
          "answer": "Replaces existing layout/utility classes cleanly preserved by `classList.add()`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout.",
        "Why: Reading `el.offsetHeight` inside a loop immediately after writing `el.style.width` forces browser layout recalculation on every iteration!",
        "Watch out: Replaces existing layout/utility classes cleanly preserved by `classList.add()`."
      ],
      "keySyntax": [
        "const card = document.getElementById('card');",
        "card.classList.toggle('active');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `classList` vs Inline `style` & Layout Thrashing.",
          "answer": "`classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout."
        },
        {
          "prompt": "Fix this mistake: `el.className = 'active'; // overwrites ALL other existing classes on el!`",
          "answer": "el.classList.add('active');"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``classList` vs Inline `style` & Layout Thrashing`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM rea"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `classList` manages space-separated classes atomically keeping styling inside stylesheets (CSP safe); batch DOM reads and writes to avoid forced synchronous layout. (Reading `el.offsetHeight` inside a loop immediately after writing `el.style.width` forces browser layout recalculation on every iteration!)"
    }
  },
  {
    "id": "m20-l08",
    "moduleId": "m20",
    "order": 8,
    "title": "Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l07"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "dynamic"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Construct multiple table rows in a `DocumentFragment` or batch `append(...rows)` so the browser updates layout once instead of 50 times.",
    "definition": "Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes.",
    "whyItExists": "Directly answers Chapter 64's practical timetable add-row exam question cleanly.",
    "syntax": {
      "code": "const tbody = document.getElementById('rows');\nconst tr = document.createElement('tr');\n['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });\ntbody.append(tr);",
      "language": "javascript",
      "highlights": [
        "Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)"
      ]
    },
    "lineByLine": [
      {
        "line": "const tbody = document.getElementById('rows');",
        "explanation": "Executes or declares `const tbody = document.getElementById('rows');` as part of `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)`."
      },
      {
        "line": "const tr = document.createElement('tr');",
        "explanation": "Executes or declares `const tr = document.createElement('tr');` as part of `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)`."
      },
      {
        "line": "['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });",
        "explanation": "Executes or declares `['11:00', 'Web Lab'].forEach(txt => { const td = doc` as part of `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)`."
      },
      {
        "line": "tbody.append(tr);",
        "explanation": "Executes or declares `tbody.append(tr);` as part of `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)`."
      }
    ],
    "whenAndWhere": [
      "Use Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<table border=\"1\" style=\"border-collapse:collapse;width:100%\"><tbody id=\"rows\"><tr><td>09:30</td><td>Lecture</td></tr></tbody></table>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const tbody = document.getElementById('rows');\nconst tr = document.createElement('tr');\n['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });\ntbody.append(tr);",
      "description": "Modify the code tabs to observe how `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)",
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
        "wrongCode": "rowHtml = `<tr><td>${userTime}</td></tr>`; tbody.innerHTML += rowHtml;",
        "whyItFails": "Allows HTML injection from `userTime` and destroys existing row state.",
        "correctedCode": "Build `<tr>`/`<td>` with `createElement` + `textContent`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Dynamic Timetables & Safe Batch DOM (`DocumentFragment`): Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes.",
            "Check the syntax key tokens: Dynamic Timetables & Safe Batch DOM (`DocumentFragment`).",
            "Begin with: const tbody = document.getElementById('rows');",
            "Full working snippet:\nconst tbody = document.getElementById('rows');\nconst tr = document.createElement('tr');\n['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });\ntbody.append(tr);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#rows tr:nth-child(2)",
            "description": "Rendered output includes a valid target element for Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)."
          },
          "solutionSnippet": "const tbody = document.getElementById('rows');\nconst tr = document.createElement('tr');\n['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });\ntbody.append(tr);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<table border=\"1\" style=\"border-collapse:collapse;width:100%\"><tbody id=\"rows\"><tr><td>09:30</td><td>Lecture</td></tr></tbody></table>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#rows tr:nth-child(2)",
            "description": "Structure or style constraint verified for Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)."
          },
          "solutionSnippet": "const tbody = document.getElementById('rows');\nconst tr = document.createElement('tr');\n['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });\ntbody.append(tr);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#rows tr:nth-child(2)",
          "description": "Rendered output includes a valid target element for Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)."
        },
        {
          "kind": "dom-exists",
          "selector": "#rows tr:nth-child(2)",
          "description": "Structure or style constraint verified for Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)."
        }
      ],
      "sampleSolution": {
        "html": "<table border=\"1\" style=\"border-collapse:collapse;width:100%\"><tbody id=\"rows\"><tr><td>09:30</td><td>Lecture</td></tr></tbody></table>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const tbody = document.getElementById('rows');\nconst tr = document.createElement('tr');\n['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });\ntbody.append(tr);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) and state its primary syntax or role.",
          "modelAnswer": "Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes."
        },
        {
          "marks": 5,
          "question": "Explain why Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Directly answers Chapter 64's practical timetable add-row exam question cleanly. Example: `const tbody = document.getElementById('rows');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) in one sentence?",
          "answer": "Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes."
        },
        {
          "question": "What common bug happens with Dynamic Timetables & Safe Batch DOM (`DocumentFragment`) and how do you fix it?",
          "answer": "Allows HTML injection from `userTime` and destroys existing row state."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes.",
        "Why: Directly answers Chapter 64's practical timetable add-row exam question cleanly.",
        "Watch out: Allows HTML injection from `userTime` and destroys existing row state."
      ],
      "keySyntax": [
        "const tbody = document.getElementById('rows');",
        "const tr = document.createElement('tr');",
        "['11:00', 'Web Lab'].forEach(txt => { const td = document.createElement('td'); td.textContent = txt; tr.append(td); });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Dynamic Timetables & Safe Batch DOM (`DocumentFragment`).",
          "answer": "Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes."
        },
        {
          "prompt": "Fix this mistake: `rowHtml = `<tr><td>${userTime}</td></tr>`; tbody.innerHTML += rowHtml;`",
          "answer": "Build `<tr>`/`<td>` with `createElement` + `textContent`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Dynamic Timetables & Safe Batch DOM (`DocumentFragment`)`?",
      "options": [
        "Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation w",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Using `DocumentFragment` or array `append(...nodes)` inserts multiple generated elements in a single DOM mutation without extra wrapper nodes. (Directly answers Chapter 64's practical timetable add-row exam question cleanly.)"
    }
  },
  {
    "id": "m20-l09",
    "moduleId": "m20",
    "order": 9,
    "title": "Attributes Security & `matches()` Testing",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l08"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "attributes"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Verify element selectors dynamically via `el.matches(css)` while blocking event attributes (`on*`) on untrusted strings.",
    "definition": "`el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments.",
    "whyItExists": "Defense-in-depth Layer 2 from Chapter 27.7.",
    "syntax": {
      "code": "const el = document.getElementById('btn');\nconsole.log('Matches .primary:', el.matches('.primary'));",
      "language": "javascript",
      "highlights": [
        "Attributes Security & `matches()` Testing"
      ]
    },
    "lineByLine": [
      {
        "line": "const el = document.getElementById('btn');",
        "explanation": "Executes or declares `const el = document.getElementById('btn');` as part of `Attributes Security & `matches()` Testing`."
      },
      {
        "line": "console.log('Matches .primary:', el.matches('.primary'));",
        "explanation": "Executes or declares `console.log('Matches .primary:', el.matches('.primar` as part of `Attributes Security & `matches()` Testing`."
      }
    ],
    "whenAndWhere": [
      "Use Attributes Security & `matches()` Testing when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Attributes Security & `matches()` Testing for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Attributes Security & `matches()` Testing` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button id=\"btn\" class=\"primary\">Safe Button</button>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const el = document.getElementById('btn');\nconsole.log('Matches .primary:', el.matches('.primary'));",
      "description": "Modify the code tabs to observe how `Attributes Security & `matches()` Testing` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Attributes Security & `matches()` Testing",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Attributes Security & `matches()` Testing",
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
        "wrongCode": "btn.setAttribute('onclick', userCallback);",
        "whyItFails": "Evaluates strings as code (`script-src-attr` sink).",
        "correctedCode": "btn.addEventListener('click', handlerFn);"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Attributes Security & `matches()` Testing -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Attributes Security & `matches()` Testing inside the starter workspace.",
          "hints": [
            "Recall the core role of Attributes Security & `matches()` Testing: `el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments.",
            "Check the syntax key tokens: Attributes Security & `matches()` Testing.",
            "Begin with: const el = document.getElementById('btn');",
            "Full working snippet:\nconst el = document.getElementById('btn');\nconsole.log('Matches .primary:', el.matches('.primary'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button.primary",
            "description": "Rendered output includes a valid target element for Attributes Security & `matches()` Testing."
          },
          "solutionSnippet": "const el = document.getElementById('btn');\nconsole.log('Matches .primary:', el.matches('.primary'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Attributes Security & `matches()` Testing and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button id=\"btn\" class=\"primary\">Safe Button</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "button.primary",
            "description": "Structure or style constraint verified for Attributes Security & `matches()` Testing."
          },
          "solutionSnippet": "const el = document.getElementById('btn');\nconsole.log('Matches .primary:', el.matches('.primary'));"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Attributes Security & `matches()` Testing` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Attributes Security & `matches()` Testing` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "button.primary",
          "description": "Rendered output includes a valid target element for Attributes Security & `matches()` Testing."
        },
        {
          "kind": "dom-exists",
          "selector": "button.primary",
          "description": "Structure or style constraint verified for Attributes Security & `matches()` Testing."
        }
      ],
      "sampleSolution": {
        "html": "<button id=\"btn\" class=\"primary\">Safe Button</button>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const el = document.getElementById('btn');\nconsole.log('Matches .primary:', el.matches('.primary'));"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Attributes Security & `matches()` Testing and state its primary syntax or role.",
          "modelAnswer": "`el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments."
        },
        {
          "marks": 5,
          "question": "Explain why Attributes Security & `matches()` Testing exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Defense-in-depth Layer 2 from Chapter 27.7. Example: `const el = document.getElementById('btn');`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Attributes Security & `matches()` Testing` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Attributes Security & `matches()` Testing in one sentence?",
          "answer": "`el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments."
        },
        {
          "question": "What common bug happens with Attributes Security & `matches()` Testing and how do you fix it?",
          "answer": "Evaluates strings as code (`script-src-attr` sink)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments.",
        "Why: Defense-in-depth Layer 2 from Chapter 27.7.",
        "Watch out: Evaluates strings as code (`script-src-attr` sink)."
      ],
      "keySyntax": [
        "const el = document.getElementById('btn');",
        "console.log('Matches .primary:', el.matches('.primary'));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Attributes Security & `matches()` Testing.",
          "answer": "`el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments."
        },
        {
          "prompt": "Fix this mistake: `btn.setAttribute('onclick', userCallback);`",
          "answer": "btn.addEventListener('click', handlerFn);"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Attributes Security & `matches()` Testing`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or un",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `el.matches(selector)` returns boolean membership cleanly; safe DOM APIs avoid `setAttribute('onclick', ...)` or untrusted `href` assignments. (Defense-in-depth Layer 2 from Chapter 27.7.)"
    }
  },
  {
    "id": "m20-l10",
    "moduleId": "m20",
    "order": 10,
    "title": "DOM Manipulation Capstone: Synchronized List Builder",
    "subject": "browser",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m20-l09"
    ],
    "bookRef": {
      "chapters": [
        43
      ],
      "pages": "311-314"
    },
    "tags": [
      "browser",
      "dom"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Combine `createElement`, `textContent`, `classList`, and `replaceChildren()` into a state-driven list renderer.",
    "definition": "Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs.",
    "whyItExists": "Prepares directly for Vanilla JS Interactive Projects and React mental models.",
    "syntax": {
      "code": "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];\nconst list = document.getElementById('ul');\nlist.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));",
      "language": "javascript",
      "highlights": [
        "DOM Manipulation Capstone: Synchronized List Builder"
      ]
    },
    "lineByLine": [
      {
        "line": "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];",
        "explanation": "Executes or declares `const topics = ['DOM Tree', 'Safe textContent', 'Eve` as part of `DOM Manipulation Capstone: Synchronized List Builder`."
      },
      {
        "line": "const list = document.getElementById('ul');",
        "explanation": "Executes or declares `const list = document.getElementById('ul');` as part of `DOM Manipulation Capstone: Synchronized List Builder`."
      },
      {
        "line": "list.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));",
        "explanation": "Executes or declares `list.replaceChildren(...topics.map(t => { const li =` as part of `DOM Manipulation Capstone: Synchronized List Builder`."
      }
    ],
    "whenAndWhere": [
      "Use DOM Manipulation Capstone: Synchronized List Builder when implementing standard BROWSER structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing DOM Manipulation Capstone: Synchronized List Builder for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `DOM Manipulation Capstone: Synchronized List Builder` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<ul id=\"ul\"></ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];\nconst list = document.getElementById('ul');\nlist.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));",
      "description": "Modify the code tabs to observe how `DOM Manipulation Capstone: Synchronized List Builder` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "DOM Manipulation Capstone: Synchronized List Builder",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built DOM Manipulation Capstone: Synchronized List Builder",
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
        "wrongCode": "/* Mutating DOM manually in 6 places without re-rendering from clean state array */",
        "whyItFails": "Leads to inconsistent counts and ghost UI nodes.",
        "correctedCode": "Keep state in JS arrays and render cleanly via `replaceChildren`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: DOM Manipulation Capstone: Synchronized List Builder -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for DOM Manipulation Capstone: Synchronized List Builder inside the starter workspace.",
          "hints": [
            "Recall the core role of DOM Manipulation Capstone: Synchronized List Builder: Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs.",
            "Check the syntax key tokens: DOM Manipulation Capstone: Synchronized List Builder.",
            "Begin with: const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];",
            "Full working snippet:\nconst topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];\nconst list = document.getElementById('ul');\nlist.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#ul li",
            "description": "Rendered output includes a valid target element for DOM Manipulation Capstone: Synchronized List Builder."
          },
          "solutionSnippet": "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];\nconst list = document.getElementById('ul');\nlist.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for DOM Manipulation Capstone: Synchronized List Builder and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<ul id=\"ul\"></ul>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#ul li",
            "description": "Structure or style constraint verified for DOM Manipulation Capstone: Synchronized List Builder."
          },
          "solutionSnippet": "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];\nconst list = document.getElementById('ul');\nlist.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `DOM Manipulation Capstone: Synchronized List Builder` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `DOM Manipulation Capstone: Synchronized List Builder` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#ul li",
          "description": "Rendered output includes a valid target element for DOM Manipulation Capstone: Synchronized List Builder."
        },
        {
          "kind": "dom-exists",
          "selector": "#ul li",
          "description": "Structure or style constraint verified for DOM Manipulation Capstone: Synchronized List Builder."
        }
      ],
      "sampleSolution": {
        "html": "<ul id=\"ul\"></ul>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];\nconst list = document.getElementById('ul');\nlist.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define DOM Manipulation Capstone: Synchronized List Builder and state its primary syntax or role.",
          "modelAnswer": "Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs."
        },
        {
          "marks": 5,
          "question": "Explain why DOM Manipulation Capstone: Synchronized List Builder exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Prepares directly for Vanilla JS Interactive Projects and React mental models. Example: `const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `DOM Manipulation Capstone: Synchronized List Builder` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is DOM Manipulation Capstone: Synchronized List Builder in one sentence?",
          "answer": "Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs."
        },
        {
          "question": "What common bug happens with DOM Manipulation Capstone: Synchronized List Builder and how do you fix it?",
          "answer": "Leads to inconsistent counts and ghost UI nodes."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs.",
        "Why: Prepares directly for Vanilla JS Interactive Projects and React mental models.",
        "Watch out: Leads to inconsistent counts and ghost UI nodes."
      ],
      "keySyntax": [
        "const topics = ['DOM Tree', 'Safe textContent', 'Event Delegation'];",
        "const list = document.getElementById('ul');",
        "list.replaceChildren(...topics.map(t => { const li = document.createElement('li'); li.textContent = t; return li; }));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of DOM Manipulation Capstone: Synchronized List Builder.",
          "answer": "Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs."
        },
        {
          "prompt": "Fix this mistake: `/* Mutating DOM manually in 6 places without re-rendering from clean state array */`",
          "answer": "Keep state in JS arrays and render cleanly via `replaceChildren`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `DOM Manipulation Capstone: Synchronized List Builder`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs.",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Single-source-of-truth state arrays rendered into semantic `<ul>` elements prevent stale DOM synchronization bugs. (Prepares directly for Vanilla JS Interactive Projects and React mental models.)"
    }
  }
];
