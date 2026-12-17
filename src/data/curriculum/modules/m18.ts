import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m18-l01",
    "moduleId": "m18",
    "order": 1,
    "title": "Function Declarations vs Expressions vs Arrow Functions",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "function"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Functions are first-class values in JavaScript—assignable to variables, passable as arguments, and returnable from factories.",
    "definition": "Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`).",
    "whyItExists": "Using `function` vs arrow inside event handlers or methods changes how `this` binds.",
    "syntax": {
      "code": "function square(x) { return x * x; }\nconst cube = (x) => x ** 3;\nconsole.log(square(4), cube(3));",
      "language": "javascript",
      "highlights": [
        "Function Declarations vs Expressions vs Arrow Functions"
      ]
    },
    "lineByLine": [
      {
        "line": "function square(x) { return x * x; }",
        "explanation": "Executes or declares `function square(x) { return x * x; }` as part of `Function Declarations vs Expressions vs Arrow Functions`."
      },
      {
        "line": "const cube = (x) => x ** 3;",
        "explanation": "Executes or declares `const cube = (x) => x ** 3;` as part of `Function Declarations vs Expressions vs Arrow Functions`."
      },
      {
        "line": "console.log(square(4), cube(3));",
        "explanation": "Executes or declares `console.log(square(4), cube(3));` as part of `Function Declarations vs Expressions vs Arrow Functions`."
      }
    ],
    "whenAndWhere": [
      "Use Function Declarations vs Expressions vs Arrow Functions when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Function Declarations vs Expressions vs Arrow Functions for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Function Declarations vs Expressions vs Arrow Functions` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const sq = x => x * x; document.getElementById('out').textContent = 'sq(5) = ' + sq(5);",
      "description": "Modify the code tabs to observe how `Function Declarations vs Expressions vs Arrow Functions` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Function Declarations vs Expressions vs Arrow Functions",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Function Declarations vs Expressions vs Arrow Functions",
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
        "wrongCode": "const makeObj = id => { id: id }; // returns undefined!",
        "whyItFails": "Braces `{}` start a function body block, not an object literal!",
        "correctedCode": "const makeObj = id => ({ id });"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Function Declarations vs Expressions vs Arrow Functions -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Function Declarations vs Expressions vs Arrow Functions inside the starter workspace.",
          "hints": [
            "Recall the core role of Function Declarations vs Expressions vs Arrow Functions: Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`).",
            "Check the syntax key tokens: Function Declarations vs Expressions vs Arrow Functions.",
            "Begin with: function square(x) { return x * x; }",
            "Full working snippet:\nfunction square(x) { return x * x; }\nconst cube = (x) => x ** 3;\nconsole.log(square(4), cube(3));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Function Declarations vs Expressions vs Arrow Functions."
          },
          "solutionSnippet": "function square(x) { return x * x; }\nconst cube = (x) => x ** 3;\nconsole.log(square(4), cube(3));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Function Declarations vs Expressions vs Arrow Functions and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Function Declarations vs Expressions vs Arrow Functions."
          },
          "solutionSnippet": "const sq = x => x * x; document.getElementById('out').textContent = 'sq(5) = ' + sq(5);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Function Declarations vs Expressions vs Arrow Functions` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Function Declarations vs Expressions vs Arrow Functions` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Function Declarations vs Expressions vs Arrow Functions."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Function Declarations vs Expressions vs Arrow Functions."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const sq = x => x * x; document.getElementById('out').textContent = 'sq(5) = ' + sq(5);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Function Declarations vs Expressions vs Arrow Functions and state its primary syntax or role.",
          "modelAnswer": "Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`)."
        },
        {
          "marks": 5,
          "question": "Explain why Function Declarations vs Expressions vs Arrow Functions exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Using `function` vs arrow inside event handlers or methods changes how `this` binds. Example: `function square(x) { return x * x; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Function Declarations vs Expressions vs Arrow Functions` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Function Declarations vs Expressions vs Arrow Functions in one sentence?",
          "answer": "Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`)."
        },
        {
          "question": "What common bug happens with Function Declarations vs Expressions vs Arrow Functions and how do you fix it?",
          "answer": "Braces `{}` start a function body block, not an object literal!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`).",
        "Why: Using `function` vs arrow inside event handlers or methods changes how `this` binds.",
        "Watch out: Braces `{}` start a function body block, not an object literal!"
      ],
      "keySyntax": [
        "function square(x) { return x * x; }",
        "const cube = (x) => x ** 3;",
        "console.log(square(4), cube(3));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Function Declarations vs Expressions vs Arrow Functions.",
          "answer": "Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`)."
        },
        {
          "prompt": "Fix this mistake: `const makeObj = id => { id: id }; // returns undefined!`",
          "answer": "const makeObj = id => ({ id });"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Function Declarations vs Expressions vs Arrow Functions`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x ",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Function declarations hoist before execution; expressions follow `const`/`let` TDZ rules; arrow functions (`x => x * 2`) offer concise syntax while capturing surrounding lexical `this` (cannot use `new`). (Using `function` vs arrow inside event handlers or methods changes how `this` binds.)"
    },
    "labId": "lab-function-execution"
  },
  {
    "id": "m18-l02",
    "moduleId": "m18",
    "order": 2,
    "title": "Parameters, Default Values, Rest (`...`) & Callbacks",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l01"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "parameters,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Customize reusable behavior cleanly with fallback parameters, variadic rest collectors, and callback functions.",
    "definition": "Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later.",
    "whyItExists": "Passing `applyDiscount(100, null)` does NOT trigger `tax = 0.18` default!",
    "syntax": {
      "code": "const total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);\nconst sum = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(total(100), sum(10, 20, 30));",
      "language": "javascript",
      "highlights": [
        "Parameters, Default Values, Rest (`...`) & Callbacks"
      ]
    },
    "lineByLine": [
      {
        "line": "const total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);",
        "explanation": "Executes or declares `const total = (price, tax = 0.18) => +(price * (1 + ` as part of `Parameters, Default Values, Rest (`...`) & Callbacks`."
      },
      {
        "line": "const sum = (...nums) => nums.reduce((a, b) => a + b, 0);",
        "explanation": "Executes or declares `const sum = (...nums) => nums.reduce((a, b) => a + b` as part of `Parameters, Default Values, Rest (`...`) & Callbacks`."
      },
      {
        "line": "console.log(total(100), sum(10, 20, 30));",
        "explanation": "Executes or declares `console.log(total(100), sum(10, 20, 30));` as part of `Parameters, Default Values, Rest (`...`) & Callbacks`."
      }
    ],
    "whenAndWhere": [
      "Use Parameters, Default Values, Rest (`...`) & Callbacks when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Parameters, Default Values, Rest (`...`) & Callbacks for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Parameters, Default Values, Rest (`...`) & Callbacks` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const sum = (...xs) => xs.reduce((a,b)=>a+b,0); document.getElementById('out').textContent = 'sum(5,10,15)=' + sum(5,10,15);",
      "description": "Modify the code tabs to observe how `Parameters, Default Values, Rest (`...`) & Callbacks` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Parameters, Default Values, Rest (`...`) & Callbacks",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Parameters, Default Values, Rest (`...`) & Callbacks",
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
        "wrongCode": "function f(...a, last) {} // syntax error",
        "whyItFails": "Rest parameter MUST always be the final parameter.",
        "correctedCode": "function f(first, ...rest) {}"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Parameters, Default Values, Rest (`...`) & Callbacks -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Parameters, Default Values, Rest (`...`) & Callbacks inside the starter workspace.",
          "hints": [
            "Recall the core role of Parameters, Default Values, Rest (`...`) & Callbacks: Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later.",
            "Check the syntax key tokens: Parameters, Default Values, Rest (`...`) & Callbacks.",
            "Begin with: const total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);",
            "Full working snippet:\nconst total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);\nconst sum = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(total(100), sum(10, 20, 30));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Parameters, Default Values, Rest (`...`) & Callbacks."
          },
          "solutionSnippet": "const total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);\nconst sum = (...nums) => nums.reduce((a, b) => a + b, 0);\nconsole.log(total(100), sum(10, 20, 30));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Parameters, Default Values, Rest (`...`) & Callbacks and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Parameters, Default Values, Rest (`...`) & Callbacks."
          },
          "solutionSnippet": "const sum = (...xs) => xs.reduce((a,b)=>a+b,0); document.getElementById('out').textContent = 'sum(5,10,15)=' + sum(5,10,15);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Parameters, Default Values, Rest (`...`) & Callbacks` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Parameters, Default Values, Rest (`...`) & Callbacks` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Parameters, Default Values, Rest (`...`) & Callbacks."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Parameters, Default Values, Rest (`...`) & Callbacks."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const sum = (...xs) => xs.reduce((a,b)=>a+b,0); document.getElementById('out').textContent = 'sum(5,10,15)=' + sum(5,10,15);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Parameters, Default Values, Rest (`...`) & Callbacks and state its primary syntax or role.",
          "modelAnswer": "Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later."
        },
        {
          "marks": 5,
          "question": "Explain why Parameters, Default Values, Rest (`...`) & Callbacks exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Passing `applyDiscount(100, null)` does NOT trigger `tax = 0.18` default! Example: `const total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Parameters, Default Values, Rest (`...`) & Callbacks` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Parameters, Default Values, Rest (`...`) & Callbacks in one sentence?",
          "answer": "Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later."
        },
        {
          "question": "What common bug happens with Parameters, Default Values, Rest (`...`) & Callbacks and how do you fix it?",
          "answer": "Rest parameter MUST always be the final parameter."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later.",
        "Why: Passing `applyDiscount(100, null)` does NOT trigger `tax = 0.18` default!",
        "Watch out: Rest parameter MUST always be the final parameter."
      ],
      "keySyntax": [
        "const total = (price, tax = 0.18) => +(price * (1 + tax)).toFixed(2);",
        "const sum = (...nums) => nums.reduce((a, b) => a + b, 0);",
        "console.log(total(100), sum(10, 20, 30));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Parameters, Default Values, Rest (`...`) & Callbacks.",
          "answer": "Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later."
        },
        {
          "prompt": "Fix this mistake: `function f(...a, last) {} // syntax error`",
          "answer": "function f(first, ...rest) {}"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Parameters, Default Values, Rest (`...`) & Callbacks`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining argu",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Default parameters apply only when an argument is `undefined` (not `null`); rest (`...args`) bundles remaining arguments into a real Array; callbacks execute passed functions later. (Passing `applyDiscount(100, null)` does NOT trigger `tax = 0.18` default!)"
    }
  },
  {
    "id": "m18-l03",
    "moduleId": "m18",
    "order": 3,
    "title": "Scope, Hoisting & Recursion Fundamentals",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l02"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "scope,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "JavaScript resolves variable names outward through nested lexical scopes, and supports base-case recursive calls on nested trees.",
    "definition": "Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case.",
    "whyItExists": "Missing a base case in recursion overflows the call stack (`RangeError: Maximum call stack size exceeded`).",
    "syntax": {
      "code": "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log('5! =', factorial(5));",
      "language": "javascript",
      "highlights": [
        "Scope, Hoisting & Recursion Fundamentals"
      ]
    },
    "lineByLine": [
      {
        "line": "function factorial(n) {",
        "explanation": "Executes or declares `function factorial(n) {` as part of `Scope, Hoisting & Recursion Fundamentals`."
      },
      {
        "line": "if (n <= 1) return 1;",
        "explanation": "Executes or declares `if (n <= 1) return 1;` as part of `Scope, Hoisting & Recursion Fundamentals`."
      },
      {
        "line": "return n * factorial(n - 1);",
        "explanation": "Executes or declares `return n * factorial(n - 1);` as part of `Scope, Hoisting & Recursion Fundamentals`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Scope, Hoisting & Recursion Fundamentals`."
      },
      {
        "line": "console.log('5! =', factorial(5));",
        "explanation": "Executes or declares `console.log('5! =', factorial(5));` as part of `Scope, Hoisting & Recursion Fundamentals`."
      }
    ],
    "whenAndWhere": [
      "Use Scope, Hoisting & Recursion Fundamentals when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Scope, Hoisting & Recursion Fundamentals for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Scope, Hoisting & Recursion Fundamentals` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const fact = n => n <= 1 ? 1 : n * fact(n - 1); document.getElementById('out').textContent = '5! = ' + fact(5);",
      "description": "Modify the code tabs to observe how `Scope, Hoisting & Recursion Fundamentals` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Scope, Hoisting & Recursion Fundamentals",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Scope, Hoisting & Recursion Fundamentals",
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
        "wrongCode": "const countdown = n => countdown(n - 1); // infinite recursion crash",
        "whyItFails": "Zero stopping base case exhausts stack frames.",
        "correctedCode": "Add `if (n <= 0) return;` before recursive call."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Scope, Hoisting & Recursion Fundamentals -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Scope, Hoisting & Recursion Fundamentals inside the starter workspace.",
          "hints": [
            "Recall the core role of Scope, Hoisting & Recursion Fundamentals: Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case.",
            "Check the syntax key tokens: Scope, Hoisting & Recursion Fundamentals.",
            "Begin with: function factorial(n) {",
            "Full working snippet:\nfunction factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log('5! =', factorial(5));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Scope, Hoisting & Recursion Fundamentals."
          },
          "solutionSnippet": "function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log('5! =', factorial(5));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Scope, Hoisting & Recursion Fundamentals and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Scope, Hoisting & Recursion Fundamentals."
          },
          "solutionSnippet": "const fact = n => n <= 1 ? 1 : n * fact(n - 1); document.getElementById('out').textContent = '5! = ' + fact(5);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Scope, Hoisting & Recursion Fundamentals` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Scope, Hoisting & Recursion Fundamentals` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Scope, Hoisting & Recursion Fundamentals."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Scope, Hoisting & Recursion Fundamentals."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const fact = n => n <= 1 ? 1 : n * fact(n - 1); document.getElementById('out').textContent = '5! = ' + fact(5);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Scope, Hoisting & Recursion Fundamentals and state its primary syntax or role.",
          "modelAnswer": "Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case."
        },
        {
          "marks": 5,
          "question": "Explain why Scope, Hoisting & Recursion Fundamentals exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Missing a base case in recursion overflows the call stack (`RangeError: Maximum call stack size exceeded`). Example: `function factorial(n) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Scope, Hoisting & Recursion Fundamentals` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Scope, Hoisting & Recursion Fundamentals in one sentence?",
          "answer": "Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case."
        },
        {
          "question": "What common bug happens with Scope, Hoisting & Recursion Fundamentals and how do you fix it?",
          "answer": "Zero stopping base case exhausts stack frames."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case.",
        "Why: Missing a base case in recursion overflows the call stack (`RangeError: Maximum call stack size exceeded`).",
        "Watch out: Zero stopping base case exhausts stack frames."
      ],
      "keySyntax": [
        "function factorial(n) {",
        "if (n <= 1) return 1;",
        "return n * factorial(n - 1);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Scope, Hoisting & Recursion Fundamentals.",
          "answer": "Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case."
        },
        {
          "prompt": "Fix this mistake: `const countdown = n => countdown(n - 1); // infinite recursion crash`",
          "answer": "Add `if (n <= 0) return;` before recursive call."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Scope, Hoisting & Recursion Fundamentals`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before eva"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Lexical scope binds variables by where code is authored; hoisting instantiates function/var declarations before evaluation; recursion solves self-similar structures cleanly with an explicit terminating base case. (Missing a base case in recursion overflows the call stack (`RangeError: Maximum call stack size exceeded`).)"
    }
  },
  {
    "id": "m18-l04",
    "moduleId": "m18",
    "order": 4,
    "title": "Closures & Encapsulated Private State",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l03"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "closures"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "When an inner function remembers variables from an outer function that has already returned, that retained link is a Closure!",
    "definition": "A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches.",
    "whyItExists": "Calling `const a = counter(); const b = counter();` gives `a` and `b` completely independent private scopes.",
    "syntax": {
      "code": "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst a = createCounter();\nconst b = createCounter();\nconsole.log(a(), a(), b()); // 1, 2, 1",
      "language": "javascript",
      "highlights": [
        "Closures & Encapsulated Private State"
      ]
    },
    "lineByLine": [
      {
        "line": "function createCounter() {",
        "explanation": "Executes or declares `function createCounter() {` as part of `Closures & Encapsulated Private State`."
      },
      {
        "line": "let count = 0;",
        "explanation": "Executes or declares `let count = 0;` as part of `Closures & Encapsulated Private State`."
      },
      {
        "line": "return () => ++count;",
        "explanation": "Executes or declares `return () => ++count;` as part of `Closures & Encapsulated Private State`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Closures & Encapsulated Private State`."
      },
      {
        "line": "const a = createCounter();",
        "explanation": "Executes or declares `const a = createCounter();` as part of `Closures & Encapsulated Private State`."
      },
      {
        "line": "const b = createCounter();",
        "explanation": "Executes or declares `const b = createCounter();` as part of `Closures & Encapsulated Private State`."
      }
    ],
    "whenAndWhere": [
      "Use Closures & Encapsulated Private State when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Closures & Encapsulated Private State for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Closures & Encapsulated Private State` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const c = () => { let v = 0; return () => ++v; }; const a = c(), b = c(); document.getElementById('out').textContent = `${a()}, ${a()}, ${b()}`;",
      "description": "Modify the code tabs to observe how `Closures & Encapsulated Private State` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Closures & Encapsulated Private State",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Closures & Encapsulated Private State",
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
        "wrongCode": "for (var i=0; i<3; i++) setTimeout(()=>console.log(i), 0); // logs 3,3,3",
        "whyItFails": "Single `var` binding shares final `i = 3` across all closures.",
        "correctedCode": "Replace `var` with block-scoped `let i = 0`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Closures & Encapsulated Private State -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Closures & Encapsulated Private State inside the starter workspace.",
          "hints": [
            "Recall the core role of Closures & Encapsulated Private State: A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches.",
            "Check the syntax key tokens: Closures & Encapsulated Private State.",
            "Begin with: function createCounter() {",
            "Full working snippet:\nfunction createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst a = createCounter();\nconst b = createCounter();\nconsole.log(a(), a(), b()); // 1, 2, 1"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Closures & Encapsulated Private State."
          },
          "solutionSnippet": "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst a = createCounter();\nconst b = createCounter();\nconsole.log(a(), a(), b()); // 1, 2, 1"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Closures & Encapsulated Private State and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Closures & Encapsulated Private State."
          },
          "solutionSnippet": "const c = () => { let v = 0; return () => ++v; }; const a = c(), b = c(); document.getElementById('out').textContent = `${a()}, ${a()}, ${b()}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Closures & Encapsulated Private State` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Closures & Encapsulated Private State` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Closures & Encapsulated Private State."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Closures & Encapsulated Private State."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const c = () => { let v = 0; return () => ++v; }; const a = c(), b = c(); document.getElementById('out').textContent = `${a()}, ${a()}, ${b()}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Closures & Encapsulated Private State and state its primary syntax or role.",
          "modelAnswer": "A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches."
        },
        {
          "marks": 5,
          "question": "Explain why Closures & Encapsulated Private State exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Calling `const a = counter(); const b = counter();` gives `a` and `b` completely independent private scopes. Example: `function createCounter() {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Closures & Encapsulated Private State` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Closures & Encapsulated Private State in one sentence?",
          "answer": "A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches."
        },
        {
          "question": "What common bug happens with Closures & Encapsulated Private State and how do you fix it?",
          "answer": "Single `var` binding shares final `i = 3` across all closures."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches.",
        "Why: Calling `const a = counter(); const b = counter();` gives `a` and `b` completely independent private scopes.",
        "Watch out: Single `var` binding shares final `i = 3` across all closures."
      ],
      "keySyntax": [
        "function createCounter() {",
        "let count = 0;",
        "return () => ++count;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Closures & Encapsulated Private State.",
          "answer": "A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches."
        },
        {
          "prompt": "Fix this mistake: `for (var i=0; i<3; i++) setTimeout(()=>console.log(i), 0); // logs 3,3,3`",
          "answer": "Replace `var` with block-scoped `let i = 0`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Closures & Encapsulated Private State`?",
      "options": [
        "A closure combines a function reference with its enclosing lexical environment, enabling private counters, function",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: A closure combines a function reference with its enclosing lexical environment, enabling private counters, function factories (`makeDiscount(rate)`), and memoization caches. (Calling `const a = counter(); const b = counter();` gives `a` and `b` completely independent private scopes.)"
    },
    "labId": "lab-closures"
  },
  {
    "id": "m18-l05",
    "moduleId": "m18",
    "order": 5,
    "title": "Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l04"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "arrays,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Arrays store ordered indexed collections—distinguishing methods that mutate in place from pure ones prevents sneaky React/state bugs!",
    "definition": "`push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched.",
    "whyItExists": "Calling `scores.sort()` without a comparator sorts numbers lexicographically (`[100, 20, 3]`)!",
    "syntax": {
      "code": "const scores = [72, 95, 81, 45];\nconst descending = scores.toSorted((a, b) => b - a);\nconsole.log('Original:', scores, 'Sorted:', descending);",
      "language": "javascript",
      "highlights": [
        "Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)"
      ]
    },
    "lineByLine": [
      {
        "line": "const scores = [72, 95, 81, 45];",
        "explanation": "Executes or declares `const scores = [72, 95, 81, 45];` as part of `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)`."
      },
      {
        "line": "const descending = scores.toSorted((a, b) => b - a);",
        "explanation": "Executes or declares `const descending = scores.toSorted((a, b) => b - a);` as part of `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)`."
      },
      {
        "line": "console.log('Original:', scores, 'Sorted:', descending);",
        "explanation": "Executes or declares `console.log('Original:', scores, 'Sorted:', descendi` as part of `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)`."
      }
    ],
    "whenAndWhere": [
      "Use Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const s = [72,95,81]; document.getElementById('out').textContent = JSON.stringify(s.toSorted((a,b)=>b-a));",
      "description": "Modify the code tabs to observe how `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)",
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
        "wrongCode": "[10, 2, 30].sort() // produces [10, 2, 30]!",
        "whyItFails": "Default `.sort()` converts numbers to strings (`'10' < '2'`).",
        "correctedCode": "Always supply a numeric comparator: `arr.toSorted((a, b) => a - b)`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`): `push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched.",
            "Check the syntax key tokens: Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`).",
            "Begin with: const scores = [72, 95, 81, 45];",
            "Full working snippet:\nconst scores = [72, 95, 81, 45];\nconst descending = scores.toSorted((a, b) => b - a);\nconsole.log('Original:', scores, 'Sorted:', descending);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)."
          },
          "solutionSnippet": "const scores = [72, 95, 81, 45];\nconst descending = scores.toSorted((a, b) => b - a);\nconsole.log('Original:', scores, 'Sorted:', descending);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)."
          },
          "solutionSnippet": "const s = [72,95,81]; document.getElementById('out').textContent = JSON.stringify(s.toSorted((a,b)=>b-a));"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const s = [72,95,81]; document.getElementById('out').textContent = JSON.stringify(s.toSorted((a,b)=>b-a));"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) and state its primary syntax or role.",
          "modelAnswer": "`push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched."
        },
        {
          "marks": 5,
          "question": "Explain why Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Calling `scores.sort()` without a comparator sorts numbers lexicographically (`[100, 20, 3]`)! Example: `const scores = [72, 95, 81, 45];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) in one sentence?",
          "answer": "`push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched."
        },
        {
          "question": "What common bug happens with Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`) and how do you fix it?",
          "answer": "Default `.sort()` converts numbers to strings (`'10' < '2'`)."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched.",
        "Why: Calling `scores.sort()` without a comparator sorts numbers lexicographically (`[100, 20, 3]`)!",
        "Watch out: Default `.sort()` converts numbers to strings (`'10' < '2'`)."
      ],
      "keySyntax": [
        "const scores = [72, 95, 81, 45];",
        "const descending = scores.toSorted((a, b) => b - a);",
        "console.log('Original:', scores, 'Sorted:', descending);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`).",
          "answer": "`push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched."
        },
        {
          "prompt": "Fix this mistake: `[10, 2, 30].sort() // produces [10, 2, 30]!`",
          "answer": "Always supply a numeric comparator: `arr.toSorted((a, b) => a - b)`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Arrays, Indexing & Mutating vs Immutable Methods (`slice` vs `splice`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/t",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `push/pop/shift/unshift/splice/sort/reverse` mutate the original array, whereas `slice/concat/map/filter/toSorted/toReversed` return new shallow copies leaving originals untouched. (Calling `scores.sort()` without a comparator sorts numbers lexicographically (`[100, 20, 3]`)!)"
    },
    "labId": "lab-js-arrays"
  },
  {
    "id": "m18-l06",
    "moduleId": "m18",
    "order": 6,
    "title": "`map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l05"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "`map()`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Higher-order array methods express transformations declaratively instead of verbose index loops.",
    "definition": "`map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans.",
    "whyItExists": "Calling `.reduce(fn)` on an empty array `[]` without an initial seed throws a `TypeError`!",
    "syntax": {
      "code": "const marks = [48, 82, 91, 64];\nconst passed = marks.filter(m => m >= 50);\nconst avg = passed.reduce((acc, m) => acc + m, 0) / passed.length;\nconsole.log({ passed, avg: +avg.toFixed(1), allHigh: passed.every(m => m >= 60) });",
      "language": "javascript",
      "highlights": [
        "`map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`"
      ]
    },
    "lineByLine": [
      {
        "line": "const marks = [48, 82, 91, 64];",
        "explanation": "Executes or declares `const marks = [48, 82, 91, 64];` as part of ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()``."
      },
      {
        "line": "const passed = marks.filter(m => m >= 50);",
        "explanation": "Executes or declares `const passed = marks.filter(m => m >= 50);` as part of ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()``."
      },
      {
        "line": "const avg = passed.reduce((acc, m) => acc + m, 0) / passed.length;",
        "explanation": "Executes or declares `const avg = passed.reduce((acc, m) => acc + m, 0) / ` as part of ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()``."
      },
      {
        "line": "console.log({ passed, avg: +avg.toFixed(1), allHigh: passed.every(m => m >= 60) });",
        "explanation": "Executes or declares `console.log({ passed, avg: +avg.toFixed(1), allHigh:` as part of ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()``."
      }
    ],
    "whenAndWhere": [
      "Use `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const p = [48,82,91,64].filter(m=>m>=50); document.getElementById('out').textContent = 'Passed: ' + p.join(', ');",
      "description": "Modify the code tabs to observe how ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`",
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
        "wrongCode": "const sum = [].reduce((a, b) => a + b); // TypeError on empty array!",
        "whyItFails": "Missing initial value crashes when array length is zero.",
        "correctedCode": "const sum = items.reduce((a, b) => a + b, 0);"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` inside the starter workspace.",
          "hints": [
            "Recall the core role of `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`: `map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans.",
            "Check the syntax key tokens: `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`.",
            "Begin with: const marks = [48, 82, 91, 64];",
            "Full working snippet:\nconst marks = [48, 82, 91, 64];\nconst passed = marks.filter(m => m >= 50);\nconst avg = passed.reduce((acc, m) => acc + m, 0) / passed.length;\nconsole.log({ passed, avg: +avg.toFixed(1), allHigh: passed.every(m => m >= 60) });"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`."
          },
          "solutionSnippet": "const marks = [48, 82, 91, 64];\nconst passed = marks.filter(m => m >= 50);\nconst avg = passed.reduce((acc, m) => acc + m, 0) / passed.length;\nconsole.log({ passed, avg: +avg.toFixed(1), allHigh: passed.every(m => m >= 60) });"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`."
          },
          "solutionSnippet": "const p = [48,82,91,64].filter(m=>m>=50); document.getElementById('out').textContent = 'Passed: ' + p.join(', ');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const p = [48,82,91,64].filter(m=>m>=50); document.getElementById('out').textContent = 'Passed: ' + p.join(', ');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` and state its primary syntax or role.",
          "modelAnswer": "`map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans."
        },
        {
          "marks": 5,
          "question": "Explain why `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Calling `.reduce(fn)` on an empty array `[]` without an initial seed throws a `TypeError`! Example: `const marks = [48, 82, 91, 64];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` in one sentence?",
          "answer": "`map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans."
        },
        {
          "question": "What common bug happens with `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()` and how do you fix it?",
          "answer": "Missing initial value crashes when array length is zero."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans.",
        "Why: Calling `.reduce(fn)` on an empty array `[]` without an initial seed throws a `TypeError`!",
        "Watch out: Missing initial value crashes when array length is zero."
      ],
      "keySyntax": [
        "const marks = [48, 82, 91, 64];",
        "const passed = marks.filter(m => m >= 50);",
        "const avg = passed.reduce((acc, m) => acc + m, 0) / passed.length;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()`.",
          "answer": "`map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans."
        },
        {
          "prompt": "Fix this mistake: `const sum = [].reduce((a, b) => a + b); // TypeError on empty array!`",
          "answer": "const sum = items.reduce((a, b) => a + b, 0);"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``map()`, `filter()`, `reduce()`, `find()`, `some()` & `every()``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (alway",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `map` transforms each element 1:1; `filter` selects matching elements; `reduce` folds items into one summary (always pass initial value!); `find` stops at the first match; `some`/`every` short-circuit booleans. (Calling `.reduce(fn)` on an empty array `[]` without an initial seed throws a `TypeError`!)"
    },
    "labId": "lab-js-arrays"
  },
  {
    "id": "m18-l07",
    "moduleId": "m18",
    "order": 7,
    "title": "Strings & UTF-16 Code Units (Ch 38.1)",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l06"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "strings"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "JavaScript strings are immutable UTF-16 code-unit sequences—so `\"😀\".length` is `2`, not `1`!",
    "definition": "Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`.",
    "whyItExists": "Remember template literals `` `Hi ${user}` `` perform NO HTML or SQL escaping.",
    "syntax": {
      "code": "const title = '  Web Design  ';\nconsole.log(title.trim().toLowerCase(), '😀'.length, [...'😀'].length, '7'.padStart(3, '0'));",
      "language": "javascript",
      "highlights": [
        "Strings & UTF-16 Code Units (Ch 38.1)"
      ]
    },
    "lineByLine": [
      {
        "line": "const title = '  Web Design  ';",
        "explanation": "Executes or declares `const title = '  Web Design  ';` as part of `Strings & UTF-16 Code Units (Ch 38.1)`."
      },
      {
        "line": "console.log(title.trim().toLowerCase(), '😀'.length, [...'😀'].length, '7'.padStart(3, '0'));",
        "explanation": "Executes or declares `console.log(title.trim().toLowerCase(), '😀'.length, ` as part of `Strings & UTF-16 Code Units (Ch 38.1)`."
      }
    ],
    "whenAndWhere": [
      "Use Strings & UTF-16 Code Units (Ch 38.1) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Strings & UTF-16 Code Units (Ch 38.1) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Strings & UTF-16 Code Units (Ch 38.1)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('out').textContent = '😀 length=' + '😀'.length + ', spread=' + [...'😀'].length;",
      "description": "Modify the code tabs to observe how `Strings & UTF-16 Code Units (Ch 38.1)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Strings & UTF-16 Code Units (Ch 38.1)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Strings & UTF-16 Code Units (Ch 38.1)",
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
        "wrongCode": "str.replaceAll(/a/, 'x') // missing 'g' flag on RegExp throws TypeError!",
        "whyItFails": "`replaceAll` requires a global `/.../g` flag when given a RegExp.",
        "correctedCode": "str.replaceAll('a', 'x') or str.replaceAll(/a/g, 'x')"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Strings & UTF-16 Code Units (Ch 38.1) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Strings & UTF-16 Code Units (Ch 38.1) inside the starter workspace.",
          "hints": [
            "Recall the core role of Strings & UTF-16 Code Units (Ch 38.1): Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`.",
            "Check the syntax key tokens: Strings & UTF-16 Code Units (Ch 38.1).",
            "Begin with: const title = '  Web Design  ';",
            "Full working snippet:\nconst title = '  Web Design  ';\nconsole.log(title.trim().toLowerCase(), '😀'.length, [...'😀'].length, '7'.padStart(3, '0'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Strings & UTF-16 Code Units (Ch 38.1)."
          },
          "solutionSnippet": "const title = '  Web Design  ';\nconsole.log(title.trim().toLowerCase(), '😀'.length, [...'😀'].length, '7'.padStart(3, '0'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Strings & UTF-16 Code Units (Ch 38.1) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Strings & UTF-16 Code Units (Ch 38.1)."
          },
          "solutionSnippet": "document.getElementById('out').textContent = '😀 length=' + '😀'.length + ', spread=' + [...'😀'].length;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Strings & UTF-16 Code Units (Ch 38.1)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Strings & UTF-16 Code Units (Ch 38.1)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Strings & UTF-16 Code Units (Ch 38.1)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Strings & UTF-16 Code Units (Ch 38.1)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = '😀 length=' + '😀'.length + ', spread=' + [...'😀'].length;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Strings & UTF-16 Code Units (Ch 38.1) and state its primary syntax or role.",
          "modelAnswer": "Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`."
        },
        {
          "marks": 5,
          "question": "Explain why Strings & UTF-16 Code Units (Ch 38.1) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Remember template literals `` `Hi ${user}` `` perform NO HTML or SQL escaping. Example: `const title = '  Web Design  ';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Strings & UTF-16 Code Units (Ch 38.1)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Strings & UTF-16 Code Units (Ch 38.1) in one sentence?",
          "answer": "Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`."
        },
        {
          "question": "What common bug happens with Strings & UTF-16 Code Units (Ch 38.1) and how do you fix it?",
          "answer": "`replaceAll` requires a global `/.../g` flag when given a RegExp."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`.",
        "Why: Remember template literals `` `Hi ${user}` `` perform NO HTML or SQL escaping.",
        "Watch out: `replaceAll` requires a global `/.../g` flag when given a RegExp."
      ],
      "keySyntax": [
        "const title = '  Web Design  ';",
        "console.log(title.trim().toLowerCase(), '😀'.length, [...'😀'].length, '7'.padStart(3, '0'));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Strings & UTF-16 Code Units (Ch 38.1).",
          "answer": "Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`."
        },
        {
          "prompt": "Fix this mistake: `str.replaceAll(/a/, 'x') // missing 'g' flag on RegExp throws TypeError!`",
          "answer": "str.replaceAll('a', 'x') or str.replaceAll(/a/g, 'x')"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Strings & UTF-16 Code Units (Ch 38.1)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strin"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Core methods (`trim()`, `slice(-3)`, `split()`, `includes()`, `replaceAll()`, `padStart()`) always return new strings without mutating; iterate Unicode code points via `for...of` or `[...str]`. (Remember template literals `` `Hi ${user}` `` perform NO HTML or SQL escaping.)"
    }
  },
  {
    "id": "m18-l08",
    "moduleId": "m18",
    "order": 8,
    "title": "Objects, Properties, Methods & Object Copying (`structuredClone`)",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l07"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "objects,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Objects model structured named entities (`{ name, credits }`), while `structuredClone` safely deep-copies nested data.",
    "definition": "Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects.",
    "whyItExists": "Mutating a nested array inside a shallow `{ ...orig }` clone also mutates `orig` silently.",
    "syntax": {
      "code": "const orig = { title: 'CSS', tags: ['layout'] };\nconst deep = structuredClone(orig);\ndeep.tags.push('grid');\nconsole.log('orig:', orig.tags, 'deep:', deep.tags);",
      "language": "javascript",
      "highlights": [
        "Objects, Properties, Methods & Object Copying (`structuredClone`)"
      ]
    },
    "lineByLine": [
      {
        "line": "const orig = { title: 'CSS', tags: ['layout'] };",
        "explanation": "Executes or declares `const orig = { title: 'CSS', tags: ['layout'] };` as part of `Objects, Properties, Methods & Object Copying (`structuredClone`)`."
      },
      {
        "line": "const deep = structuredClone(orig);",
        "explanation": "Executes or declares `const deep = structuredClone(orig);` as part of `Objects, Properties, Methods & Object Copying (`structuredClone`)`."
      },
      {
        "line": "deep.tags.push('grid');",
        "explanation": "Executes or declares `deep.tags.push('grid');` as part of `Objects, Properties, Methods & Object Copying (`structuredClone`)`."
      },
      {
        "line": "console.log('orig:', orig.tags, 'deep:', deep.tags);",
        "explanation": "Executes or declares `console.log('orig:', orig.tags, 'deep:', deep.tags);` as part of `Objects, Properties, Methods & Object Copying (`structuredClone`)`."
      }
    ],
    "whenAndWhere": [
      "Use Objects, Properties, Methods & Object Copying (`structuredClone`) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Objects, Properties, Methods & Object Copying (`structuredClone`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Objects, Properties, Methods & Object Copying (`structuredClone`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const o = { tags: ['css'] }; const d = structuredClone(o); d.tags.push('grid'); document.getElementById('out').textContent = 'orig=' + o.tags + ' deep=' + d.tags;",
      "description": "Modify the code tabs to observe how `Objects, Properties, Methods & Object Copying (`structuredClone`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Objects, Properties, Methods & Object Copying (`structuredClone`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Objects, Properties, Methods & Object Copying (`structuredClone`)",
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
        "wrongCode": "Object.assign(settings, untrustedJson);",
        "whyItFails": "Can trigger prototype pollution (`__proto__`) if untrusted keys merge blindly.",
        "correctedCode": "Explicitly pick allowlisted fields cleanly (`{ theme: src.theme }`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Objects, Properties, Methods & Object Copying (`structuredClone`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Objects, Properties, Methods & Object Copying (`structuredClone`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Objects, Properties, Methods & Object Copying (`structuredClone`): Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects.",
            "Check the syntax key tokens: Objects, Properties, Methods & Object Copying (`structuredClone`).",
            "Begin with: const orig = { title: 'CSS', tags: ['layout'] };",
            "Full working snippet:\nconst orig = { title: 'CSS', tags: ['layout'] };\nconst deep = structuredClone(orig);\ndeep.tags.push('grid');\nconsole.log('orig:', orig.tags, 'deep:', deep.tags);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Objects, Properties, Methods & Object Copying (`structuredClone`)."
          },
          "solutionSnippet": "const orig = { title: 'CSS', tags: ['layout'] };\nconst deep = structuredClone(orig);\ndeep.tags.push('grid');\nconsole.log('orig:', orig.tags, 'deep:', deep.tags);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Objects, Properties, Methods & Object Copying (`structuredClone`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Objects, Properties, Methods & Object Copying (`structuredClone`)."
          },
          "solutionSnippet": "const o = { tags: ['css'] }; const d = structuredClone(o); d.tags.push('grid'); document.getElementById('out').textContent = 'orig=' + o.tags + ' deep=' + d.tags;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Objects, Properties, Methods & Object Copying (`structuredClone`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Objects, Properties, Methods & Object Copying (`structuredClone`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Objects, Properties, Methods & Object Copying (`structuredClone`)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Objects, Properties, Methods & Object Copying (`structuredClone`)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const o = { tags: ['css'] }; const d = structuredClone(o); d.tags.push('grid'); document.getElementById('out').textContent = 'orig=' + o.tags + ' deep=' + d.tags;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Objects, Properties, Methods & Object Copying (`structuredClone`) and state its primary syntax or role.",
          "modelAnswer": "Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects."
        },
        {
          "marks": 5,
          "question": "Explain why Objects, Properties, Methods & Object Copying (`structuredClone`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Mutating a nested array inside a shallow `{ ...orig }` clone also mutates `orig` silently. Example: `const orig = { title: 'CSS', tags: ['layout'] };`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Objects, Properties, Methods & Object Copying (`structuredClone`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Objects, Properties, Methods & Object Copying (`structuredClone`) in one sentence?",
          "answer": "Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects."
        },
        {
          "question": "What common bug happens with Objects, Properties, Methods & Object Copying (`structuredClone`) and how do you fix it?",
          "answer": "Can trigger prototype pollution (`__proto__`) if untrusted keys merge blindly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects.",
        "Why: Mutating a nested array inside a shallow `{ ...orig }` clone also mutates `orig` silently.",
        "Watch out: Can trigger prototype pollution (`__proto__`) if untrusted keys merge blindly."
      ],
      "keySyntax": [
        "const orig = { title: 'CSS', tags: ['layout'] };",
        "const deep = structuredClone(orig);",
        "deep.tags.push('grid');"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Objects, Properties, Methods & Object Copying (`structuredClone`).",
          "answer": "Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects."
        },
        {
          "prompt": "Fix this mistake: `Object.assign(settings, untrustedJson);`",
          "answer": "Explicitly pick allowlisted fields cleanly (`{ theme: src.theme }`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Objects, Properties, Methods & Object Copying (`structuredClone`)`?",
      "options": [
        "Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.ha",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Access properties cleanly via dot or computed brackets `obj[key]`; inspect own keys with `Object.keys()`/`Object.hasOwn()`; spread `{ ...obj }` copies top-level shallowly while `structuredClone(obj)` deep-clones nested objects. (Mutating a nested array inside a shallow `{ ...orig }` clone also mutates `orig` silently.)"
    },
    "labId": "lab-object-references"
  },
  {
    "id": "m18-l09",
    "moduleId": "m18",
    "order": 9,
    "title": "Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l08"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "destructuring,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Modern ES syntax unpacks nested records concisely without verbose `if (a && a.b && a.b.c)` pyramids.",
    "definition": "Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`.",
    "whyItExists": "`obj?.prop` stops null crashes—remember it does NOT validate the data type if `prop` is wrong!",
    "syntax": {
      "code": "const student = { name: 'Riya', scores: { quiz: 0 } };\nconst { name } = student;\nconst q = student?.scores?.quiz ?? 'N/A';\nconsole.log(name, q);",
      "language": "javascript",
      "highlights": [
        "Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)"
      ]
    },
    "lineByLine": [
      {
        "line": "const student = { name: 'Riya', scores: { quiz: 0 } };",
        "explanation": "Executes or declares `const student = { name: 'Riya', scores: { quiz: 0 } ` as part of `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)`."
      },
      {
        "line": "const { name } = student;",
        "explanation": "Executes or declares `const { name } = student;` as part of `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)`."
      },
      {
        "line": "const q = student?.scores?.quiz ?? 'N/A';",
        "explanation": "Executes or declares `const q = student?.scores?.quiz ?? 'N/A';` as part of `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)`."
      },
      {
        "line": "console.log(name, q);",
        "explanation": "Executes or declares `console.log(name, q);` as part of `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)`."
      }
    ],
    "whenAndWhere": [
      "Use Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const s = { name: 'Riya', scores: { quiz: 0 } }; document.getElementById('out').textContent = `${s.name}: ${s?.scores?.quiz ?? 'N/A'}`;",
      "description": "Modify the code tabs to observe how `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)",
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
        "wrongCode": "const val = obj?.count || 10; // treats 0 as missing",
        "whyItFails": "Uses `||` instead of `??`.",
        "correctedCode": "const val = obj?.count ?? 10;"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`): Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`.",
            "Check the syntax key tokens: Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`).",
            "Begin with: const student = { name: 'Riya', scores: { quiz: 0 } };",
            "Full working snippet:\nconst student = { name: 'Riya', scores: { quiz: 0 } };\nconst { name } = student;\nconst q = student?.scores?.quiz ?? 'N/A';\nconsole.log(name, q);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)."
          },
          "solutionSnippet": "const student = { name: 'Riya', scores: { quiz: 0 } };\nconst { name } = student;\nconst q = student?.scores?.quiz ?? 'N/A';\nconsole.log(name, q);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)."
          },
          "solutionSnippet": "const s = { name: 'Riya', scores: { quiz: 0 } }; document.getElementById('out').textContent = `${s.name}: ${s?.scores?.quiz ?? 'N/A'}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const s = { name: 'Riya', scores: { quiz: 0 } }; document.getElementById('out').textContent = `${s.name}: ${s?.scores?.quiz ?? 'N/A'}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) and state its primary syntax or role.",
          "modelAnswer": "Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`."
        },
        {
          "marks": 5,
          "question": "Explain why Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "`obj?.prop` stops null crashes—remember it does NOT validate the data type if `prop` is wrong! Example: `const student = { name: 'Riya', scores: { quiz: 0 } };`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) in one sentence?",
          "answer": "Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`."
        },
        {
          "question": "What common bug happens with Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`) and how do you fix it?",
          "answer": "Uses `||` instead of `??`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`.",
        "Why: `obj?.prop` stops null crashes—remember it does NOT validate the data type if `prop` is wrong!",
        "Watch out: Uses `||` instead of `??`."
      ],
      "keySyntax": [
        "const student = { name: 'Riya', scores: { quiz: 0 } };",
        "const { name } = student;",
        "const q = student?.scores?.quiz ?? 'N/A';"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`).",
          "answer": "Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`."
        },
        {
          "prompt": "Fix this mistake: `const val = obj?.count || 10; // treats 0 as missing`",
          "answer": "const val = obj?.count ?? 10;"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Destructuring, Spread, Optional Chaining (`?.`) & Nullish Coalescing (`??`)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on null",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Destructuring extracts array/object slots `{ name, score = 0 }`; `?.` short-circuits cleanly to `undefined` on nullish bases; `??` supplies fallbacks exclusively on `null`/`undefined`. (`obj?.prop` stops null crashes—remember it does NOT validate the data type if `prop` is wrong!)"
    }
  },
  {
    "id": "m18-l10",
    "moduleId": "m18",
    "order": 10,
    "title": "`Set`, `Map`, `WeakMap` & `WeakSet` Collections",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l09"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "`set`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Plain objects collide with inherited prototype keys like `toString`—reach for `Map` and `Set` for dynamic dictionaries and deduplication!",
    "definition": "`Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection.",
    "whyItExists": "Wait: `map.get(k)` returns `undefined` whether missing or stored `undefined`—use `map.has(k)` to test existence!",
    "syntax": {
      "code": "const tags = new Set(['html', 'css', 'html']);\nconst freq = new Map();\nfor (const w of ['js', 'css', 'js']) freq.set(w, (freq.get(w) ?? 0) + 1);\nconsole.log([...tags], [...freq.entries()]);",
      "language": "javascript",
      "highlights": [
        "`Set`, `Map`, `WeakMap` & `WeakSet` Collections"
      ]
    },
    "lineByLine": [
      {
        "line": "const tags = new Set(['html', 'css', 'html']);",
        "explanation": "Executes or declares `const tags = new Set(['html', 'css', 'html']);` as part of ``Set`, `Map`, `WeakMap` & `WeakSet` Collections`."
      },
      {
        "line": "const freq = new Map();",
        "explanation": "Executes or declares `const freq = new Map();` as part of ``Set`, `Map`, `WeakMap` & `WeakSet` Collections`."
      },
      {
        "line": "for (const w of ['js', 'css', 'js']) freq.set(w, (freq.get(w) ?? 0) + 1);",
        "explanation": "Executes or declares `for (const w of ['js', 'css', 'js']) freq.set(w, (fr` as part of ``Set`, `Map`, `WeakMap` & `WeakSet` Collections`."
      },
      {
        "line": "console.log([...tags], [...freq.entries()]);",
        "explanation": "Executes or declares `console.log([...tags], [...freq.entries()]);` as part of ``Set`, `Map`, `WeakMap` & `WeakSet` Collections`."
      }
    ],
    "whenAndWhere": [
      "Use `Set`, `Map`, `WeakMap` & `WeakSet` Collections when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `Set`, `Map`, `WeakMap` & `WeakSet` Collections for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``Set`, `Map`, `WeakMap` & `WeakSet` Collections` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const t = new Set(['html','css','html']); document.getElementById('out').textContent = 'Unique tags: ' + [...t].join(', ');",
      "description": "Modify the code tabs to observe how ``Set`, `Map`, `WeakMap` & `WeakSet` Collections` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`Set`, `Map`, `WeakMap` & `WeakSet` Collections",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `Set`, `Map`, `WeakMap` & `WeakSet` Collections",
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
        "wrongCode": "if (map.get(key)) { ... } // ignores stored value 0 or false!",
        "whyItFails": "Falsy stored values like `0` evaluate `false` if checked via `get` instead of `has`.",
        "correctedCode": "if (map.has(key)) { ... }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `Set`, `Map`, `WeakMap` & `WeakSet` Collections -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `Set`, `Map`, `WeakMap` & `WeakSet` Collections inside the starter workspace.",
          "hints": [
            "Recall the core role of `Set`, `Map`, `WeakMap` & `WeakSet` Collections: `Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection.",
            "Check the syntax key tokens: `Set`, `Map`, `WeakMap` & `WeakSet` Collections.",
            "Begin with: const tags = new Set(['html', 'css', 'html']);",
            "Full working snippet:\nconst tags = new Set(['html', 'css', 'html']);\nconst freq = new Map();\nfor (const w of ['js', 'css', 'js']) freq.set(w, (freq.get(w) ?? 0) + 1);\nconsole.log([...tags], [...freq.entries()]);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `Set`, `Map`, `WeakMap` & `WeakSet` Collections."
          },
          "solutionSnippet": "const tags = new Set(['html', 'css', 'html']);\nconst freq = new Map();\nfor (const w of ['js', 'css', 'js']) freq.set(w, (freq.get(w) ?? 0) + 1);\nconsole.log([...tags], [...freq.entries()]);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `Set`, `Map`, `WeakMap` & `WeakSet` Collections and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `Set`, `Map`, `WeakMap` & `WeakSet` Collections."
          },
          "solutionSnippet": "const t = new Set(['html','css','html']); document.getElementById('out').textContent = 'Unique tags: ' + [...t].join(', ');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``Set`, `Map`, `WeakMap` & `WeakSet` Collections` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``Set`, `Map`, `WeakMap` & `WeakSet` Collections` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `Set`, `Map`, `WeakMap` & `WeakSet` Collections."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `Set`, `Map`, `WeakMap` & `WeakSet` Collections."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const t = new Set(['html','css','html']); document.getElementById('out').textContent = 'Unique tags: ' + [...t].join(', ');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `Set`, `Map`, `WeakMap` & `WeakSet` Collections and state its primary syntax or role.",
          "modelAnswer": "`Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection."
        },
        {
          "marks": 5,
          "question": "Explain why `Set`, `Map`, `WeakMap` & `WeakSet` Collections exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Wait: `map.get(k)` returns `undefined` whether missing or stored `undefined`—use `map.has(k)` to test existence! Example: `const tags = new Set(['html', 'css', 'html']);`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``Set`, `Map`, `WeakMap` & `WeakSet` Collections` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `Set`, `Map`, `WeakMap` & `WeakSet` Collections in one sentence?",
          "answer": "`Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection."
        },
        {
          "question": "What common bug happens with `Set`, `Map`, `WeakMap` & `WeakSet` Collections and how do you fix it?",
          "answer": "Falsy stored values like `0` evaluate `false` if checked via `get` instead of `has`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection.",
        "Why: Wait: `map.get(k)` returns `undefined` whether missing or stored `undefined`—use `map.has(k)` to test existence!",
        "Watch out: Falsy stored values like `0` evaluate `false` if checked via `get` instead of `has`."
      ],
      "keySyntax": [
        "const tags = new Set(['html', 'css', 'html']);",
        "const freq = new Map();",
        "for (const w of ['js', 'css', 'js']) freq.set(w, (freq.get(w) ?? 0) + 1);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `Set`, `Map`, `WeakMap` & `WeakSet` Collections.",
          "answer": "`Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection."
        },
        {
          "prompt": "Fix this mistake: `if (map.get(key)) { ... } // ignores stored value 0 or false!`",
          "answer": "if (map.has(key)) { ... }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``Set`, `Map`, `WeakMap` & `WeakSet` Collections`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype l",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `Set` stores unique values; `Map` binds arbitrary keys to values preserving insertion order with immune prototype lookup; `WeakMap`/`WeakSet` hold object keys weakly without blocking garbage collection. (Wait: `map.get(k)` returns `undefined` whether missing or stored `undefined`—use `map.has(k)` to test existence!)"
    }
  },
  {
    "id": "m18-l11",
    "moduleId": "m18",
    "order": 11,
    "title": "`JSON`, `Date`, `Math` & `Intl` Standard Built-Ins",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l10"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "`json`,"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Master built-in data serialization, deterministic rounding, safe random checks, and locale formatting.",
    "definition": "`JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`).",
    "whyItExists": "Wrap `JSON.parse()` in `try/catch` AND validate fields after parsing—valid JSON can still hold hostile shapes.",
    "syntax": {
      "code": "const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);\nconst parsed = JSON.parse('{\"course\":\"CSE106\"}');\nconsole.log(price, parsed.course, Math.max(10, 24));",
      "language": "javascript",
      "highlights": [
        "`JSON`, `Date`, `Math` & `Intl` Standard Built-Ins"
      ]
    },
    "lineByLine": [
      {
        "line": "const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);",
        "explanation": "Executes or declares `const price = new Intl.NumberFormat('en-IN', { style` as part of ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins`."
      },
      {
        "line": "const parsed = JSON.parse('{\"course\":\"CSE106\"}');",
        "explanation": "Executes or declares `const parsed = JSON.parse('{\"course\":\"CSE106\"}');` as part of ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins`."
      },
      {
        "line": "console.log(price, parsed.course, Math.max(10, 24));",
        "explanation": "Executes or declares `console.log(price, parsed.course, Math.max(10, 24));` as part of ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins`."
      }
    ],
    "whenAndWhere": [
      "Use `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('out').textContent = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);",
      "description": "Modify the code tabs to observe how ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`JSON`, `Date`, `Math` & `Intl` Standard Built-Ins",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins",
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
        "wrongCode": "const token = Math.random().toString(36); // for auth session token",
        "whyItFails": "`Math.random()` is predictable PRNG, never cryptographically secure.",
        "correctedCode": "Use `crypto.randomUUID()` or `crypto.getRandomValues(...)`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins inside the starter workspace.",
          "hints": [
            "Recall the core role of `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins: `JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`).",
            "Check the syntax key tokens: `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins.",
            "Begin with: const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);",
            "Full working snippet:\nconst price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);\nconst parsed = JSON.parse('{\"course\":\"CSE106\"}');\nconsole.log(price, parsed.course, Math.max(10, 24));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins."
          },
          "solutionSnippet": "const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);\nconst parsed = JSON.parse('{\"course\":\"CSE106\"}');\nconsole.log(price, parsed.course, Math.max(10, 24));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins."
          },
          "solutionSnippet": "document.getElementById('out').textContent = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins and state its primary syntax or role.",
          "modelAnswer": "`JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`)."
        },
        {
          "marks": 5,
          "question": "Explain why `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Wrap `JSON.parse()` in `try/catch` AND validate fields after parsing—valid JSON can still hold hostile shapes. Example: `const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins in one sentence?",
          "answer": "`JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`)."
        },
        {
          "question": "What common bug happens with `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins and how do you fix it?",
          "answer": "`Math.random()` is predictable PRNG, never cryptographically secure."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`).",
        "Why: Wrap `JSON.parse()` in `try/catch` AND validate fields after parsing—valid JSON can still hold hostile shapes.",
        "Watch out: `Math.random()` is predictable PRNG, never cryptographically secure."
      ],
      "keySyntax": [
        "const price = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(1499);",
        "const parsed = JSON.parse('{\"course\":\"CSE106\"}');",
        "console.log(price, parsed.course, Math.max(10, 24));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `JSON`, `Date`, `Math` & `Intl` Standard Built-Ins.",
          "answer": "`JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`)."
        },
        {
          "prompt": "Fix this mistake: `const token = Math.random().toString(36); // for auth session token`",
          "answer": "Use `crypto.randomUUID()` or `crypto.getRandomValues(...)`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``JSON`, `Date`, `Math` & `Intl` Standard Built-Ins`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberF"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `JSON.parse/stringify` exchanges structured text data (dropping `undefined`, functions, cyclic refs); `Intl.NumberFormat`/`DateTimeFormat` format currencies/dates accurately; `Math.random()` is NEVER cryptographic (use `crypto`). (Wrap `JSON.parse()` in `try/catch` AND validate fields after parsing—valid JSON can still hold hostile shapes.)"
    }
  },
  {
    "id": "m18-l12",
    "moduleId": "m18",
    "order": 12,
    "title": "Immutable Data Pipelines Lab",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l11"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "immutable"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Chain `.filter()`, `.map()`, `.toSorted()`, and `Map` aggregation cleanly on realistic student marks datasets.",
    "definition": "Composing non-mutating transformations keeps original state pristine and logic simple to unit-test.",
    "whyItExists": "Core practical interview and lab workflow across Track A & React preparation.",
    "syntax": {
      "code": "const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];\nconst top = rows.filter(r => r.m >= 50).toSorted((a, b) => b.m - a.m).map(r => r.name);\nconsole.log('Top pass list:', top);",
      "language": "javascript",
      "highlights": [
        "Immutable Data Pipelines Lab"
      ]
    },
    "lineByLine": [
      {
        "line": "const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];",
        "explanation": "Executes or declares `const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya` as part of `Immutable Data Pipelines Lab`."
      },
      {
        "line": "const top = rows.filter(r => r.m >= 50).toSorted((a, b) => b.m - a.m).map(r => r.name);",
        "explanation": "Executes or declares `const top = rows.filter(r => r.m >= 50).toSorted((a,` as part of `Immutable Data Pipelines Lab`."
      },
      {
        "line": "console.log('Top pass list:', top);",
        "explanation": "Executes or declares `console.log('Top pass list:', top);` as part of `Immutable Data Pipelines Lab`."
      }
    ],
    "whenAndWhere": [
      "Use Immutable Data Pipelines Lab when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Immutable Data Pipelines Lab for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Immutable Data Pipelines Lab` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const r = [{name:'Aman',m:84},{name:'Riya',m:42},{name:'Dev',m:91}]; document.getElementById('out').textContent = r.filter(x=>x.m>=50).toSorted((a,b)=>b.m-a.m).map(x=>x.name).join(' > ');",
      "description": "Modify the code tabs to observe how `Immutable Data Pipelines Lab` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Immutable Data Pipelines Lab",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Immutable Data Pipelines Lab",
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
        "wrongCode": "const ranked = rows.sort((a,b) => b.m - a.m); // mutates shared input array!",
        "whyItFails": "Side-effect mutation alters original order for unrelated UI components.",
        "correctedCode": "Use `.toSorted(...)` or `.slice().sort(...)`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Immutable Data Pipelines Lab -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Immutable Data Pipelines Lab inside the starter workspace.",
          "hints": [
            "Recall the core role of Immutable Data Pipelines Lab: Composing non-mutating transformations keeps original state pristine and logic simple to unit-test.",
            "Check the syntax key tokens: Immutable Data Pipelines Lab.",
            "Begin with: const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];",
            "Full working snippet:\nconst rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];\nconst top = rows.filter(r => r.m >= 50).toSorted((a, b) => b.m - a.m).map(r => r.name);\nconsole.log('Top pass list:', top);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Immutable Data Pipelines Lab."
          },
          "solutionSnippet": "const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];\nconst top = rows.filter(r => r.m >= 50).toSorted((a, b) => b.m - a.m).map(r => r.name);\nconsole.log('Top pass list:', top);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Immutable Data Pipelines Lab and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Immutable Data Pipelines Lab."
          },
          "solutionSnippet": "const r = [{name:'Aman',m:84},{name:'Riya',m:42},{name:'Dev',m:91}]; document.getElementById('out').textContent = r.filter(x=>x.m>=50).toSorted((a,b)=>b.m-a.m).map(x=>x.name).join(' > ');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Immutable Data Pipelines Lab` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Immutable Data Pipelines Lab` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Immutable Data Pipelines Lab."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Immutable Data Pipelines Lab."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const r = [{name:'Aman',m:84},{name:'Riya',m:42},{name:'Dev',m:91}]; document.getElementById('out').textContent = r.filter(x=>x.m>=50).toSorted((a,b)=>b.m-a.m).map(x=>x.name).join(' > ');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Immutable Data Pipelines Lab and state its primary syntax or role.",
          "modelAnswer": "Composing non-mutating transformations keeps original state pristine and logic simple to unit-test."
        },
        {
          "marks": 5,
          "question": "Explain why Immutable Data Pipelines Lab exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Core practical interview and lab workflow across Track A & React preparation. Example: `const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Immutable Data Pipelines Lab` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Immutable Data Pipelines Lab in one sentence?",
          "answer": "Composing non-mutating transformations keeps original state pristine and logic simple to unit-test."
        },
        {
          "question": "What common bug happens with Immutable Data Pipelines Lab and how do you fix it?",
          "answer": "Side-effect mutation alters original order for unrelated UI components."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Composing non-mutating transformations keeps original state pristine and logic simple to unit-test.",
        "Why: Core practical interview and lab workflow across Track A & React preparation.",
        "Watch out: Side-effect mutation alters original order for unrelated UI components."
      ],
      "keySyntax": [
        "const rows = [{ name: 'Aman', m: 84 }, { name: 'Riya', m: 42 }, { name: 'Dev', m: 91 }];",
        "const top = rows.filter(r => r.m >= 50).toSorted((a, b) => b.m - a.m).map(r => r.name);",
        "console.log('Top pass list:', top);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Immutable Data Pipelines Lab.",
          "answer": "Composing non-mutating transformations keeps original state pristine and logic simple to unit-test."
        },
        {
          "prompt": "Fix this mistake: `const ranked = rows.sort((a,b) => b.m - a.m); // mutates shared input array!`",
          "answer": "Use `.toSorted(...)` or `.slice().sort(...)`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Immutable Data Pipelines Lab`?",
      "options": [
        "Composing non-mutating transformations keeps original state pristine and logic simple to unit-test.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Composing non-mutating transformations keeps original state pristine and logic simple to unit-test. (Core practical interview and lab workflow across Track A & React preparation.)"
    }
  },
  {
    "id": "m18-l13",
    "moduleId": "m18",
    "order": 13,
    "title": "Method Extraction & `this` Binding Trap",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l12"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "method"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Assigning an object method (`const fn = obj.describe; fn()`) loses its `this` receiver in strict mode!",
    "definition": "Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound.",
    "whyItExists": "Classic bug when passing `obj.method` directly to `addEventListener` or `setTimeout`.",
    "syntax": {
      "code": "const course = { name: 'Web', read() { return `Course: ${this.name}`; } };\nconst bound = course.read.bind(course);\nconsole.log(bound());",
      "language": "javascript",
      "highlights": [
        "Method Extraction & `this` Binding Trap"
      ]
    },
    "lineByLine": [
      {
        "line": "const course = { name: 'Web', read() { return `Course: ${this.name}`; } };",
        "explanation": "Executes or declares `const course = { name: 'Web', read() { return `Cours` as part of `Method Extraction & `this` Binding Trap`."
      },
      {
        "line": "const bound = course.read.bind(course);",
        "explanation": "Executes or declares `const bound = course.read.bind(course);` as part of `Method Extraction & `this` Binding Trap`."
      },
      {
        "line": "console.log(bound());",
        "explanation": "Executes or declares `console.log(bound());` as part of `Method Extraction & `this` Binding Trap`."
      }
    ],
    "whenAndWhere": [
      "Use Method Extraction & `this` Binding Trap when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Method Extraction & `this` Binding Trap for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Method Extraction & `this` Binding Trap` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const c = { name: 'Web', read() { return 'Course: ' + this.name; } }; document.getElementById('out').textContent = c.read.bind(c)();",
      "description": "Modify the code tabs to observe how `Method Extraction & `this` Binding Trap` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Method Extraction & `this` Binding Trap",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Method Extraction & `this` Binding Trap",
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
        "wrongCode": "button.addEventListener('click', timer.start);",
        "whyItFails": "Inside `timer.start`, `this` becomes the `<button>` element instead of `timer`!",
        "correctedCode": "button.addEventListener('click', () => timer.start()); // or timer.start.bind(timer)"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Method Extraction & `this` Binding Trap -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Method Extraction & `this` Binding Trap inside the starter workspace.",
          "hints": [
            "Recall the core role of Method Extraction & `this` Binding Trap: Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound.",
            "Check the syntax key tokens: Method Extraction & `this` Binding Trap.",
            "Begin with: const course = { name: 'Web', read() { return `Course: ${this.name}`; } };",
            "Full working snippet:\nconst course = { name: 'Web', read() { return `Course: ${this.name}`; } };\nconst bound = course.read.bind(course);\nconsole.log(bound());"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Method Extraction & `this` Binding Trap."
          },
          "solutionSnippet": "const course = { name: 'Web', read() { return `Course: ${this.name}`; } };\nconst bound = course.read.bind(course);\nconsole.log(bound());"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Method Extraction & `this` Binding Trap and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Method Extraction & `this` Binding Trap."
          },
          "solutionSnippet": "const c = { name: 'Web', read() { return 'Course: ' + this.name; } }; document.getElementById('out').textContent = c.read.bind(c)();"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Method Extraction & `this` Binding Trap` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Method Extraction & `this` Binding Trap` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Method Extraction & `this` Binding Trap."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Method Extraction & `this` Binding Trap."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const c = { name: 'Web', read() { return 'Course: ' + this.name; } }; document.getElementById('out').textContent = c.read.bind(c)();"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Method Extraction & `this` Binding Trap and state its primary syntax or role.",
          "modelAnswer": "Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound."
        },
        {
          "marks": 5,
          "question": "Explain why Method Extraction & `this` Binding Trap exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Classic bug when passing `obj.method` directly to `addEventListener` or `setTimeout`. Example: `const course = { name: 'Web', read() { return `Course: ${this.name}`; } };`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Method Extraction & `this` Binding Trap` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Method Extraction & `this` Binding Trap in one sentence?",
          "answer": "Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound."
        },
        {
          "question": "What common bug happens with Method Extraction & `this` Binding Trap and how do you fix it?",
          "answer": "Inside `timer.start`, `this` becomes the `<button>` element instead of `timer`!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound.",
        "Why: Classic bug when passing `obj.method` directly to `addEventListener` or `setTimeout`.",
        "Watch out: Inside `timer.start`, `this` becomes the `<button>` element instead of `timer`!"
      ],
      "keySyntax": [
        "const course = { name: 'Web', read() { return `Course: ${this.name}`; } };",
        "const bound = course.read.bind(course);",
        "console.log(bound());"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Method Extraction & `this` Binding Trap.",
          "answer": "Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound."
        },
        {
          "prompt": "Fix this mistake: `button.addEventListener('click', timer.start);`",
          "answer": "button.addEventListener('click', () => timer.start()); // or timer.start.bind(timer)"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Method Extraction & `this` Binding Trap`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this ===",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Regular functions bind `this` dynamically at call-site; extracting a method detaches its object receiver (`this === undefined` in strict modules) unless bound. (Classic bug when passing `obj.method` directly to `addEventListener` or `setTimeout`.)"
    }
  },
  {
    "id": "m18-l14",
    "moduleId": "m18",
    "order": 14,
    "title": "Array & Object Transformations Quiz Capstone",
    "subject": "javascript",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m18-l13"
    ],
    "bookRef": {
      "chapters": [
        38,
        39,
        40
      ],
      "pages": "292-302"
    },
    "tags": [
      "javascript",
      "array"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Verify mastery over deep vs shallow clones, array hole iteration, and `Map`/`Set` semantics.",
    "definition": "Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications.",
    "whyItExists": "Replaces verbose manual tracking arrays with crisp O(n) pipelines.",
    "syntax": {
      "code": "const submissions = ['html', 'css', 'html', 'js'];\nconst unique = [...new Set(submissions)];\nconsole.log('Unique modules:', unique.length, unique);",
      "language": "javascript",
      "highlights": [
        "Array & Object Transformations Quiz Capstone"
      ]
    },
    "lineByLine": [
      {
        "line": "const submissions = ['html', 'css', 'html', 'js'];",
        "explanation": "Executes or declares `const submissions = ['html', 'css', 'html', 'js'];` as part of `Array & Object Transformations Quiz Capstone`."
      },
      {
        "line": "const unique = [...new Set(submissions)];",
        "explanation": "Executes or declares `const unique = [...new Set(submissions)];` as part of `Array & Object Transformations Quiz Capstone`."
      },
      {
        "line": "console.log('Unique modules:', unique.length, unique);",
        "explanation": "Executes or declares `console.log('Unique modules:', unique.length, unique` as part of `Array & Object Transformations Quiz Capstone`."
      }
    ],
    "whenAndWhere": [
      "Use Array & Object Transformations Quiz Capstone when implementing standard JAVASCRIPT structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Array & Object Transformations Quiz Capstone for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Array & Object Transformations Quiz Capstone` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"out\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const u = [...new Set(['html','css','html','js'])]; document.getElementById('out').textContent = 'Unique: ' + u.join(' · ');",
      "description": "Modify the code tabs to observe how `Array & Object Transformations Quiz Capstone` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Array & Object Transformations Quiz Capstone",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Array & Object Transformations Quiz Capstone",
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
        "wrongCode": "const same = { a: 1 } === { a: 1 }; // expecting true!",
        "whyItFails": "Distinct object literals occupy separate heap references so `===` is always `false`.",
        "correctedCode": "Compare explicit fields cleanly (`a.id === b.id`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Array & Object Transformations Quiz Capstone -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Array & Object Transformations Quiz Capstone inside the starter workspace.",
          "hints": [
            "Recall the core role of Array & Object Transformations Quiz Capstone: Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications.",
            "Check the syntax key tokens: Array & Object Transformations Quiz Capstone.",
            "Begin with: const submissions = ['html', 'css', 'html', 'js'];",
            "Full working snippet:\nconst submissions = ['html', 'css', 'html', 'js'];\nconst unique = [...new Set(submissions)];\nconsole.log('Unique modules:', unique.length, unique);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Array & Object Transformations Quiz Capstone."
          },
          "solutionSnippet": "const submissions = ['html', 'css', 'html', 'js'];\nconst unique = [...new Set(submissions)];\nconsole.log('Unique modules:', unique.length, unique);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Array & Object Transformations Quiz Capstone and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Array & Object Transformations Quiz Capstone."
          },
          "solutionSnippet": "const u = [...new Set(['html','css','html','js'])]; document.getElementById('out').textContent = 'Unique: ' + u.join(' · ');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Array & Object Transformations Quiz Capstone` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Array & Object Transformations Quiz Capstone` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Array & Object Transformations Quiz Capstone."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Array & Object Transformations Quiz Capstone."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const u = [...new Set(['html','css','html','js'])]; document.getElementById('out').textContent = 'Unique: ' + u.join(' · ');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Array & Object Transformations Quiz Capstone and state its primary syntax or role.",
          "modelAnswer": "Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications."
        },
        {
          "marks": 5,
          "question": "Explain why Array & Object Transformations Quiz Capstone exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Replaces verbose manual tracking arrays with crisp O(n) pipelines. Example: `const submissions = ['html', 'css', 'html', 'js'];`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Array & Object Transformations Quiz Capstone` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Array & Object Transformations Quiz Capstone in one sentence?",
          "answer": "Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications."
        },
        {
          "question": "What common bug happens with Array & Object Transformations Quiz Capstone and how do you fix it?",
          "answer": "Distinct object literals occupy separate heap references so `===` is always `false`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications.",
        "Why: Replaces verbose manual tracking arrays with crisp O(n) pipelines.",
        "Watch out: Distinct object literals occupy separate heap references so `===` is always `false`."
      ],
      "keySyntax": [
        "const submissions = ['html', 'css', 'html', 'js'];",
        "const unique = [...new Set(submissions)];",
        "console.log('Unique modules:', unique.length, unique);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Array & Object Transformations Quiz Capstone.",
          "answer": "Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications."
        },
        {
          "prompt": "Fix this mistake: `const same = { a: 1 } === { a: 1 }; // expecting true!`",
          "answer": "Compare explicit fields cleanly (`a.id === b.id`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Array & Object Transformations Quiz Capstone`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applicati",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Combining `Set` uniqueness, `Map` counting, and pure array pipelines forms the backbone of interactive JS applications. (Replaces verbose manual tracking arrays with crisp O(n) pipelines.)"
    }
  }
];
