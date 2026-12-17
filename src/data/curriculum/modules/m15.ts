import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m15-l01",
    "moduleId": "m15",
    "order": 1,
    "title": "2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "2d"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Transforms move, scale, tilt, or rotate elements on the GPU layer without shifting neighboring boxes in document layout!",
    "definition": "`transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`).",
    "whyItExists": "Order matters: `translateX(50px) rotate(45deg)` differs geometrically from `rotate(45deg) translateX(50px)`!",
    "syntax": {
      "code": ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }\n.t-card:hover { transform: translateY(-4px) scale(1.03); }",
      "language": "css",
      "highlights": [
        "2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin"
      ]
    },
    "lineByLine": [
      {
        "line": ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }",
        "explanation": "Executes or declares `.t-card { display: inline-block; padding: 12px 18px;` as part of `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin`."
      },
      {
        "line": ".t-card:hover { transform: translateY(-4px) scale(1.03); }",
        "explanation": "Executes or declares `.t-card:hover { transform: translateY(-4px) scale(1.` as part of `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin`."
      }
    ],
    "whenAndWhere": [
      "Use 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"t-card\">Hover for GPU Translate + Scale</div>",
      "css": ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }\n.t-card:hover { transform: translateY(-4px) scale(1.03); }",
      "js": "",
      "description": "Modify the code tabs to observe how `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin",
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
        "wrongCode": ".btn:hover { margin-top: -4px; }",
        "whyItFails": "Negative top margins trigger expensive full-document reflows and shake surrounding lines.",
        "correctedCode": ".btn:hover { transform: translateY(-4px); }"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin inside the starter workspace.",
          "hints": [
            "Recall the core role of 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin: `transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`).",
            "Check the syntax key tokens: 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin.",
            "Begin with: .t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }",
            "Full working snippet:\n.t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }\n.t-card:hover { transform: translateY(-4px) scale(1.03); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".t-card",
            "description": "Rendered output includes a valid target element for 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin."
          },
          "solutionSnippet": ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }\n.t-card:hover { transform: translateY(-4px) scale(1.03); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"t-card\">Hover for GPU Translate + Scale</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".t-card",
            "description": "Structure or style constraint verified for 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin."
          },
          "solutionSnippet": ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }\n.t-card:hover { transform: translateY(-4px) scale(1.03); }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".t-card",
          "description": "Rendered output includes a valid target element for 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin."
        },
        {
          "kind": "dom-exists",
          "selector": ".t-card",
          "description": "Structure or style constraint verified for 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"t-card\">Hover for GPU Translate + Scale</div>",
        "css": ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }\n.t-card:hover { transform: translateY(-4px) scale(1.03); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin and state its primary syntax or role.",
          "modelAnswer": "`transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`)."
        },
        {
          "marks": 5,
          "question": "Explain why 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Order matters: `translateX(50px) rotate(45deg)` differs geometrically from `rotate(45deg) translateX(50px)`! Example: `.t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin in one sentence?",
          "answer": "`transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`)."
        },
        {
          "question": "What common bug happens with 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin and how do you fix it?",
          "answer": "Negative top margins trigger expensive full-document reflows and shake surrounding lines."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`).",
        "Why: Order matters: `translateX(50px) rotate(45deg)` differs geometrically from `rotate(45deg) translateX(50px)`!",
        "Watch out: Negative top margins trigger expensive full-document reflows and shake surrounding lines."
      ],
      "keySyntax": [
        ".t-card { display: inline-block; padding: 12px 18px; background: #2451e6; color: #fff; border-radius: 8px; transition: transform 160ms ease; }",
        ".t-card:hover { transform: translateY(-4px) scale(1.03); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of 2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin.",
          "answer": "`transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`)."
        },
        {
          "prompt": "Fix this mistake: `.btn:hover { margin-top: -4px; }`",
          "answer": ".btn:hover { transform: translateY(-4px); }"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `2D Transforms (`translate`, `rotate`, `scale`, `skew`) & Origin`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `transform` (`translate()`, `rotate()`, `scale()`, `skew()`) and modern individual transform properties (`translate`, `rotate`, `scale`) transform pixels relative to `transform-origin` (default `50% 50%`). (Order matters: `translateX(50px) rotate(45deg)` differs geometrically from `rotate(45deg) translateX(50px)`!)"
    }
  },
  {
    "id": "m15-l02",
    "moduleId": "m15",
    "order": 2,
    "title": "3D Transforms & `perspective`",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l01"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "3d"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Adding `perspective` introduces depth foreshortening so `rotateY()` and `rotateX()` look three-dimensional.",
    "definition": "3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards.",
    "whyItExists": "Without `perspective` on the parent (or `perspective(...)` first in `transform`), 3D rotation looks flat.",
    "syntax": {
      "code": ".stage { perspective: 600px; }\n.flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }",
      "language": "css",
      "highlights": [
        "3D Transforms & `perspective`"
      ]
    },
    "lineByLine": [
      {
        "line": ".stage { perspective: 600px; }",
        "explanation": "Executes or declares `.stage { perspective: 600px; }` as part of `3D Transforms & `perspective``."
      },
      {
        "line": ".flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }",
        "explanation": "Executes or declares `.flip-tile { width: 140px; padding: 14px; background` as part of `3D Transforms & `perspective``."
      }
    ],
    "whenAndWhere": [
      "Use 3D Transforms & `perspective` when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing 3D Transforms & `perspective` for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `3D Transforms & `perspective`` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"stage\"><div class=\"flip-tile\">3D Perspective Tile</div></div>",
      "css": ".stage { perspective: 600px; }\n.flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }",
      "js": "",
      "description": "Modify the code tabs to observe how `3D Transforms & `perspective`` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "3D Transforms & `perspective`",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built 3D Transforms & `perspective`",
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
        "wrongCode": ".card { transform: rotateY(30deg); } /* with no perspective */",
        "whyItFails": "Renders merely squeezed horizontally rather than 3D depth.",
        "correctedCode": "Put `perspective: 600px` on the parent."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: 3D Transforms & `perspective` -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for 3D Transforms & `perspective` inside the starter workspace.",
          "hints": [
            "Recall the core role of 3D Transforms & `perspective`: 3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards.",
            "Check the syntax key tokens: 3D Transforms & `perspective`.",
            "Begin with: .stage { perspective: 600px; }",
            "Full working snippet:\n.stage { perspective: 600px; }\n.flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".flip-tile",
            "description": "Rendered output includes a valid target element for 3D Transforms & `perspective`."
          },
          "solutionSnippet": ".stage { perspective: 600px; }\n.flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for 3D Transforms & `perspective` and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"stage\"><div class=\"flip-tile\">3D Perspective Tile</div></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".flip-tile",
            "description": "Structure or style constraint verified for 3D Transforms & `perspective`."
          },
          "solutionSnippet": ".stage { perspective: 600px; }\n.flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `3D Transforms & `perspective`` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `3D Transforms & `perspective`` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".flip-tile",
          "description": "Rendered output includes a valid target element for 3D Transforms & `perspective`."
        },
        {
          "kind": "dom-exists",
          "selector": ".flip-tile",
          "description": "Structure or style constraint verified for 3D Transforms & `perspective`."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"stage\"><div class=\"flip-tile\">3D Perspective Tile</div></div>",
        "css": ".stage { perspective: 600px; }\n.flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define 3D Transforms & `perspective` and state its primary syntax or role.",
          "modelAnswer": "3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards."
        },
        {
          "marks": 5,
          "question": "Explain why 3D Transforms & `perspective` exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Without `perspective` on the parent (or `perspective(...)` first in `transform`), 3D rotation looks flat. Example: `.stage { perspective: 600px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `3D Transforms & `perspective`` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is 3D Transforms & `perspective` in one sentence?",
          "answer": "3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards."
        },
        {
          "question": "What common bug happens with 3D Transforms & `perspective` and how do you fix it?",
          "answer": "Renders merely squeezed horizontally rather than 3D depth."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards.",
        "Why: Without `perspective` on the parent (or `perspective(...)` first in `transform`), 3D rotation looks flat.",
        "Watch out: Renders merely squeezed horizontally rather than 3D depth."
      ],
      "keySyntax": [
        ".stage { perspective: 600px; }",
        ".flip-tile { width: 140px; padding: 14px; background: #0f766e; color: #fff; border-radius: 8px; transform: rotateY(18deg); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of 3D Transforms & `perspective`.",
          "answer": "3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards."
        },
        {
          "prompt": "Fix this mistake: `.card { transform: rotateY(30deg); } /* with no perspective */`",
          "answer": "Put `perspective: 600px` on the parent."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `3D Transforms & `perspective``?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d`",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: 3D transforms operate along X/Y/Z axes inside a `perspective` container, paired with `transform-style: preserve-3d` and `backface-visibility: hidden` for flip cards. (Without `perspective` on the parent (or `perspective(...)` first in `transform`), 3D rotation looks flat.)"
    }
  },
  {
    "id": "m15-l03",
    "moduleId": "m15",
    "order": 3,
    "title": "CSS Transitions, Duration, Delay & Timing Functions",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l02"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "css"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Transitions interpolate smoothly whenever a CSS property changes due to `:hover`, `:focus`, or class toggles.",
    "definition": "`transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves.",
    "whyItExists": "Never write `transition: all` lazily—name specific properties (`transform, background-color`) to avoid animating layout accidentally.",
    "syntax": {
      "code": ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }\n.ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }",
      "language": "css",
      "highlights": [
        "CSS Transitions, Duration, Delay & Timing Functions"
      ]
    },
    "lineByLine": [
      {
        "line": ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }",
        "explanation": "Executes or declares `.ease-btn { background: #2451e6; color: #fff; border` as part of `CSS Transitions, Duration, Delay & Timing Functions`."
      },
      {
        "line": ".ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }",
        "explanation": "Executes or declares `.ease-btn:hover { background: #1c41bf; transform: tr` as part of `CSS Transitions, Duration, Delay & Timing Functions`."
      }
    ],
    "whenAndWhere": [
      "Use CSS Transitions, Duration, Delay & Timing Functions when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSS Transitions, Duration, Delay & Timing Functions for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSS Transitions, Duration, Delay & Timing Functions` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<button class=\"ease-btn\">Snappy Cubic-Bezier Button</button>",
      "css": ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }\n.ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }",
      "js": "",
      "description": "Modify the code tabs to observe how `CSS Transitions, Duration, Delay & Timing Functions` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSS Transitions, Duration, Delay & Timing Functions",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSS Transitions, Duration, Delay & Timing Functions",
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
        "wrongCode": ".btn { transition: all 0.5s linear; }",
        "whyItFails": "Animates accidental height/border shifts linearly and feels sluggish.",
        "correctedCode": "Target explicit GPU properties (`transform`, `opacity`) with fast 140–220ms easing."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSS Transitions, Duration, Delay & Timing Functions -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSS Transitions, Duration, Delay & Timing Functions inside the starter workspace.",
          "hints": [
            "Recall the core role of CSS Transitions, Duration, Delay & Timing Functions: `transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves.",
            "Check the syntax key tokens: CSS Transitions, Duration, Delay & Timing Functions.",
            "Begin with: .ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }",
            "Full working snippet:\n.ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }\n.ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".ease-btn",
            "description": "Rendered output includes a valid target element for CSS Transitions, Duration, Delay & Timing Functions."
          },
          "solutionSnippet": ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }\n.ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSS Transitions, Duration, Delay & Timing Functions and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<button class=\"ease-btn\">Snappy Cubic-Bezier Button</button>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".ease-btn",
            "description": "Structure or style constraint verified for CSS Transitions, Duration, Delay & Timing Functions."
          },
          "solutionSnippet": ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }\n.ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSS Transitions, Duration, Delay & Timing Functions` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSS Transitions, Duration, Delay & Timing Functions` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".ease-btn",
          "description": "Rendered output includes a valid target element for CSS Transitions, Duration, Delay & Timing Functions."
        },
        {
          "kind": "dom-exists",
          "selector": ".ease-btn",
          "description": "Structure or style constraint verified for CSS Transitions, Duration, Delay & Timing Functions."
        }
      ],
      "sampleSolution": {
        "html": "<button class=\"ease-btn\">Snappy Cubic-Bezier Button</button>",
        "css": ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }\n.ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSS Transitions, Duration, Delay & Timing Functions and state its primary syntax or role.",
          "modelAnswer": "`transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves."
        },
        {
          "marks": 5,
          "question": "Explain why CSS Transitions, Duration, Delay & Timing Functions exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Never write `transition: all` lazily—name specific properties (`transform, background-color`) to avoid animating layout accidentally. Example: `.ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSS Transitions, Duration, Delay & Timing Functions` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSS Transitions, Duration, Delay & Timing Functions in one sentence?",
          "answer": "`transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves."
        },
        {
          "question": "What common bug happens with CSS Transitions, Duration, Delay & Timing Functions and how do you fix it?",
          "answer": "Animates accidental height/border shifts linearly and feels sluggish."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves.",
        "Why: Never write `transition: all` lazily—name specific properties (`transform, background-color`) to avoid animating layout accidentally.",
        "Watch out: Animates accidental height/border shifts linearly and feels sluggish."
      ],
      "keySyntax": [
        ".ease-btn { background: #2451e6; color: #fff; border: 0; padding: 10px 18px; border-radius: 6px; transition: background-color 180ms cubic-bezier(0.2, 0.8, 0.2, 1), transform 180ms ease-out; }",
        ".ease-btn:hover { background: #1c41bf; transform: translateY(-2px); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSS Transitions, Duration, Delay & Timing Functions.",
          "answer": "`transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves."
        },
        {
          "prompt": "Fix this mistake: `.btn { transition: all 0.5s linear; }`",
          "answer": "Target explicit GPU properties (`transform`, `opacity`) with fast 140–220ms easing."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSS Transitions, Duration, Delay & Timing Functions`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy en"
      ],
      "correctIndex": 3,
      "explanation": "Correct: `transition: property duration timing-function delay` smooths state transitions using `ease`, `ease-out` (snappy entries), or custom `cubic-bezier(x1,y1,x2,y2)` curves. (Never write `transition: all` lazily—name specific properties (`transform, background-color`) to avoid animating layout accidentally.)"
    },
    "labId": "lab-animation-easing"
  },
  {
    "id": "m15-l04",
    "moduleId": "m15",
    "order": 4,
    "title": "Transitioning from `display: none` (`@starting-style`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l03"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "transitioning"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Traditionally elements popping from `display: none` to `block` skipped transitions—now `@starting-style` gives them an entry frame!",
    "definition": "`@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`.",
    "whyItExists": "Enables smooth modal fade-ins cleanly without JS `requestAnimationFrame` workarounds.",
    "syntax": {
      "code": ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }\n@starting-style { .fade-box { opacity: 0; } }",
      "language": "css",
      "highlights": [
        "Transitioning from `display: none` (`@starting-style`)"
      ]
    },
    "lineByLine": [
      {
        "line": ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }",
        "explanation": "Executes or declares `.fade-box { opacity: 1; transition: opacity 250ms ea` as part of `Transitioning from `display: none` (`@starting-style`)`."
      },
      {
        "line": "@starting-style { .fade-box { opacity: 0; } }",
        "explanation": "Executes or declares `@starting-style { .fade-box { opacity: 0; } }` as part of `Transitioning from `display: none` (`@starting-style`)`."
      }
    ],
    "whenAndWhere": [
      "Use Transitioning from `display: none` (`@starting-style`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Transitioning from `display: none` (`@starting-style`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Transitioning from `display: none` (`@starting-style`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"fade-box\">Entry animation via @starting-style!</div>",
      "css": ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }\n@starting-style { .fade-box { opacity: 0; } }",
      "js": "",
      "description": "Modify the code tabs to observe how `Transitioning from `display: none` (`@starting-style`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Transitioning from `display: none` (`@starting-style`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Transitioning from `display: none` (`@starting-style`)",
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
        "wrongCode": "/* Hacking display: none transitions using setTimeout(..., 20) class chains */",
        "whyItFails": "Race conditions when toggled rapidly.",
        "correctedCode": "Use `@starting-style` + `transition-behavior: allow-discrete`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Transitioning from `display: none` (`@starting-style`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Transitioning from `display: none` (`@starting-style`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Transitioning from `display: none` (`@starting-style`): `@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`.",
            "Check the syntax key tokens: Transitioning from `display: none` (`@starting-style`).",
            "Begin with: .fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }",
            "Full working snippet:\n.fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }\n@starting-style { .fade-box { opacity: 0; } }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".fade-box",
            "description": "Rendered output includes a valid target element for Transitioning from `display: none` (`@starting-style`)."
          },
          "solutionSnippet": ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }\n@starting-style { .fade-box { opacity: 0; } }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Transitioning from `display: none` (`@starting-style`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"fade-box\">Entry animation via @starting-style!</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".fade-box",
            "description": "Structure or style constraint verified for Transitioning from `display: none` (`@starting-style`)."
          },
          "solutionSnippet": ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }\n@starting-style { .fade-box { opacity: 0; } }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Transitioning from `display: none` (`@starting-style`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Transitioning from `display: none` (`@starting-style`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".fade-box",
          "description": "Rendered output includes a valid target element for Transitioning from `display: none` (`@starting-style`)."
        },
        {
          "kind": "dom-exists",
          "selector": ".fade-box",
          "description": "Structure or style constraint verified for Transitioning from `display: none` (`@starting-style`)."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"fade-box\">Entry animation via @starting-style!</div>",
        "css": ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }\n@starting-style { .fade-box { opacity: 0; } }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Transitioning from `display: none` (`@starting-style`) and state its primary syntax or role.",
          "modelAnswer": "`@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`."
        },
        {
          "marks": 5,
          "question": "Explain why Transitioning from `display: none` (`@starting-style`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Enables smooth modal fade-ins cleanly without JS `requestAnimationFrame` workarounds. Example: `.fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Transitioning from `display: none` (`@starting-style`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Transitioning from `display: none` (`@starting-style`) in one sentence?",
          "answer": "`@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`."
        },
        {
          "question": "What common bug happens with Transitioning from `display: none` (`@starting-style`) and how do you fix it?",
          "answer": "Race conditions when toggled rapidly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`.",
        "Why: Enables smooth modal fade-ins cleanly without JS `requestAnimationFrame` workarounds.",
        "Watch out: Race conditions when toggled rapidly."
      ],
      "keySyntax": [
        ".fade-box { opacity: 1; transition: opacity 250ms ease; background: #ebf0fe; padding: 12px; border-radius: 6px; }",
        "@starting-style { .fade-box { opacity: 0; } }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Transitioning from `display: none` (`@starting-style`).",
          "answer": "`@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`."
        },
        {
          "prompt": "Fix this mistake: `/* Hacking display: none transitions using setTimeout(..., 20) class chains */`",
          "answer": "Use `@starting-style` + `transition-behavior: allow-discrete`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Transitioning from `display: none` (`@starting-style`)`?",
      "options": [
        "`@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates disc",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: `@starting-style` declares initial before-open styles while `transition-behavior: allow-discrete` interpolates discrete properties cleanly on `<dialog>` and `[popover]`. (Enables smooth modal fade-ins cleanly without JS `requestAnimationFrame` workarounds.)"
    }
  },
  {
    "id": "m15-l05",
    "moduleId": "m15",
    "order": 5,
    "title": "`@keyframes` Animations & Timeline Controls",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l04"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "`@keyframes`"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Unlike transitions (A->B on trigger), `@keyframes` run multi-step loops, pulses, or entry choreography automatically.",
    "definition": "`@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly).",
    "whyItExists": "Keep keyframe motion purposeful (loading skeletons, subtle entry) rather than distracting reading.",
    "syntax": {
      "code": "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }",
      "language": "css",
      "highlights": [
        "`@keyframes` Animations & Timeline Controls"
      ]
    },
    "lineByLine": [
      {
        "line": "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }",
        "explanation": "Executes or declares `@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 5` as part of ``@keyframes` Animations & Timeline Controls`."
      },
      {
        "line": ".skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }",
        "explanation": "Executes or declares `.skeleton { height: 22px; width: 220px; border-radiu` as part of ``@keyframes` Animations & Timeline Controls`."
      }
    ],
    "whenAndWhere": [
      "Use `@keyframes` Animations & Timeline Controls when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing `@keyframes` Animations & Timeline Controls for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets ``@keyframes` Animations & Timeline Controls` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"skeleton\" aria-label=\"Loading indicator\"></div>",
      "css": "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }",
      "js": "",
      "description": "Modify the code tabs to observe how ``@keyframes` Animations & Timeline Controls` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "`@keyframes` Animations & Timeline Controls",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built `@keyframes` Animations & Timeline Controls",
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
        "wrongCode": ".spinner { animation: spin 1s linear; } /* forgot infinite */",
        "whyItFails": "Spins once for 1 second and stops permanently.",
        "correctedCode": "Add `infinite` for repeating loaders or `forwards` for one-shot reveals."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: `@keyframes` Animations & Timeline Controls -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for `@keyframes` Animations & Timeline Controls inside the starter workspace.",
          "hints": [
            "Recall the core role of `@keyframes` Animations & Timeline Controls: `@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly).",
            "Check the syntax key tokens: `@keyframes` Animations & Timeline Controls.",
            "Begin with: @keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }",
            "Full working snippet:\n@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".skeleton",
            "description": "Rendered output includes a valid target element for `@keyframes` Animations & Timeline Controls."
          },
          "solutionSnippet": "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for `@keyframes` Animations & Timeline Controls and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"skeleton\" aria-label=\"Loading indicator\"></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".skeleton",
            "description": "Structure or style constraint verified for `@keyframes` Animations & Timeline Controls."
          },
          "solutionSnippet": "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating ``@keyframes` Animations & Timeline Controls` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for ``@keyframes` Animations & Timeline Controls` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".skeleton",
          "description": "Rendered output includes a valid target element for `@keyframes` Animations & Timeline Controls."
        },
        {
          "kind": "dom-exists",
          "selector": ".skeleton",
          "description": "Structure or style constraint verified for `@keyframes` Animations & Timeline Controls."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"skeleton\" aria-label=\"Loading indicator\"></div>",
        "css": "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }\n.skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define `@keyframes` Animations & Timeline Controls and state its primary syntax or role.",
          "modelAnswer": "`@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly)."
        },
        {
          "marks": 5,
          "question": "Explain why `@keyframes` Animations & Timeline Controls exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Keep keyframe motion purposeful (loading skeletons, subtle entry) rather than distracting reading. Example: `@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying ``@keyframes` Animations & Timeline Controls` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is `@keyframes` Animations & Timeline Controls in one sentence?",
          "answer": "`@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly)."
        },
        {
          "question": "What common bug happens with `@keyframes` Animations & Timeline Controls and how do you fix it?",
          "answer": "Spins once for 1 second and stops permanently."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly).",
        "Why: Keep keyframe motion purposeful (loading skeletons, subtle entry) rather than distracting reading.",
        "Watch out: Spins once for 1 second and stops permanently."
      ],
      "keySyntax": [
        "@keyframes pulse-bar { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }",
        ".skeleton { height: 22px; width: 220px; border-radius: 6px; background: #cbd5e1; animation: pulse-bar 1.6s ease-in-out infinite; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of `@keyframes` Animations & Timeline Controls.",
          "answer": "`@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly)."
        },
        {
          "prompt": "Fix this mistake: `.spinner { animation: spin 1s linear; } /* forgot infinite */`",
          "answer": "Add `infinite` for repeating loaders or `forwards` for one-shot reveals."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes ``@keyframes` Animations & Timeline Controls`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "`@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: `@keyframes name { from {} to {} }` pairs with `animation: name duration timing delay iteration direction fill-mode` (`forwards` preserves final state, `alternate` ping-pongs smoothly). (Keep keyframe motion purposeful (loading skeletons, subtle entry) rather than distracting reading.)"
    },
    "labId": "lab-animation-easing"
  },
  {
    "id": "m15-l06",
    "moduleId": "m15",
    "order": 6,
    "title": "Animation Direction, Fill Mode & Iteration States",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l05"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "animation"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "`animation-fill-mode` (`none`, `forwards`, `backwards`, `both`) and `animation-play-state` prevent snapping glitches before/after playback.",
    "definition": "`forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles.",
    "whyItExists": "Delayed entrance animations flash visibly at full opacity first unless `fill-mode: backwards` or `both` is applied!",
    "syntax": {
      "code": "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }\n.reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }",
      "language": "css",
      "highlights": [
        "Animation Direction, Fill Mode & Iteration States"
      ]
    },
    "lineByLine": [
      {
        "line": "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }",
        "explanation": "Executes or declares `@keyframes slideIn { from { opacity: 0; transform: t` as part of `Animation Direction, Fill Mode & Iteration States`."
      },
      {
        "line": ".reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }",
        "explanation": "Executes or declares `.reveal { animation: slideIn 250ms ease-out 100ms bo` as part of `Animation Direction, Fill Mode & Iteration States`."
      }
    ],
    "whenAndWhere": [
      "Use Animation Direction, Fill Mode & Iteration States when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Animation Direction, Fill Mode & Iteration States for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Animation Direction, Fill Mode & Iteration States` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"reveal\">Smooth delayed reveal using fill-mode: both</div>",
      "css": "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }\n.reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Animation Direction, Fill Mode & Iteration States` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Animation Direction, Fill Mode & Iteration States",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Animation Direction, Fill Mode & Iteration States",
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
        "wrongCode": ".slide { animation: slideIn 0.4s 0.3s; } /* missing backwards fill */",
        "whyItFails": "Flashes visible at final spot for 300ms before snapping back to start!",
        "correctedCode": "Use `animation: slideIn 0.4s 0.3s both;`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Animation Direction, Fill Mode & Iteration States -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Animation Direction, Fill Mode & Iteration States inside the starter workspace.",
          "hints": [
            "Recall the core role of Animation Direction, Fill Mode & Iteration States: `forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles.",
            "Check the syntax key tokens: Animation Direction, Fill Mode & Iteration States.",
            "Begin with: @keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }",
            "Full working snippet:\n@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }\n.reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".reveal",
            "description": "Rendered output includes a valid target element for Animation Direction, Fill Mode & Iteration States."
          },
          "solutionSnippet": "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }\n.reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Animation Direction, Fill Mode & Iteration States and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"reveal\">Smooth delayed reveal using fill-mode: both</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".reveal",
            "description": "Structure or style constraint verified for Animation Direction, Fill Mode & Iteration States."
          },
          "solutionSnippet": "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }\n.reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Animation Direction, Fill Mode & Iteration States` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Animation Direction, Fill Mode & Iteration States` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".reveal",
          "description": "Rendered output includes a valid target element for Animation Direction, Fill Mode & Iteration States."
        },
        {
          "kind": "dom-exists",
          "selector": ".reveal",
          "description": "Structure or style constraint verified for Animation Direction, Fill Mode & Iteration States."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"reveal\">Smooth delayed reveal using fill-mode: both</div>",
        "css": "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }\n.reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Animation Direction, Fill Mode & Iteration States and state its primary syntax or role.",
          "modelAnswer": "`forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles."
        },
        {
          "marks": 5,
          "question": "Explain why Animation Direction, Fill Mode & Iteration States exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Delayed entrance animations flash visibly at full opacity first unless `fill-mode: backwards` or `both` is applied! Example: `@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Animation Direction, Fill Mode & Iteration States` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Animation Direction, Fill Mode & Iteration States in one sentence?",
          "answer": "`forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles."
        },
        {
          "question": "What common bug happens with Animation Direction, Fill Mode & Iteration States and how do you fix it?",
          "answer": "Flashes visible at final spot for 300ms before snapping back to start!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles.",
        "Why: Delayed entrance animations flash visibly at full opacity first unless `fill-mode: backwards` or `both` is applied!",
        "Watch out: Flashes visible at final spot for 300ms before snapping back to start!"
      ],
      "keySyntax": [
        "@keyframes slideIn { from { opacity: 0; transform: translateX(-12px); } to { opacity: 1; transform: translateX(0); } }",
        ".reveal { animation: slideIn 250ms ease-out 100ms both; padding: 10px; background: #ebf0fe; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Animation Direction, Fill Mode & Iteration States.",
          "answer": "`forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles."
        },
        {
          "prompt": "Fix this mistake: `.slide { animation: slideIn 0.4s 0.3s; } /* missing backwards fill */`",
          "answer": "Use `animation: slideIn 0.4s 0.3s both;`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Animation Direction, Fill Mode & Iteration States`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animat",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: `forwards` retains the `100%` keyframe after completion; `backwards` applies `0%` during `animation-delay`; `animation-direction: alternate` reverses cleanly on odd cycles. (Delayed entrance animations flash visibly at full opacity first unless `fill-mode: backwards` or `both` is applied!)"
    }
  },
  {
    "id": "m15-l07",
    "moduleId": "m15",
    "order": 7,
    "title": "Scroll-Driven Animations & View Transitions",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l06"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "scroll-driven"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Reading progress bars and smooth route transitions once demanded scroll listeners—CSS `scroll()` timelines run off the main thread smoothly.",
    "definition": "`animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions.",
    "whyItExists": "Off-main-thread compositor timelines eliminate janky scroll-listener stuttering.",
    "syntax": {
      "code": "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }",
      "language": "css",
      "highlights": [
        "Scroll-Driven Animations & View Transitions"
      ]
    },
    "lineByLine": [
      {
        "line": "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }",
        "explanation": "Executes or declares `@keyframes growBar { from { transform: scaleX(0); } ` as part of `Scroll-Driven Animations & View Transitions`."
      },
      {
        "line": ".prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }",
        "explanation": "Executes or declares `.prog-bar { height: 6px; background: #2451e6; transf` as part of `Scroll-Driven Animations & View Transitions`."
      }
    ],
    "whenAndWhere": [
      "Use Scroll-Driven Animations & View Transitions when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Scroll-Driven Animations & View Transitions for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Scroll-Driven Animations & View Transitions` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"prog-bar\" aria-label=\"Scroll progress demo\"></div>",
      "css": "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }",
      "js": "",
      "description": "Modify the code tabs to observe how `Scroll-Driven Animations & View Transitions` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Scroll-Driven Animations & View Transitions",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Scroll-Driven Animations & View Transitions",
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
        "wrongCode": "window.addEventListener('scroll', () => { bar.style.width = ... });",
        "whyItFails": "Synchronous main-thread layout thrashing on every scroll tick.",
        "correctedCode": "Prefer `@supports (animation-timeline: scroll())` with `transform: scaleX()`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Scroll-Driven Animations & View Transitions -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Scroll-Driven Animations & View Transitions inside the starter workspace.",
          "hints": [
            "Recall the core role of Scroll-Driven Animations & View Transitions: `animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions.",
            "Check the syntax key tokens: Scroll-Driven Animations & View Transitions.",
            "Begin with: @keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }",
            "Full working snippet:\n@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".prog-bar",
            "description": "Rendered output includes a valid target element for Scroll-Driven Animations & View Transitions."
          },
          "solutionSnippet": "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Scroll-Driven Animations & View Transitions and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"prog-bar\" aria-label=\"Scroll progress demo\"></div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".prog-bar",
            "description": "Structure or style constraint verified for Scroll-Driven Animations & View Transitions."
          },
          "solutionSnippet": "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Scroll-Driven Animations & View Transitions` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Scroll-Driven Animations & View Transitions` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".prog-bar",
          "description": "Rendered output includes a valid target element for Scroll-Driven Animations & View Transitions."
        },
        {
          "kind": "dom-exists",
          "selector": ".prog-bar",
          "description": "Structure or style constraint verified for Scroll-Driven Animations & View Transitions."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"prog-bar\" aria-label=\"Scroll progress demo\"></div>",
        "css": "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }\n.prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Scroll-Driven Animations & View Transitions and state its primary syntax or role.",
          "modelAnswer": "`animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions."
        },
        {
          "marks": 5,
          "question": "Explain why Scroll-Driven Animations & View Transitions exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Off-main-thread compositor timelines eliminate janky scroll-listener stuttering. Example: `@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Scroll-Driven Animations & View Transitions` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Scroll-Driven Animations & View Transitions in one sentence?",
          "answer": "`animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions."
        },
        {
          "question": "What common bug happens with Scroll-Driven Animations & View Transitions and how do you fix it?",
          "answer": "Synchronous main-thread layout thrashing on every scroll tick."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "`animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions.",
        "Why: Off-main-thread compositor timelines eliminate janky scroll-listener stuttering.",
        "Watch out: Synchronous main-thread layout thrashing on every scroll tick."
      ],
      "keySyntax": [
        "@keyframes growBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }",
        ".prog-bar { height: 6px; background: #2451e6; transform-origin: left; transform: scaleX(0.65); }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Scroll-Driven Animations & View Transitions.",
          "answer": "`animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions."
        },
        {
          "prompt": "Fix this mistake: `window.addEventListener('scroll', () => { bar.style.width = ... });`",
          "answer": "Prefer `@supports (animation-timeline: scroll())` with `transform: scaleX()`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Scroll-Driven Animations & View Transitions`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "`animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects "
      ],
      "correctIndex": 3,
      "explanation": "Correct: `animation-timeline: scroll()` drives keyframes proportionally by scroll progress; `view-transition-name` connects shared elements across DOM transitions. (Off-main-thread compositor timelines eliminate janky scroll-listener stuttering.)"
    }
  },
  {
    "id": "m15-l08",
    "moduleId": "m15",
    "order": 8,
    "title": "Reduced Motion Accessibility (`prefers-reduced-motion`)",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l07"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "reduced"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Parallax and sweeping zoom effects can trigger physical nausea and migraines for users with vestibular disorders.",
    "definition": "Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`.",
    "whyItExists": "Keep subtle opacity cross-fades while suppressing large spatial translations cleanly.",
    "syntax": {
      "code": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
      "language": "css",
      "highlights": [
        "Reduced Motion Accessibility (`prefers-reduced-motion`)"
      ]
    },
    "lineByLine": [
      {
        "line": "@media (prefers-reduced-motion: reduce) {",
        "explanation": "Executes or declares `@media (prefers-reduced-motion: reduce) {` as part of `Reduced Motion Accessibility (`prefers-reduced-motion`)`."
      },
      {
        "line": "*, *::before, *::after {",
        "explanation": "Executes or declares `*, *::before, *::after {` as part of `Reduced Motion Accessibility (`prefers-reduced-motion`)`."
      },
      {
        "line": "animation-duration: 0.01ms !important;",
        "explanation": "Executes or declares `animation-duration: 0.01ms !important;` as part of `Reduced Motion Accessibility (`prefers-reduced-motion`)`."
      },
      {
        "line": "transition-duration: 0.01ms !important;",
        "explanation": "Executes or declares `transition-duration: 0.01ms !important;` as part of `Reduced Motion Accessibility (`prefers-reduced-motion`)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Reduced Motion Accessibility (`prefers-reduced-motion`)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Reduced Motion Accessibility (`prefers-reduced-motion`)`."
      }
    ],
    "whenAndWhere": [
      "Use Reduced Motion Accessibility (`prefers-reduced-motion`) when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Reduced Motion Accessibility (`prefers-reduced-motion`) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Reduced Motion Accessibility (`prefers-reduced-motion`)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Motion stays safe & respectful when user enables Reduced Motion in OS Settings.</p>",
      "css": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
      "js": "",
      "description": "Modify the code tabs to observe how `Reduced Motion Accessibility (`prefers-reduced-motion`)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Reduced Motion Accessibility (`prefers-reduced-motion`)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Reduced Motion Accessibility (`prefers-reduced-motion`)",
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
        "wrongCode": "/* Ignoring reduced-motion preferences on auto-looping hero slides */",
        "whyItFails": "Fails WCAG 2.3.3 Motion from Interactions.",
        "correctedCode": "Always gate sweeping motion with `prefers-reduced-motion`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Reduced Motion Accessibility (`prefers-reduced-motion`) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Reduced Motion Accessibility (`prefers-reduced-motion`) inside the starter workspace.",
          "hints": [
            "Recall the core role of Reduced Motion Accessibility (`prefers-reduced-motion`): Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`.",
            "Check the syntax key tokens: Reduced Motion Accessibility (`prefers-reduced-motion`).",
            "Begin with: @media (prefers-reduced-motion: reduce) {",
            "Full working snippet:\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Reduced Motion Accessibility (`prefers-reduced-motion`)."
          },
          "solutionSnippet": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Reduced Motion Accessibility (`prefers-reduced-motion`) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Motion stays safe & respectful when user enables Reduced Motion in OS Settings.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Reduced Motion Accessibility (`prefers-reduced-motion`)."
          },
          "solutionSnippet": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Reduced Motion Accessibility (`prefers-reduced-motion`)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Reduced Motion Accessibility (`prefers-reduced-motion`)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Reduced Motion Accessibility (`prefers-reduced-motion`)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Reduced Motion Accessibility (`prefers-reduced-motion`)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Motion stays safe & respectful when user enables Reduced Motion in OS Settings.</p>",
        "css": "@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Reduced Motion Accessibility (`prefers-reduced-motion`) and state its primary syntax or role.",
          "modelAnswer": "Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`."
        },
        {
          "marks": 5,
          "question": "Explain why Reduced Motion Accessibility (`prefers-reduced-motion`) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Keep subtle opacity cross-fades while suppressing large spatial translations cleanly. Example: `@media (prefers-reduced-motion: reduce) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Reduced Motion Accessibility (`prefers-reduced-motion`)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Reduced Motion Accessibility (`prefers-reduced-motion`) in one sentence?",
          "answer": "Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`."
        },
        {
          "question": "What common bug happens with Reduced Motion Accessibility (`prefers-reduced-motion`) and how do you fix it?",
          "answer": "Fails WCAG 2.3.3 Motion from Interactions."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`.",
        "Why: Keep subtle opacity cross-fades while suppressing large spatial translations cleanly.",
        "Watch out: Fails WCAG 2.3.3 Motion from Interactions."
      ],
      "keySyntax": [
        "@media (prefers-reduced-motion: reduce) {",
        "*, *::before, *::after {",
        "animation-duration: 0.01ms !important;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Reduced Motion Accessibility (`prefers-reduced-motion`).",
          "answer": "Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`."
        },
        {
          "prompt": "Fix this mistake: `/* Ignoring reduced-motion preferences on auto-looping hero slides */`",
          "answer": "Always gate sweeping motion with `prefers-reduced-motion`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Reduced Motion Accessibility (`prefers-reduced-motion`)`?",
      "options": [
        "Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@med",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Wrap decorative motion inside `@media (prefers-reduced-motion: no-preference)` or neutralize durations inside `@media (prefers-reduced-motion: reduce)`. (Keep subtle opacity cross-fades while suppressing large spatial translations cleanly.)"
    }
  },
  {
    "id": "m15-l09",
    "moduleId": "m15",
    "order": 9,
    "title": "Compositor Performance & Avoiding `will-change` Bloat",
    "subject": "css",
    "track": "track-a",
    "estimatedMinutes": 12,
    "priority": "Core",
    "prerequisites": [
      "m15-l08"
    ],
    "bookRef": {
      "chapters": [
        18
      ],
      "pages": "137-143"
    },
    "tags": [
      "css",
      "compositor"
    ],
    "modes": [
      "complete",
      "exam"
    ],
    "introduction": "Smooth 60/120fps animations touch ONLY `transform` and `opacity` on the GPU compositor.",
    "definition": "Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM.",
    "whyItExists": "Check Chrome DevTools Rendering -> Paint Flashing to spot expensive layout/paint triggers.",
    "syntax": {
      "code": ".gpu-tile {\n  padding: 12px;\n  background: #2451e6;\n  color: #fff;\n  border-radius: 8px;\n  transition: transform 150ms ease, opacity 150ms ease;\n}\n.gpu-tile:hover { transform: translateY(-2px); opacity: 0.92; }",
      "language": "css",
      "highlights": [
        "Compositor Performance & Avoiding `will-change` Bloat"
      ]
    },
    "lineByLine": [
      {
        "line": ".gpu-tile {",
        "explanation": "Executes or declares `.gpu-tile {` as part of `Compositor Performance & Avoiding `will-change` Bloat`."
      },
      {
        "line": "padding: 12px;",
        "explanation": "Executes or declares `padding: 12px;` as part of `Compositor Performance & Avoiding `will-change` Bloat`."
      },
      {
        "line": "background: #2451e6;",
        "explanation": "Executes or declares `background: #2451e6;` as part of `Compositor Performance & Avoiding `will-change` Bloat`."
      },
      {
        "line": "color: #fff;",
        "explanation": "Executes or declares `color: #fff;` as part of `Compositor Performance & Avoiding `will-change` Bloat`."
      },
      {
        "line": "border-radius: 8px;",
        "explanation": "Executes or declares `border-radius: 8px;` as part of `Compositor Performance & Avoiding `will-change` Bloat`."
      },
      {
        "line": "transition: transform 150ms ease, opacity 150ms ease;",
        "explanation": "Executes or declares `transition: transform 150ms ease, opacity 150ms ease` as part of `Compositor Performance & Avoiding `will-change` Bloat`."
      }
    ],
    "whenAndWhere": [
      "Use Compositor Performance & Avoiding `will-change` Bloat when implementing standard CSS structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Compositor Performance & Avoiding `will-change` Bloat for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Compositor Performance & Avoiding `will-change` Bloat` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div class=\"gpu-tile\">Pure GPU Compositor Transition</div>",
      "css": ".gpu-tile {\n  padding: 12px;\n  background: #2451e6;\n  color: #fff;\n  border-radius: 8px;\n  transition: transform 150ms ease, opacity 150ms ease;\n}\n.gpu-tile:hover { transform: translateY(-2px); opacity: 0.92; }",
      "js": "",
      "description": "Modify the code tabs to observe how `Compositor Performance & Avoiding `will-change` Bloat` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Compositor Performance & Avoiding `will-change` Bloat",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Compositor Performance & Avoiding `will-change` Bloat",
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
        "wrongCode": "* { will-change: transform, opacity; }",
        "whyItFails": "Forces every DOM element onto separate GPU memory textures, crashing mobile browsers.",
        "correctedCode": "Apply `will-change` only sparingly on proven slow animated elements."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Compositor Performance & Avoiding `will-change` Bloat -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Compositor Performance & Avoiding `will-change` Bloat inside the starter workspace.",
          "hints": [
            "Recall the core role of Compositor Performance & Avoiding `will-change` Bloat: Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM.",
            "Check the syntax key tokens: Compositor Performance & Avoiding `will-change` Bloat.",
            "Begin with: .gpu-tile {",
            "Full working snippet:\n.gpu-tile {\n  padding: 12px;\n  background: #2451e6;\n  color: #fff;\n  border-radius: 8px;\n  transition: transform 150ms ease, opacity 150ms ease;\n}\n.gpu-tile:hover { transform: translateY(-2px); opacity: 0.92; }"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".gpu-tile",
            "description": "Rendered output includes a valid target element for Compositor Performance & Avoiding `will-change` Bloat."
          },
          "solutionSnippet": ".gpu-tile {\n  padding: 12px;\n  background: #2451e6;\n  color: #fff;\n  border-radius: 8px;\n  transition: transform 150ms ease, opacity 150ms ease;\n}\n.gpu-tile:hover { transform: translateY(-2px); opacity: 0.92; }"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Compositor Performance & Avoiding `will-change` Bloat and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div class=\"gpu-tile\">Pure GPU Compositor Transition</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": ".gpu-tile",
            "description": "Structure or style constraint verified for Compositor Performance & Avoiding `will-change` Bloat."
          },
          "solutionSnippet": ".gpu-tile {\n  padding: 12px;\n  background: #2451e6;\n  color: #fff;\n  border-radius: 8px;\n  transition: transform 150ms ease, opacity 150ms ease;\n}\n.gpu-tile:hover { transform: translateY(-2px); opacity: 0.92; }"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Compositor Performance & Avoiding `will-change` Bloat` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Compositor Performance & Avoiding `will-change` Bloat` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": ".gpu-tile",
          "description": "Rendered output includes a valid target element for Compositor Performance & Avoiding `will-change` Bloat."
        },
        {
          "kind": "dom-exists",
          "selector": ".gpu-tile",
          "description": "Structure or style constraint verified for Compositor Performance & Avoiding `will-change` Bloat."
        }
      ],
      "sampleSolution": {
        "html": "<div class=\"gpu-tile\">Pure GPU Compositor Transition</div>",
        "css": ".gpu-tile {\n  padding: 12px;\n  background: #2451e6;\n  color: #fff;\n  border-radius: 8px;\n  transition: transform 150ms ease, opacity 150ms ease;\n}\n.gpu-tile:hover { transform: translateY(-2px); opacity: 0.92; }",
        "js": ""
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Compositor Performance & Avoiding `will-change` Bloat and state its primary syntax or role.",
          "modelAnswer": "Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM."
        },
        {
          "marks": 5,
          "question": "Explain why Compositor Performance & Avoiding `will-change` Bloat exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Check Chrome DevTools Rendering -> Paint Flashing to spot expensive layout/paint triggers. Example: `.gpu-tile {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Compositor Performance & Avoiding `will-change` Bloat` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Compositor Performance & Avoiding `will-change` Bloat in one sentence?",
          "answer": "Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM."
        },
        {
          "question": "What common bug happens with Compositor Performance & Avoiding `will-change` Bloat and how do you fix it?",
          "answer": "Forces every DOM element onto separate GPU memory textures, crashing mobile browsers."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM.",
        "Why: Check Chrome DevTools Rendering -> Paint Flashing to spot expensive layout/paint triggers.",
        "Watch out: Forces every DOM element onto separate GPU memory textures, crashing mobile browsers."
      ],
      "keySyntax": [
        ".gpu-tile {",
        "padding: 12px;",
        "background: #2451e6;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Compositor Performance & Avoiding `will-change` Bloat.",
          "answer": "Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM."
        },
        {
          "prompt": "Fix this mistake: `* { will-change: transform, opacity; }`",
          "answer": "Apply `will-change` only sparingly on proven slow animated elements."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Compositor Performance & Avoiding `will-change` Bloat`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers tempora",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Animating `transform` and `opacity` avoids Layout and Paint steps; `will-change` promotes compositor layers temporarily—excessive `will-change` exhausts GPU RAM. (Check Chrome DevTools Rendering -> Paint Flashing to spot expensive layout/paint triggers.)"
    }
  }
];
