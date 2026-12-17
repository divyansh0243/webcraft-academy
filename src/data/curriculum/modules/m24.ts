import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m24-l01",
    "moduleId": "m24",
    "order": 1,
    "title": "First Law of Web Security, Trust Boundaries & Ethics (Ch 23)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "first"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "The browser belongs to the user—every URL parameter, hidden field, cookie, header, and localStorage value can be edited or bypassed.",
    "definition": "Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023).",
    "whyItExists": "Every exercise in Track D operates exclusively in isolated synthetic simulations.",
    "syntax": {
      "code": "// First Law: Never Trust the Client\n// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)",
      "language": "javascript",
      "highlights": [
        "First Law of Web Security, Trust Boundaries & Ethics (Ch 23)"
      ]
    },
    "lineByLine": [
      {
        "line": "// First Law: Never Trust the Client",
        "explanation": "Documents `// First Law: Never Trust the Client` as part of `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)`."
      },
      {
        "line": "// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)",
        "explanation": "Documents `// Browser (Untrusted) --[Trust Boundary]--> Server Vali` as part of `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)`."
      }
    ],
    "whenAndWhere": [
      "Use First Law of Web Security, Trust Boundaries & Ethics (Ch 23) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing First Law of Web Security, Trust Boundaries & Ethics (Ch 23) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div style=\"padding:10px;border-left:4px solid #b91c1c;background:#fef2f2\"><strong>Trust Boundary:</strong> Client checks assist UX only; enforce validation & authorization strictly on server/rules.</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// First Law: Never Trust the Client\n// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)",
      "description": "Modify the code tabs to observe how `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "First Law of Web Security, Trust Boundaries & Ethics (Ch 23)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built First Law of Web Security, Trust Boundaries & Ethics (Ch 23)",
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
        "wrongCode": "Testing unauthorized external college or commercial websites 'out of curiosity'.",
        "whyItFails": "Unauthorized scanning or testing violates written scope rules and cyber laws.",
        "correctedCode": "Practice strictly on local loopback containers (`127.0.0.1`), OWASP Juice Shop, DVWA, or PortSwigger labs."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: First Law of Web Security, Trust Boundaries & Ethics (Ch 23) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for First Law of Web Security, Trust Boundaries & Ethics (Ch 23) inside the starter workspace.",
          "hints": [
            "Recall the core role of First Law of Web Security, Trust Boundaries & Ethics (Ch 23): Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023).",
            "Check the syntax key tokens: First Law of Web Security, Trust Boundaries & Ethics (Ch 23).",
            "Begin with: // First Law: Never Trust the Client",
            "Full working snippet:\n// First Law: Never Trust the Client\n// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div",
            "description": "Rendered output includes a valid target element for First Law of Web Security, Trust Boundaries & Ethics (Ch 23)."
          },
          "solutionSnippet": "// First Law: Never Trust the Client\n// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for First Law of Web Security, Trust Boundaries & Ethics (Ch 23) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div style=\"padding:10px;border-left:4px solid #b91c1c;background:#fef2f2\"><strong>Trust Boundary:</strong> Client checks assist UX only; enforce validation & authorization strictly on server/rules.</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div",
            "description": "Structure or style constraint verified for First Law of Web Security, Trust Boundaries & Ethics (Ch 23)."
          },
          "solutionSnippet": "// First Law: Never Trust the Client\n// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "div",
          "description": "Rendered output includes a valid target element for First Law of Web Security, Trust Boundaries & Ethics (Ch 23)."
        },
        {
          "kind": "dom-exists",
          "selector": "div",
          "description": "Structure or style constraint verified for First Law of Web Security, Trust Boundaries & Ethics (Ch 23)."
        }
      ],
      "sampleSolution": {
        "html": "<div style=\"padding:10px;border-left:4px solid #b91c1c;background:#fef2f2\"><strong>Trust Boundary:</strong> Client checks assist UX only; enforce validation & authorization strictly on server/rules.</div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// First Law: Never Trust the Client\n// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define First Law of Web Security, Trust Boundaries & Ethics (Ch 23) and state its primary syntax or role.",
          "modelAnswer": "Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023)."
        },
        {
          "marks": 5,
          "question": "Explain why First Law of Web Security, Trust Boundaries & Ethics (Ch 23) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Every exercise in Track D operates exclusively in isolated synthetic simulations. Example: `// First Law: Never Trust the Client`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is First Law of Web Security, Trust Boundaries & Ethics (Ch 23) in one sentence?",
          "answer": "Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023)."
        },
        {
          "question": "What common bug happens with First Law of Web Security, Trust Boundaries & Ethics (Ch 23) and how do you fix it?",
          "answer": "Unauthorized scanning or testing violates written scope rules and cyber laws."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023).",
        "Why: Every exercise in Track D operates exclusively in isolated synthetic simulations.",
        "Watch out: Unauthorized scanning or testing violates written scope rules and cyber laws."
      ],
      "keySyntax": [
        "// First Law: Never Trust the Client",
        "// Browser (Untrusted) --[Trust Boundary]--> Server Validation + Ownership Rules (Trusted)"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of First Law of Web Security, Trust Boundaries & Ethics (Ch 23).",
          "answer": "Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023)."
        },
        {
          "prompt": "Fix this mistake: `Testing unauthorized external college or commercial websites 'out of curiosity'.`",
          "answer": "Practice strictly on local loopback containers (`127.0.0.1`), OWASP Juice Shop, DVWA, or PortSwigger labs."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `First Law of Web Security, Trust Boundaries & Ethics (Ch 23)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; t",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Trust boundaries separate untrusted client inputs from trusted server validation, authorization, and persistence; testing requires explicit written authorization on owned or local lab targets (India IT Act Sec 43/66 & DPDP Act 2023). (Every exercise in Track D operates exclusively in isolated synthetic simulations.)"
    }
  },
  {
    "id": "m24-l02",
    "moduleId": "m24",
    "order": 2,
    "title": "CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l01"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "cia"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Threat modeling asks four questions early on a whiteboard before writing code: What are we building? What can fail (STRIDE)? How do we mitigate? Did it hold?",
    "definition": "Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling.",
    "whyItExists": "Connecting CVE (specific flaw), CWE (weakness category like CWE-79 XSS), and CVSS (0–10 severity) structures real security triage.",
    "syntax": {
      "code": "// STRIDE Check:\n// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims",
      "language": "javascript",
      "highlights": [
        "CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)"
      ]
    },
    "lineByLine": [
      {
        "line": "// STRIDE Check:",
        "explanation": "Documents `// STRIDE Check:` as part of `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)`."
      },
      {
        "line": "// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims",
        "explanation": "Documents `// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs ` as part of `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)`."
      }
    ],
    "whenAndWhere": [
      "Use CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>OWASP #1 (A01 Broken Access Control): always verify object ownership (`uid == resource.owner`) server-side.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// STRIDE Check:\n// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims",
      "description": "Modify the code tabs to observe how `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)",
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
        "wrongCode": "Hiding an Admin link with CSS `display: none` instead of enforcing claims.",
        "whyItFails": "Broken Access Control (A01) lets any user open `/admin` or forge requests directly.",
        "correctedCode": "Enforce `request.auth.token.admin == true` strictly in Firestore Rules / Backend."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) inside the starter workspace.",
          "hints": [
            "Recall the core role of CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025): Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling.",
            "Check the syntax key tokens: CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025).",
            "Begin with: // STRIDE Check:",
            "Full working snippet:\n// STRIDE Check:\n// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)."
          },
          "solutionSnippet": "// STRIDE Check:\n// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>OWASP #1 (A01 Broken Access Control): always verify object ownership (`uid == resource.owner`) server-side.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)."
          },
          "solutionSnippet": "// STRIDE Check:\n// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)."
        }
      ],
      "sampleSolution": {
        "html": "<p>OWASP #1 (A01 Broken Access Control): always verify object ownership (`uid == resource.owner`) server-side.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// STRIDE Check:\n// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) and state its primary syntax or role.",
          "modelAnswer": "Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling."
        },
        {
          "marks": 5,
          "question": "Explain why CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Connecting CVE (specific flaw), CWE (weakness category like CWE-79 XSS), and CVSS (0–10 severity) structures real security triage. Example: `// STRIDE Check:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) in one sentence?",
          "answer": "Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling."
        },
        {
          "question": "What common bug happens with CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025) and how do you fix it?",
          "answer": "Broken Access Control (A01) lets any user open `/admin` or forge requests directly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling.",
        "Why: Connecting CVE (specific flaw), CWE (weakness category like CWE-79 XSS), and CVSS (0–10 severity) structures real security triage.",
        "Watch out: Broken Access Control (A01) lets any user open `/admin` or forge requests directly."
      ],
      "keySyntax": [
        "// STRIDE Check:",
        "// S: MFA/Sessions | T: Validation/CSRF | R: Audit logs | I: Rules/HTTPS | D: Rate limits | E: Admin claims"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025).",
          "answer": "Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling."
        },
        {
          "prompt": "Fix this mistake: `Hiding an Admin link with CSS `display: none` instead of enforcing claims.`",
          "answer": "Enforce `request.auth.token.admin == true` strictly in Firestore Rules / Backend."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CIA Triad, STRIDE Threat Modeling & OWASP Top 10 (2025)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudi",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Confidentiality, Integrity, Availability guide defensive engineering; STRIDE classifies Spoofing, Tampering, Repudiation, Info Disclosure, DoS, Elevation of Privilege; OWASP Top 10 ranks A01 Broken Access Control through A10 Exception Handling. (Connecting CVE (specific flaw), CWE (weakness category like CWE-79 XSS), and CVSS (0–10 severity) structures real security triage.)"
    }
  },
  {
    "id": "m24-l03",
    "moduleId": "m24",
    "order": 3,
    "title": "Safe Isolated Testing Lab Architecture (Ch 24)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l02"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "safe"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Keep your daily browser, personal accounts, and campus LAN completely separated from intentional lab targets.",
    "definition": "Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently.",
    "whyItExists": "Omitting `127.0.0.1:` publishes deliberately vulnerable practice apps to everyone on Wi-Fi.",
    "syntax": {
      "code": "# Safe loopback Docker Compose binding (Chapter 24.2):\n# ports: [\"127.0.0.1:3000:3000\"]",
      "language": "javascript",
      "highlights": [
        "Safe Isolated Testing Lab Architecture (Ch 24)"
      ]
    },
    "lineByLine": [
      {
        "line": "# Safe loopback Docker Compose binding (Chapter 24.2):",
        "explanation": "Documents `# Safe loopback Docker Compose binding (Chapter 24.2):` as part of `Safe Isolated Testing Lab Architecture (Ch 24)`."
      },
      {
        "line": "# ports: [\"127.0.0.1:3000:3000\"]",
        "explanation": "Documents `# ports: [\"127.0.0.1:3000:3000\"]` as part of `Safe Isolated Testing Lab Architecture (Ch 24)`."
      }
    ],
    "whenAndWhere": [
      "Use Safe Isolated Testing Lab Architecture (Ch 24) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Safe Isolated Testing Lab Architecture (Ch 24) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Safe Isolated Testing Lab Architecture (Ch 24)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Lab safety rule: always bind vulnerable practice images strictly to <code>127.0.0.1</code>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "# Safe loopback Docker Compose binding (Chapter 24.2):\n# ports: [\"127.0.0.1:3000:3000\"]",
      "description": "Modify the code tabs to observe how `Safe Isolated Testing Lab Architecture (Ch 24)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Safe Isolated Testing Lab Architecture (Ch 24)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Safe Isolated Testing Lab Architecture (Ch 24)",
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
        "wrongCode": "docker run -p 3000:3000 bkimminich/juice-shop",
        "whyItFails": "Binds to `0.0.0.0`, exposing vulnerable endpoints onto shared hostel/office networks.",
        "correctedCode": "docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Safe Isolated Testing Lab Architecture (Ch 24) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Safe Isolated Testing Lab Architecture (Ch 24) inside the starter workspace.",
          "hints": [
            "Recall the core role of Safe Isolated Testing Lab Architecture (Ch 24): Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently.",
            "Check the syntax key tokens: Safe Isolated Testing Lab Architecture (Ch 24).",
            "Begin with: # Safe loopback Docker Compose binding (Chapter 24.2):",
            "Full working snippet:\n# Safe loopback Docker Compose binding (Chapter 24.2):\n# ports: [\"127.0.0.1:3000:3000\"]"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Safe Isolated Testing Lab Architecture (Ch 24)."
          },
          "solutionSnippet": "# Safe loopback Docker Compose binding (Chapter 24.2):\n# ports: [\"127.0.0.1:3000:3000\"]"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Safe Isolated Testing Lab Architecture (Ch 24) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Lab safety rule: always bind vulnerable practice images strictly to <code>127.0.0.1</code>.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Safe Isolated Testing Lab Architecture (Ch 24)."
          },
          "solutionSnippet": "# Safe loopback Docker Compose binding (Chapter 24.2):\n# ports: [\"127.0.0.1:3000:3000\"]"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Safe Isolated Testing Lab Architecture (Ch 24)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Safe Isolated Testing Lab Architecture (Ch 24)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Safe Isolated Testing Lab Architecture (Ch 24)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Safe Isolated Testing Lab Architecture (Ch 24)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Lab safety rule: always bind vulnerable practice images strictly to <code>127.0.0.1</code>.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "# Safe loopback Docker Compose binding (Chapter 24.2):\n# ports: [\"127.0.0.1:3000:3000\"]"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Safe Isolated Testing Lab Architecture (Ch 24) and state its primary syntax or role.",
          "modelAnswer": "Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently."
        },
        {
          "marks": 5,
          "question": "Explain why Safe Isolated Testing Lab Architecture (Ch 24) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omitting `127.0.0.1:` publishes deliberately vulnerable practice apps to everyone on Wi-Fi. Example: `# Safe loopback Docker Compose binding (Chapter 24.2):`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Safe Isolated Testing Lab Architecture (Ch 24)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Safe Isolated Testing Lab Architecture (Ch 24) in one sentence?",
          "answer": "Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently."
        },
        {
          "question": "What common bug happens with Safe Isolated Testing Lab Architecture (Ch 24) and how do you fix it?",
          "answer": "Binds to `0.0.0.0`, exposing vulnerable endpoints onto shared hostel/office networks."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently.",
        "Why: Omitting `127.0.0.1:` publishes deliberately vulnerable practice apps to everyone on Wi-Fi.",
        "Watch out: Binds to `0.0.0.0`, exposing vulnerable endpoints onto shared hostel/office networks."
      ],
      "keySyntax": [
        "# Safe loopback Docker Compose binding (Chapter 24.2):",
        "# ports: [\"127.0.0.1:3000:3000\"]"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Safe Isolated Testing Lab Architecture (Ch 24).",
          "answer": "Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently."
        },
        {
          "prompt": "Fix this mistake: `docker run -p 3000:3000 bkimminich/juice-shop`",
          "answer": "docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Safe Isolated Testing Lab Architecture (Ch 24)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Bind lab Docker targets strictly to `127.0.0.1:PORT`, run a dedicated test browser profile without real credentials, and log reproduction notes consistently. (Omitting `127.0.0.1:` publishes deliberately vulnerable practice apps to everyone on Wi-Fi.)"
    }
  },
  {
    "id": "m24-l04",
    "moduleId": "m24",
    "order": 4,
    "title": "Front-End Recon & Defensive Hardening Checklist (Ch 25)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l03"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "front-end"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Every finding testers inspect in View Source, HTML comments, `.js.map` source maps, `robots.txt`, and DevTools Network is also your own launch hardening list!",
    "definition": "Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly.",
    "whyItExists": "Publishing `.js.map` files hands the readable original TypeScript source over to every visitor.",
    "syntax": {
      "code": "// Vite config hardening:\n// build: { sourcemap: false } + inspect dist/ output for sensitive comments",
      "language": "javascript",
      "highlights": [
        "Front-End Recon & Defensive Hardening Checklist (Ch 25)"
      ]
    },
    "lineByLine": [
      {
        "line": "// Vite config hardening:",
        "explanation": "Documents `// Vite config hardening:` as part of `Front-End Recon & Defensive Hardening Checklist (Ch 25)`."
      },
      {
        "line": "// build: { sourcemap: false } + inspect dist/ output for sensitive comments",
        "explanation": "Documents `// build: { sourcemap: false } + inspect dist/ output fo` as part of `Front-End Recon & Defensive Hardening Checklist (Ch 25)`."
      }
    ],
    "whenAndWhere": [
      "Use Front-End Recon & Defensive Hardening Checklist (Ch 25) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Front-End Recon & Defensive Hardening Checklist (Ch 25) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Front-End Recon & Defensive Hardening Checklist (Ch 25)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>WebCraft Academy builds with <code>sourcemap: false</code> cleanly in production!</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Vite config hardening:\n// build: { sourcemap: false } + inspect dist/ output for sensitive comments",
      "description": "Modify the code tabs to observe how `Front-End Recon & Defensive Hardening Checklist (Ch 25)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Front-End Recon & Defensive Hardening Checklist (Ch 25)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Front-End Recon & Defensive Hardening Checklist (Ch 25)",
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
        "wrongCode": "Leaving `<!-- TODO: temp bypass key=dev99 -->` or public `.git/` folder live.",
        "whyItFails": "Trivially exposes secrets and codebase history.",
        "correctedCode": "Configure hosting ignores, strip dev comments, and audit production outputs."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Front-End Recon & Defensive Hardening Checklist (Ch 25) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Front-End Recon & Defensive Hardening Checklist (Ch 25) inside the starter workspace.",
          "hints": [
            "Recall the core role of Front-End Recon & Defensive Hardening Checklist (Ch 25): Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly.",
            "Check the syntax key tokens: Front-End Recon & Defensive Hardening Checklist (Ch 25).",
            "Begin with: // Vite config hardening:",
            "Full working snippet:\n// Vite config hardening:\n// build: { sourcemap: false } + inspect dist/ output for sensitive comments"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Front-End Recon & Defensive Hardening Checklist (Ch 25)."
          },
          "solutionSnippet": "// Vite config hardening:\n// build: { sourcemap: false } + inspect dist/ output for sensitive comments"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Front-End Recon & Defensive Hardening Checklist (Ch 25) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>WebCraft Academy builds with <code>sourcemap: false</code> cleanly in production!</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Front-End Recon & Defensive Hardening Checklist (Ch 25)."
          },
          "solutionSnippet": "// Vite config hardening:\n// build: { sourcemap: false } + inspect dist/ output for sensitive comments"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Front-End Recon & Defensive Hardening Checklist (Ch 25)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Front-End Recon & Defensive Hardening Checklist (Ch 25)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Front-End Recon & Defensive Hardening Checklist (Ch 25)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Front-End Recon & Defensive Hardening Checklist (Ch 25)."
        }
      ],
      "sampleSolution": {
        "html": "<p>WebCraft Academy builds with <code>sourcemap: false</code> cleanly in production!</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Vite config hardening:\n// build: { sourcemap: false } + inspect dist/ output for sensitive comments"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Front-End Recon & Defensive Hardening Checklist (Ch 25) and state its primary syntax or role.",
          "modelAnswer": "Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly."
        },
        {
          "marks": 5,
          "question": "Explain why Front-End Recon & Defensive Hardening Checklist (Ch 25) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Publishing `.js.map` files hands the readable original TypeScript source over to every visitor. Example: `// Vite config hardening:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Front-End Recon & Defensive Hardening Checklist (Ch 25)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Front-End Recon & Defensive Hardening Checklist (Ch 25) in one sentence?",
          "answer": "Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly."
        },
        {
          "question": "What common bug happens with Front-End Recon & Defensive Hardening Checklist (Ch 25) and how do you fix it?",
          "answer": "Trivially exposes secrets and codebase history."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly.",
        "Why: Publishing `.js.map` files hands the readable original TypeScript source over to every visitor.",
        "Watch out: Trivially exposes secrets and codebase history."
      ],
      "keySyntax": [
        "// Vite config hardening:",
        "// build: { sourcemap: false } + inspect dist/ output for sensitive comments"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Front-End Recon & Defensive Hardening Checklist (Ch 25).",
          "answer": "Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly."
        },
        {
          "prompt": "Fix this mistake: `Leaving `<!-- TODO: temp bypass key=dev99 -->` or public `.git/` folder live.`",
          "answer": "Configure hosting ignores, strip dev comments, and audit production outputs."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Front-End Recon & Defensive Hardening Checklist (Ch 25)`?",
      "options": [
        "Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, str",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Passive recon inspects delivered source and certificate logs without probing; before deploying production apps, strip source maps/comments, remove default paths, and guard admin APIs explicitly. (Publishing `.js.map` files hands the readable original TypeScript source over to every visitor.)"
    }
  },
  {
    "id": "m24-l05",
    "moduleId": "m24",
    "order": 5,
    "title": "Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l04"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "same-origin"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Two URLs share an Origin ONLY if `scheme + host + port` all match—SOP stops hostile origins from reading your API responses.",
    "definition": "SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`.",
    "whyItExists": "Remember Base64 is reversible encoding—anyone can decode a JWT payload cleanly unless encrypted.",
    "syntax": {
      "code": "// Origin check comparison:\nconst sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;\nconsole.log(sameOrigin('https://app.edu:443/a', 'https://app.edu/b'));",
      "language": "javascript",
      "highlights": [
        "Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)"
      ]
    },
    "lineByLine": [
      {
        "line": "const sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;",
        "explanation": "Executes or declares `const sameOrigin = (a, b) => new URL(a).origin === n` as part of `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)`."
      },
      {
        "line": "console.log(sameOrigin('https://app.edu:443/a', 'https://app.edu/b'));",
        "explanation": "Executes or declares `console.log(sameOrigin('https://app.edu:443/a', 'htt` as part of `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)`."
      }
    ],
    "whenAndWhere": [
      "Use Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const a = new URL('https://app.edu:443/a').origin, b = new URL('http://app.edu/a').origin; document.getElementById('out').textContent = `${a} !== ${b} (scheme differs)`;",
      "description": "Modify the code tabs to observe how `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)",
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
        "wrongCode": "res.setHeader('Access-Control-Allow-Origin', req.headers.origin); res.setHeader('Access-Control-Allow-Credentials', 'true');",
        "whyItFails": "Allows ANY arbitrary malicious domain on the internet to read authenticated user responses!",
        "correctedCode": "Allow-list strictly trusted exact origins."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) inside the starter workspace.",
          "hints": [
            "Recall the core role of Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26): SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`.",
            "Check the syntax key tokens: Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26).",
            "Begin with: // Origin check comparison:",
            "Full working snippet:\n// Origin check comparison:\nconst sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;\nconsole.log(sameOrigin('https://app.edu:443/a', 'https://app.edu/b'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)."
          },
          "solutionSnippet": "// Origin check comparison:\nconst sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;\nconsole.log(sameOrigin('https://app.edu:443/a', 'https://app.edu/b'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)."
          },
          "solutionSnippet": "const a = new URL('https://app.edu:443/a').origin, b = new URL('http://app.edu/a').origin; document.getElementById('out').textContent = `${a} !== ${b} (scheme differs)`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const a = new URL('https://app.edu:443/a').origin, b = new URL('http://app.edu/a').origin; document.getElementById('out').textContent = `${a} !== ${b} (scheme differs)`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) and state its primary syntax or role.",
          "modelAnswer": "SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`."
        },
        {
          "marks": 5,
          "question": "Explain why Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Remember Base64 is reversible encoding—anyone can decode a JWT payload cleanly unless encrypted. Example: `// Origin check comparison:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) in one sentence?",
          "answer": "SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`."
        },
        {
          "question": "What common bug happens with Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26) and how do you fix it?",
          "answer": "Allows ANY arbitrary malicious domain on the internet to read authenticated user responses!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`.",
        "Why: Remember Base64 is reversible encoding—anyone can decode a JWT payload cleanly unless encrypted.",
        "Watch out: Allows ANY arbitrary malicious domain on the internet to read authenticated user responses!"
      ],
      "keySyntax": [
        "// Origin check comparison:",
        "const sameOrigin = (a, b) => new URL(a).origin === new URL(b).origin;",
        "console.log(sameOrigin('https://app.edu:443/a', 'https://app.edu/b'));"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26).",
          "answer": "SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`."
        },
        {
          "prompt": "Fix this mistake: `res.setHeader('Access-Control-Allow-Origin', req.headers.origin); res.setHeader('Access-Control-Allow-Credentials', 'true');`",
          "answer": "Allow-list strictly trusted exact origins."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Same-Origin Policy (SOP), CORS & Protected Sessions (Ch 26)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: SOP blocks cross-origin response reads by default; CORS headers (`Access-Control-Allow-Origin`) relax it explicitly (NEVER wildcard `*` + credentials or blind `Origin` reflection!); protect cookies with `Secure; HttpOnly; SameSite=Lax` and `__Host-`. (Remember Base64 is reversible encoding—anyone can decode a JWT payload cleanly unless encrypted.)"
    }
  },
  {
    "id": "m24-l06",
    "moduleId": "m24",
    "order": 6,
    "title": "Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l05"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "cross-site"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "XSS occurs whenever untrusted text crosses a context boundary and gets interpreted as active HTML markup or executable JavaScript.",
    "definition": "Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`).",
    "whyItExists": "Blacklisting the word `script` fails completely because browsers run `<img src=x onerror=...>` and `<svg onload=...>`!",
    "syntax": {
      "code": "function escapeHtml(s) {\n  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');\n}\nconsole.log(escapeHtml('<img src=x onerror=alert(1)>'));",
      "language": "javascript",
      "highlights": [
        "Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)"
      ]
    },
    "lineByLine": [
      {
        "line": "function escapeHtml(s) {",
        "explanation": "Executes or declares `function escapeHtml(s) {` as part of `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)`."
      },
      {
        "line": "return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');",
        "explanation": "Executes or declares `return String(s).replace(/&/g,'&amp;').replace(/</g,` as part of `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)`."
      },
      {
        "line": "console.log(escapeHtml('<img src=x onerror=alert(1)>'));",
        "explanation": "Executes or declares `console.log(escapeHtml('<img src=x onerror=alert(1)>` as part of `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)`."
      }
    ],
    "whenAndWhere": [
      "Use Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p id=\"safe-demo\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('safe-demo').textContent = '<script> stays inert plain text via textContent!';",
      "description": "Modify the code tabs to observe how `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)",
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
        "wrongCode": "el.innerHTML = 'Hello ' + new URLSearchParams(location.search).get('name');",
        "whyItFails": "Classic DOM XSS sink executes injected event handler tags.",
        "correctedCode": "el.textContent = 'Hello ' + name;"
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) inside the starter workspace.",
          "hints": [
            "Recall the core role of Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27): Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`).",
            "Check the syntax key tokens: Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27).",
            "Begin with: function escapeHtml(s) {",
            "Full working snippet:\nfunction escapeHtml(s) {\n  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');\n}\nconsole.log(escapeHtml('<img src=x onerror=alert(1)>'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#safe-demo",
            "description": "Rendered output includes a valid target element for Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)."
          },
          "solutionSnippet": "function escapeHtml(s) {\n  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');\n}\nconsole.log(escapeHtml('<img src=x onerror=alert(1)>'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"safe-demo\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#safe-demo",
            "description": "Structure or style constraint verified for Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)."
          },
          "solutionSnippet": "document.getElementById('safe-demo').textContent = '<script> stays inert plain text via textContent!';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#safe-demo",
          "description": "Rendered output includes a valid target element for Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)."
        },
        {
          "kind": "dom-exists",
          "selector": "#safe-demo",
          "description": "Structure or style constraint verified for Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"safe-demo\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('safe-demo').textContent = '<script> stays inert plain text via textContent!';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) and state its primary syntax or role.",
          "modelAnswer": "Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`)."
        },
        {
          "marks": 5,
          "question": "Explain why Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Blacklisting the word `script` fails completely because browsers run `<img src=x onerror=...>` and `<svg onload=...>`! Example: `function escapeHtml(s) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) in one sentence?",
          "answer": "Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`)."
        },
        {
          "question": "What common bug happens with Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27) and how do you fix it?",
          "answer": "Classic DOM XSS sink executes injected event handler tags."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`).",
        "Why: Blacklisting the word `script` fails completely because browsers run `<img src=x onerror=...>` and `<svg onload=...>`!",
        "Watch out: Classic DOM XSS sink executes injected event handler tags."
      ],
      "keySyntax": [
        "function escapeHtml(s) {",
        "return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');",
        "}"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27).",
          "answer": "Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`)."
        },
        {
          "prompt": "Fix this mistake: `el.innerHTML = 'Hello ' + new URLSearchParams(location.search).get('name');`",
          "answer": "el.textContent = 'Hello ' + name;"
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Cross-Site Scripting (XSS): Reflected, Stored & DOM Sinks (Ch 27)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM ",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Reflected XSS echoes request inputs immediately; Stored XSS persists payloads in databases for future viewers; DOM XSS routes client sources (`location.hash`, `postMessage`) directly into dangerous sinks (`innerHTML`, `eval`). (Blacklisting the word `script` fails completely because browsers run `<img src=x onerror=...>` and `<svg onload=...>`!)"
    },
    "labId": "lab-xss-contexts"
  },
  {
    "id": "m24-l07",
    "moduleId": "m24",
    "order": 7,
    "title": "XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l06"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "xss"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Strong frontend engineering stacks multiple independent safeguards so even a slip in one layer doesn't yield script execution.",
    "definition": "Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types.",
    "whyItExists": "Framework escape hatches (`dangerouslySetInnerHTML`, `v-html`, `|safe`) bypass default escaping—audit every occurrence explicitly!",
    "syntax": {
      "code": "function isSafeUrl(raw) {\n  try { const u = new URL(raw, 'https://example.edu'); return u.protocol === 'http:' || u.protocol === 'https:'; }\n  catch { return false; }\n}\nconsole.log(isSafeUrl('javascript:alert(1)'), isSafeUrl('https://sau.int'));",
      "language": "javascript",
      "highlights": [
        "XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)"
      ]
    },
    "lineByLine": [
      {
        "line": "function isSafeUrl(raw) {",
        "explanation": "Executes or declares `function isSafeUrl(raw) {` as part of `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)`."
      },
      {
        "line": "try { const u = new URL(raw, 'https://example.edu'); return u.protocol === 'http:' || u.protocol === 'https:'; }",
        "explanation": "Executes or declares `try { const u = new URL(raw, 'https://example.edu');` as part of `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)`."
      },
      {
        "line": "catch { return false; }",
        "explanation": "Executes or declares `catch { return false; }` as part of `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)`."
      },
      {
        "line": "console.log(isSafeUrl('javascript:alert(1)'), isSafeUrl('https://sau.int'));",
        "explanation": "Executes or declares `console.log(isSafeUrl('javascript:alert(1)'), isSafe` as part of `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)`."
      }
    ],
    "whenAndWhere": [
      "Use XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const ok = u => { try { return ['http:','https:'].includes(new URL(u).protocol); } catch { return false; } }; document.getElementById('out').textContent = `javascript: -> ${ok('javascript:alert(1)')}, https: -> ${ok('https://example.edu')}`;",
      "description": "Modify the code tabs to observe how `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)",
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
        "wrongCode": "const clean = input.replace(/<script>/gi, '');",
        "whyItFails": "Bypassed trivially via `<img src=x onerror=alert(1)>` or `<scr<script>ipt>`.",
        "correctedCode": "Encode contextually via `textContent` / template auto-escaping + DOMPurify allowlists."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) inside the starter workspace.",
          "hints": [
            "Recall the core role of XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types): Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types.",
            "Check the syntax key tokens: XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types).",
            "Begin with: function isSafeUrl(raw) {",
            "Full working snippet:\nfunction isSafeUrl(raw) {\n  try { const u = new URL(raw, 'https://example.edu'); return u.protocol === 'http:' || u.protocol === 'https:'; }\n  catch { return false; }\n}\nconsole.log(isSafeUrl('javascript:alert(1)'), isSafeUrl('https://sau.int'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)."
          },
          "solutionSnippet": "function isSafeUrl(raw) {\n  try { const u = new URL(raw, 'https://example.edu'); return u.protocol === 'http:' || u.protocol === 'https:'; }\n  catch { return false; }\n}\nconsole.log(isSafeUrl('javascript:alert(1)'), isSafeUrl('https://sau.int'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)."
          },
          "solutionSnippet": "const ok = u => { try { return ['http:','https:'].includes(new URL(u).protocol); } catch { return false; } }; document.getElementById('out').textContent = `javascript: -> ${ok('javascript:alert(1)')}, https: -> ${ok('https://example.edu')}`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const ok = u => { try { return ['http:','https:'].includes(new URL(u).protocol); } catch { return false; } }; document.getElementById('out').textContent = `javascript: -> ${ok('javascript:alert(1)')}, https: -> ${ok('https://example.edu')}`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) and state its primary syntax or role.",
          "modelAnswer": "Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types."
        },
        {
          "marks": 5,
          "question": "Explain why XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Framework escape hatches (`dangerouslySetInnerHTML`, `v-html`, `|safe`) bypass default escaping—audit every occurrence explicitly! Example: `function isSafeUrl(raw) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) in one sentence?",
          "answer": "Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types."
        },
        {
          "question": "What common bug happens with XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types) and how do you fix it?",
          "answer": "Bypassed trivially via `<img src=x onerror=alert(1)>` or `<scr<script>ipt>`."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types.",
        "Why: Framework escape hatches (`dangerouslySetInnerHTML`, `v-html`, `|safe`) bypass default escaping—audit every occurrence explicitly!",
        "Watch out: Bypassed trivially via `<img src=x onerror=alert(1)>` or `<scr<script>ipt>`."
      ],
      "keySyntax": [
        "function isSafeUrl(raw) {",
        "try { const u = new URL(raw, 'https://example.edu'); return u.protocol === 'http:' || u.protocol === 'https:'; }",
        "catch { return false; }"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types).",
          "answer": "Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types."
        },
        {
          "prompt": "Fix this mistake: `const clean = input.replace(/<script>/gi, '');`",
          "answer": "Encode contextually via `textContent` / template auto-escaping + DOMPurify allowlists."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `XSS Defense in Depth (Encoding, DOMPurify, CSP, Trusted Types)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist San"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Layer 1 Context Encoding; Layer 2 Safe DOM APIs (`textContent`, URL scheme allowlist); Layer 3 Strict Allowlist Sanitization (`DOMPurify`) when rich HTML is mandatory; Layer 4 Nonce CSP; Layer 5 `HttpOnly` cookies; Layer 6 Input Allowlist; Layer 7 Trusted Types. (Framework escape hatches (`dangerouslySetInnerHTML`, `v-html`, `|safe`) bypass default escaping—audit every occurrence explicitly!)"
    }
  },
  {
    "id": "m24-l08",
    "moduleId": "m24",
    "order": 8,
    "title": "CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l07"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "csrf"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Because browsers attach cookies automatically to matching cross-site form requests, an unguarded state-changing endpoint lets another site trigger actions as you!",
    "definition": "CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers.",
    "whyItExists": "Notice XSS defeats CSRF tokens (scripts on the origin can read the token), making XSS prevention priority #1.",
    "syntax": {
      "code": "// Anti-CSRF Checklist:\n// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header",
      "language": "javascript",
      "highlights": [
        "CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)"
      ]
    },
    "lineByLine": [
      {
        "line": "// Anti-CSRF Checklist:",
        "explanation": "Documents `// Anti-CSRF Checklist:` as part of `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)`."
      },
      {
        "line": "// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header",
        "explanation": "Documents `// 1. State changes NEVER on GET | 2. SameSite=Lax/Stric` as part of `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)`."
      }
    ],
    "whenAndWhere": [
      "Use CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Bearer Firebase ID tokens in Authorization headers avoid ambient CSRF cookie attachment cleanly.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Anti-CSRF Checklist:\n// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header",
      "description": "Modify the code tabs to observe how `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)",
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
        "wrongCode": "GET /api/change-email?new=attacker@evil.example",
        "whyItFails": "Any `<img src=\"https://bank.example/change-email?...\">` fires state mutation!",
        "correctedCode": "Enforce authenticated POST/PATCH + CSRF / Bearer token verification + `SameSite`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) inside the starter workspace.",
          "hints": [
            "Recall the core role of CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4): CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers.",
            "Check the syntax key tokens: CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4).",
            "Begin with: // Anti-CSRF Checklist:",
            "Full working snippet:\n// Anti-CSRF Checklist:\n// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)."
          },
          "solutionSnippet": "// Anti-CSRF Checklist:\n// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Bearer Firebase ID tokens in Authorization headers avoid ambient CSRF cookie attachment cleanly.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)."
          },
          "solutionSnippet": "// Anti-CSRF Checklist:\n// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Bearer Firebase ID tokens in Authorization headers avoid ambient CSRF cookie attachment cleanly.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Anti-CSRF Checklist:\n// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) and state its primary syntax or role.",
          "modelAnswer": "CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers."
        },
        {
          "marks": 5,
          "question": "Explain why CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Notice XSS defeats CSRF tokens (scripts on the origin can read the token), making XSS prevention priority #1. Example: `// Anti-CSRF Checklist:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) in one sentence?",
          "answer": "CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers."
        },
        {
          "question": "What common bug happens with CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4) and how do you fix it?",
          "answer": "Any `<img src=\"https://bank.example/change-email?...\">` fires state mutation!"
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers.",
        "Why: Notice XSS defeats CSRF tokens (scripts on the origin can read the token), making XSS prevention priority #1.",
        "Watch out: Any `<img src=\"https://bank.example/change-email?...\">` fires state mutation!"
      ],
      "keySyntax": [
        "// Anti-CSRF Checklist:",
        "// 1. State changes NEVER on GET | 2. SameSite=Lax/Strict cookies | 3. Verifiable CSRF token / Bearer header"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4).",
          "answer": "CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers."
        },
        {
          "prompt": "Fix this mistake: `GET /api/change-email?new=attacker@evil.example`",
          "answer": "Enforce authenticated POST/PATCH + CSRF / Bearer token verification + `SameSite`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `CSRF (Cross-Site Request Forgery) & Defenses (Ch 28.4)`?",
      "options": [
        "CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=L",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: CSRF exploits automatic credential attachment; defend using unpredictable per-session Anti-CSRF tokens, `SameSite=Lax|Strict` cookies, `Origin` / `Sec-Fetch-Site` verification, and requiring `POST`+JSON with custom headers. (Notice XSS defeats CSRF tokens (scripts on the origin can read the token), making XSS prevention priority #1.)"
    }
  },
  {
    "id": "m24-l09",
    "moduleId": "m24",
    "order": 9,
    "title": "Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l08"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "clickjacking,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Attackers misuse invisible iframes (`opacity: 0`), unvalidated `?next=` redirects, and `window.opener` references to hijack user trust.",
    "definition": "Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`.",
    "whyItExists": "Allowing `?next=//attacker.example` tricks browsers cleanly because protocol-relative `//host` navigates off-origin!",
    "syntax": {
      "code": "function safeNext(next) {\n  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\\\') ? next : '/';\n}\nconsole.log(safeNext('/dashboard'), safeNext('//evil.example'));",
      "language": "javascript",
      "highlights": [
        "Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)"
      ]
    },
    "lineByLine": [
      {
        "line": "function safeNext(next) {",
        "explanation": "Executes or declares `function safeNext(next) {` as part of `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)`."
      },
      {
        "line": "return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\\\') ? next : '/';",
        "explanation": "Executes or declares `return typeof next === 'string' && next.startsWith('` as part of `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)`."
      },
      {
        "line": "console.log(safeNext('/dashboard'), safeNext('//evil.example'));",
        "explanation": "Executes or declares `console.log(safeNext('/dashboard'), safeNext('//evil` as part of `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)`."
      }
    ],
    "whenAndWhere": [
      "Use Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const sn = n => (typeof n==='string'&&n.startsWith('/')&&!n.startsWith('//')) ? n : '/'; document.getElementById('out').textContent = `safeNext('//evil') = '${sn('//evil')}'`;",
      "description": "Modify the code tabs to observe how `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)",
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
        "wrongCode": "if (next.startsWith('/')) redirect(next); // bypasses with '//evil.example'!",
        "whyItFails": "Browsers treat `//evil.example` as an external scheme-relative domain redirect.",
        "correctedCode": "Reject `//` and `/\\` or enforce an explicit origin allowlist."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) inside the starter workspace.",
          "hints": [
            "Recall the core role of Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6): Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`.",
            "Check the syntax key tokens: Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6).",
            "Begin with: function safeNext(next) {",
            "Full working snippet:\nfunction safeNext(next) {\n  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\\\') ? next : '/';\n}\nconsole.log(safeNext('/dashboard'), safeNext('//evil.example'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)."
          },
          "solutionSnippet": "function safeNext(next) {\n  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\\\') ? next : '/';\n}\nconsole.log(safeNext('/dashboard'), safeNext('//evil.example'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)."
          },
          "solutionSnippet": "const sn = n => (typeof n==='string'&&n.startsWith('/')&&!n.startsWith('//')) ? n : '/'; document.getElementById('out').textContent = `safeNext('//evil') = '${sn('//evil')}'`;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const sn = n => (typeof n==='string'&&n.startsWith('/')&&!n.startsWith('//')) ? n : '/'; document.getElementById('out').textContent = `safeNext('//evil') = '${sn('//evil')}'`;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) and state its primary syntax or role.",
          "modelAnswer": "Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`."
        },
        {
          "marks": 5,
          "question": "Explain why Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Allowing `?next=//attacker.example` tricks browsers cleanly because protocol-relative `//host` navigates off-origin! Example: `function safeNext(next) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) in one sentence?",
          "answer": "Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`."
        },
        {
          "question": "What common bug happens with Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6) and how do you fix it?",
          "answer": "Browsers treat `//evil.example` as an external scheme-relative domain redirect."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`.",
        "Why: Allowing `?next=//attacker.example` tricks browsers cleanly because protocol-relative `//host` navigates off-origin!",
        "Watch out: Browsers treat `//evil.example` as an external scheme-relative domain redirect."
      ],
      "keySyntax": [
        "function safeNext(next) {",
        "return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\\\') ? next : '/';",
        "}"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6).",
          "answer": "Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`."
        },
        {
          "prompt": "Fix this mistake: `if (next.startsWith('/')) redirect(next); // bypasses with '//evil.example'!`",
          "answer": "Reject `//` and `/\\` or enforce an explicit origin allowlist."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Clickjacking, Open Redirects & Tabnabbing (Ch 28.1–28.6)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Red",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Stop Clickjacking with `Content-Security-Policy: frame-ancestors 'none'` (+ `X-Frame-Options: DENY`); stop Open Redirects by requiring relative `/` paths (not `//evil`); stop Reverse Tabnabbing with `rel=\"noopener noreferrer\"`. (Allowing `?next=//attacker.example` tricks browsers cleanly because protocol-relative `//host` navigates off-origin!)"
    }
  },
  {
    "id": "m24-l10",
    "moduleId": "m24",
    "order": 10,
    "title": "IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l09"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "idor,"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Broken Access Control (IDOR), hidden fields, insecure uploads, `postMessage`, and `__proto__` recursive merges share one flaw: trusting client inputs without strict verification.",
    "definition": "Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames.",
    "whyItExists": "Firebase Security Rules in WebCraft Academy apply these exact ownership checks on every `/users/{uid}` read and write!",
    "syntax": {
      "code": "window.addEventListener('message', (event) => {\n  if (event.origin !== 'https://trusted.example') return;\n  if (typeof event.data?.text !== 'string') return;\n  // render via textContent only\n});",
      "language": "javascript",
      "highlights": [
        "IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution"
      ]
    },
    "lineByLine": [
      {
        "line": "window.addEventListener('message', (event) => {",
        "explanation": "Executes or declares `window.addEventListener('message', (event) => {` as part of `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution`."
      },
      {
        "line": "if (event.origin !== 'https://trusted.example') return;",
        "explanation": "Executes or declares `if (event.origin !== 'https://trusted.example') retu` as part of `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution`."
      },
      {
        "line": "if (typeof event.data?.text !== 'string') return;",
        "explanation": "Executes or declares `if (typeof event.data?.text !== 'string') return;` as part of `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution`."
      },
      {
        "line": "});",
        "explanation": "Executes or declares `});` as part of `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution`."
      }
    ],
    "whenAndWhere": [
      "Use IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Every <code>postMessage</code> handler checks <code>event.origin</code> (or <code>event.source</code> for opaque sandboxed iframes) AND validates payload shape.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "window.addEventListener('message', (event) => {\n  if (event.origin !== 'https://trusted.example') return;\n  if (typeof event.data?.text !== 'string') return;\n  // render via textContent only\n});",
      "description": "Modify the code tabs to observe how `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution",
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
        "wrongCode": "function merge(a, b) { for (const k in b) a[k] = b[k]; } // lets b.__proto__ pollute Object.prototype!",
        "whyItFails": "Mutates `Object.prototype` across the entire JavaScript runtime.",
        "correctedCode": "Reject `__proto__`, `constructor`, `prototype`, use `Map`, or schema-pick explicit keys (`Object.hasOwn`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution inside the starter workspace.",
          "hints": [
            "Recall the core role of IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution: Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames.",
            "Check the syntax key tokens: IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution.",
            "Begin with: window.addEventListener('message', (event) => {",
            "Full working snippet:\nwindow.addEventListener('message', (event) => {\n  if (event.origin !== 'https://trusted.example') return;\n  if (typeof event.data?.text !== 'string') return;\n  // render via textContent only\n});"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution."
          },
          "solutionSnippet": "window.addEventListener('message', (event) => {\n  if (event.origin !== 'https://trusted.example') return;\n  if (typeof event.data?.text !== 'string') return;\n  // render via textContent only\n});"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Every <code>postMessage</code> handler checks <code>event.origin</code> (or <code>event.source</code> for opaque sandboxed iframes) AND validates payload shape.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution."
          },
          "solutionSnippet": "window.addEventListener('message', (event) => {\n  if (event.origin !== 'https://trusted.example') return;\n  if (typeof event.data?.text !== 'string') return;\n  // render via textContent only\n});"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution."
        }
      ],
      "sampleSolution": {
        "html": "<p>Every <code>postMessage</code> handler checks <code>event.origin</code> (or <code>event.source</code> for opaque sandboxed iframes) AND validates payload shape.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "window.addEventListener('message', (event) => {\n  if (event.origin !== 'https://trusted.example') return;\n  if (typeof event.data?.text !== 'string') return;\n  // render via textContent only\n});"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution and state its primary syntax or role.",
          "modelAnswer": "Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames."
        },
        {
          "marks": 5,
          "question": "Explain why IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Firebase Security Rules in WebCraft Academy apply these exact ownership checks on every `/users/{uid}` read and write! Example: `window.addEventListener('message', (event) => {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution in one sentence?",
          "answer": "Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames."
        },
        {
          "question": "What common bug happens with IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution and how do you fix it?",
          "answer": "Mutates `Object.prototype` across the entire JavaScript runtime."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames.",
        "Why: Firebase Security Rules in WebCraft Academy apply these exact ownership checks on every `/users/{uid}` read and write!",
        "Watch out: Mutates `Object.prototype` across the entire JavaScript runtime."
      ],
      "keySyntax": [
        "window.addEventListener('message', (event) => {",
        "if (event.origin !== 'https://trusted.example') return;",
        "if (typeof event.data?.text !== 'string') return;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution.",
          "answer": "Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames."
        },
        {
          "prompt": "Fix this mistake: `function merge(a, b) { for (const k in b) a[k] = b[k]; } // lets b.__proto__ pollute Object.prototype!`",
          "answer": "Reject `__proto__`, `constructor`, `prototype`, use `Map`, or schema-pick explicit keys (`Object.hasOwn`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `IDOR, Client-Side Trust Failures, Uploads & Prototype Pollution`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMess",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Enforce object ownership (`doc.owner === auth.uid`) on every read/write; verify `event.origin` exactly on `postMessage` handlers; block `__proto__`/`constructor`/`prototype` keys on merges; sandbox uploads off-origin with randomized filenames. (Firebase Security Rules in WebCraft Academy apply these exact ownership checks on every `/users/{uid}` read and write!)"
    }
  },
  {
    "id": "m24-l11",
    "moduleId": "m24",
    "order": 11,
    "title": "Security Headers, CSP Nonces & SRI (Ch 29)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l10"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "security"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "HTTP security response headers instruct the browser's engine to lock down scripts, framing, TLS upgrades, MIME sniffing, and referrer leaks.",
    "definition": "Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`.",
    "whyItExists": "Omit obsolete `X-XSS-Protection`; generate fresh cryptographically random 128-bit CSP nonces per non-cached response, or use safe static policies + SRI.",
    "syntax": {
      "code": "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin",
      "language": "javascript",
      "highlights": [
        "Security Headers, CSP Nonces & SRI (Ch 29)"
      ]
    },
    "lineByLine": [
      {
        "line": "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
        "explanation": "Executes or declares `Content-Security-Policy: default-src 'self'; object-` as part of `Security Headers, CSP Nonces & SRI (Ch 29)`."
      },
      {
        "line": "X-Content-Type-Options: nosniff",
        "explanation": "Executes or declares `X-Content-Type-Options: nosniff` as part of `Security Headers, CSP Nonces & SRI (Ch 29)`."
      },
      {
        "line": "Referrer-Policy: strict-origin-when-cross-origin",
        "explanation": "Executes or declares `Referrer-Policy: strict-origin-when-cross-origin` as part of `Security Headers, CSP Nonces & SRI (Ch 29)`."
      }
    ],
    "whenAndWhere": [
      "Use Security Headers, CSP Nonces & SRI (Ch 29) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Security Headers, CSP Nonces & SRI (Ch 29) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Security Headers, CSP Nonces & SRI (Ch 29)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Configured live inside <code>firebase.json</code> Hosting headers on WebCraft Academy!</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin",
      "description": "Modify the code tabs to observe how `Security Headers, CSP Nonces & SRI (Ch 29)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Security Headers, CSP Nonces & SRI (Ch 29)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Security Headers, CSP Nonces & SRI (Ch 29)",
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
        "wrongCode": "Content-Security-Policy: default-src * 'unsafe-inline' 'unsafe-eval';",
        "whyItFails": "Negates CSP protection against inline script injection completely.",
        "correctedCode": "Start with `Content-Security-Policy-Report-Only`, strip inline handlers, then enforce strict CSP."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Security Headers, CSP Nonces & SRI (Ch 29) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Security Headers, CSP Nonces & SRI (Ch 29) inside the starter workspace.",
          "hints": [
            "Recall the core role of Security Headers, CSP Nonces & SRI (Ch 29): Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`.",
            "Check the syntax key tokens: Security Headers, CSP Nonces & SRI (Ch 29).",
            "Begin with: Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
            "Full working snippet:\nContent-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Security Headers, CSP Nonces & SRI (Ch 29)."
          },
          "solutionSnippet": "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Security Headers, CSP Nonces & SRI (Ch 29) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Configured live inside <code>firebase.json</code> Hosting headers on WebCraft Academy!</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Security Headers, CSP Nonces & SRI (Ch 29)."
          },
          "solutionSnippet": "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Security Headers, CSP Nonces & SRI (Ch 29)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Security Headers, CSP Nonces & SRI (Ch 29)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Security Headers, CSP Nonces & SRI (Ch 29)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Security Headers, CSP Nonces & SRI (Ch 29)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Configured live inside <code>firebase.json</code> Hosting headers on WebCraft Academy!</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Security Headers, CSP Nonces & SRI (Ch 29) and state its primary syntax or role.",
          "modelAnswer": "Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`."
        },
        {
          "marks": 5,
          "question": "Explain why Security Headers, CSP Nonces & SRI (Ch 29) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Omit obsolete `X-XSS-Protection`; generate fresh cryptographically random 128-bit CSP nonces per non-cached response, or use safe static policies + SRI. Example: `Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Security Headers, CSP Nonces & SRI (Ch 29)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Security Headers, CSP Nonces & SRI (Ch 29) in one sentence?",
          "answer": "Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`."
        },
        {
          "question": "What common bug happens with Security Headers, CSP Nonces & SRI (Ch 29) and how do you fix it?",
          "answer": "Negates CSP protection against inline script injection completely."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`.",
        "Why: Omit obsolete `X-XSS-Protection`; generate fresh cryptographically random 128-bit CSP nonces per non-cached response, or use safe static policies + SRI.",
        "Watch out: Negates CSP protection against inline script injection completely."
      ],
      "keySyntax": [
        "Content-Security-Policy: default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
        "X-Content-Type-Options: nosniff",
        "Referrer-Policy: strict-origin-when-cross-origin"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Security Headers, CSP Nonces & SRI (Ch 29).",
          "answer": "Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`."
        },
        {
          "prompt": "Fix this mistake: `Content-Security-Policy: default-src * 'unsafe-inline' 'unsafe-eval';`",
          "answer": "Start with `Content-Security-Policy-Report-Only`, strip inline handlers, then enforce strict CSP."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Security Headers, CSP Nonces & SRI (Ch 29)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-d"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Essential headers include `Strict-Transport-Security`, `Content-Security-Policy` (`script-src 'nonce-...' 'strict-dynamic'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `COOP`, and `Permissions-Policy`. (Omit obsolete `X-XSS-Protection`; generate fresh cryptographically random 128-bit CSP nonces per non-cached response, or use safe static policies + SRI.)"
    },
    "labId": "lab-csp-headers",
    "standardClarification": "Chapter 29.1 clarification: `X-XSS-Protection` is deprecated/removed in modern browsers; rely on CSP + context encoding."
  },
  {
    "id": "m24-l12",
    "moduleId": "m24",
    "order": 12,
    "title": "Analysing Suspicious & Phishing Pages Safely (Ch 30)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l11"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "analysing"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Phishing kits use ordinary HTML forms and CSS—analysts examine them offline inside isolated VMs using defensive string extraction without clicking links.",
    "definition": "Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports.",
    "whyItExists": "Never open unknown suspicious links in your daily logged-in browser!",
    "syntax": {
      "code": "function defangUrl(url) {\n  return url.replace(/^http/i, 'hxxp').replace(/\\./g, '[.]');\n}\nconsole.log(defangUrl('https://phish-lab.example/login'));",
      "language": "javascript",
      "highlights": [
        "Analysing Suspicious & Phishing Pages Safely (Ch 30)"
      ]
    },
    "lineByLine": [
      {
        "line": "function defangUrl(url) {",
        "explanation": "Executes or declares `function defangUrl(url) {` as part of `Analysing Suspicious & Phishing Pages Safely (Ch 30)`."
      },
      {
        "line": "return url.replace(/^http/i, 'hxxp').replace(/\\./g, '[.]');",
        "explanation": "Executes or declares `return url.replace(/^http/i, 'hxxp').replace(/\\./g, ` as part of `Analysing Suspicious & Phishing Pages Safely (Ch 30)`."
      },
      {
        "line": "}",
        "explanation": "Executes or declares `}` as part of `Analysing Suspicious & Phishing Pages Safely (Ch 30)`."
      },
      {
        "line": "console.log(defangUrl('https://phish-lab.example/login'));",
        "explanation": "Executes or declares `console.log(defangUrl('https://phish-lab.example/log` as part of `Analysing Suspicious & Phishing Pages Safely (Ch 30)`."
      }
    ],
    "whenAndWhere": [
      "Use Analysing Suspicious & Phishing Pages Safely (Ch 30) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Analysing Suspicious & Phishing Pages Safely (Ch 30) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Analysing Suspicious & Phishing Pages Safely (Ch 30)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "const d = u => u.replace(/^http/i,'hxxp').replace(/\\./g,'[.]'); document.getElementById('out').textContent = 'Defanged: ' + d('https://phish-lab.example/login');",
      "description": "Modify the code tabs to observe how `Analysing Suspicious & Phishing Pages Safely (Ch 30)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Analysing Suspicious & Phishing Pages Safely (Ch 30)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Analysing Suspicious & Phishing Pages Safely (Ch 30)",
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
        "wrongCode": "Clicking shortened links blindly or pasting clickable `https://` malware URLs into group chats.",
        "whyItFails": "Auto-previewers and accidental clicks hit live attacker URLs.",
        "correctedCode": "Defang indicators (`hxxps://...[.]...`) cleanly in all notes and takedown reports."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Analysing Suspicious & Phishing Pages Safely (Ch 30) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Analysing Suspicious & Phishing Pages Safely (Ch 30) inside the starter workspace.",
          "hints": [
            "Recall the core role of Analysing Suspicious & Phishing Pages Safely (Ch 30): Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports.",
            "Check the syntax key tokens: Analysing Suspicious & Phishing Pages Safely (Ch 30).",
            "Begin with: function defangUrl(url) {",
            "Full working snippet:\nfunction defangUrl(url) {\n  return url.replace(/^http/i, 'hxxp').replace(/\\./g, '[.]');\n}\nconsole.log(defangUrl('https://phish-lab.example/login'));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Analysing Suspicious & Phishing Pages Safely (Ch 30)."
          },
          "solutionSnippet": "function defangUrl(url) {\n  return url.replace(/^http/i, 'hxxp').replace(/\\./g, '[.]');\n}\nconsole.log(defangUrl('https://phish-lab.example/login'));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Analysing Suspicious & Phishing Pages Safely (Ch 30) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Analysing Suspicious & Phishing Pages Safely (Ch 30)."
          },
          "solutionSnippet": "const d = u => u.replace(/^http/i,'hxxp').replace(/\\./g,'[.]'); document.getElementById('out').textContent = 'Defanged: ' + d('https://phish-lab.example/login');"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Analysing Suspicious & Phishing Pages Safely (Ch 30)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Analysing Suspicious & Phishing Pages Safely (Ch 30)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Analysing Suspicious & Phishing Pages Safely (Ch 30)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Analysing Suspicious & Phishing Pages Safely (Ch 30)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "const d = u => u.replace(/^http/i,'hxxp').replace(/\\./g,'[.]'); document.getElementById('out').textContent = 'Defanged: ' + d('https://phish-lab.example/login');"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Analysing Suspicious & Phishing Pages Safely (Ch 30) and state its primary syntax or role.",
          "modelAnswer": "Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports."
        },
        {
          "marks": 5,
          "question": "Explain why Analysing Suspicious & Phishing Pages Safely (Ch 30) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Never open unknown suspicious links in your daily logged-in browser! Example: `function defangUrl(url) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Analysing Suspicious & Phishing Pages Safely (Ch 30)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Analysing Suspicious & Phishing Pages Safely (Ch 30) in one sentence?",
          "answer": "Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports."
        },
        {
          "question": "What common bug happens with Analysing Suspicious & Phishing Pages Safely (Ch 30) and how do you fix it?",
          "answer": "Auto-previewers and accidental clicks hit live attacker URLs."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports.",
        "Why: Never open unknown suspicious links in your daily logged-in browser!",
        "Watch out: Auto-previewers and accidental clicks hit live attacker URLs."
      ],
      "keySyntax": [
        "function defangUrl(url) {",
        "return url.replace(/^http/i, 'hxxp').replace(/\\./g, '[.]');",
        "}"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Analysing Suspicious & Phishing Pages Safely (Ch 30).",
          "answer": "Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports."
        },
        {
          "prompt": "Fix this mistake: `Clicking shortened links blindly or pasting clickable `https://` malware URLs into group chats.`",
          "answer": "Defang indicators (`hxxps://...[.]...`) cleanly in all notes and takedown reports."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Analysing Suspicious & Phishing Pages Safely (Ch 30)`?",
      "options": [
        "Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registere",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Safe incident analysis dissects hostnames right-to-left (checking Punycode `xn--`, `@` credentials, newly registered domains), fetches as raw text in an isolated VM, hashes evidence (`SHA-256`), checks SPF/DKIM/DMARC headers, and **defangs** URLs (`hxxps://evil[.]example`) in reports. (Never open unknown suspicious links in your daily logged-in browser!)"
    }
  },
  {
    "id": "m24-l13",
    "moduleId": "m24",
    "order": 13,
    "title": "Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l12"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "secure"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Combine secure defaults (`noreferrer`, `nosniff`, `autocomplete`, rate limiting) with automated static/read-only verification scripts (`page_auditor_v2.py`).",
    "definition": "Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks.",
    "whyItExists": "Automating baseline checks keeps teams from shipping regressions accidentally.",
    "syntax": {
      "code": "// Key Checks from Chapter 33 Auditor:\n// 1. Missing CSP/HSTS/nosniff/frame-ancestors\n// 2. Cookies lacking Secure/HttpOnly/SameSite\n// 3. Password forms over GET or missing CSRF / SRI",
      "language": "javascript",
      "highlights": [
        "Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)"
      ]
    },
    "lineByLine": [
      {
        "line": "// Key Checks from Chapter 33 Auditor:",
        "explanation": "Documents `// Key Checks from Chapter 33 Auditor:` as part of `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)`."
      },
      {
        "line": "// 1. Missing CSP/HSTS/nosniff/frame-ancestors",
        "explanation": "Documents `// 1. Missing CSP/HSTS/nosniff/frame-ancestors` as part of `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)`."
      },
      {
        "line": "// 2. Cookies lacking Secure/HttpOnly/SameSite",
        "explanation": "Documents `// 2. Cookies lacking Secure/HttpOnly/SameSite` as part of `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)`."
      },
      {
        "line": "// 3. Password forms over GET or missing CSRF / SRI",
        "explanation": "Documents `// 3. Password forms over GET or missing CSRF / SRI` as part of `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)`."
      }
    ],
    "whenAndWhere": [
      "Use Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Security starts with hardened boilerplate templates + automated CI verification.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Key Checks from Chapter 33 Auditor:\n// 1. Missing CSP/HSTS/nosniff/frame-ancestors\n// 2. Cookies lacking Secure/HttpOnly/SameSite\n// 3. Password forms over GET or missing CSRF / SRI",
      "description": "Modify the code tabs to observe how `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)",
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
        "wrongCode": "Running aggressive high-rate scanners against unowned external servers.",
        "whyItFails": "Unethical, illegal, and triggers availability disruption.",
        "correctedCode": "Audit only localhost/owned targets with polite delays and read-only checks."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) inside the starter workspace.",
          "hints": [
            "Recall the core role of Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33): Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks.",
            "Check the syntax key tokens: Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33).",
            "Begin with: // Key Checks from Chapter 33 Auditor:",
            "Full working snippet:\n// Key Checks from Chapter 33 Auditor:\n// 1. Missing CSP/HSTS/nosniff/frame-ancestors\n// 2. Cookies lacking Secure/HttpOnly/SameSite\n// 3. Password forms over GET or missing CSRF / SRI"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)."
          },
          "solutionSnippet": "// Key Checks from Chapter 33 Auditor:\n// 1. Missing CSP/HSTS/nosniff/frame-ancestors\n// 2. Cookies lacking Secure/HttpOnly/SameSite\n// 3. Password forms over GET or missing CSRF / SRI"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Security starts with hardened boilerplate templates + automated CI verification.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)."
          },
          "solutionSnippet": "// Key Checks from Chapter 33 Auditor:\n// 1. Missing CSP/HSTS/nosniff/frame-ancestors\n// 2. Cookies lacking Secure/HttpOnly/SameSite\n// 3. Password forms over GET or missing CSRF / SRI"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)."
        }
      ],
      "sampleSolution": {
        "html": "<p>Security starts with hardened boilerplate templates + automated CI verification.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Key Checks from Chapter 33 Auditor:\n// 1. Missing CSP/HSTS/nosniff/frame-ancestors\n// 2. Cookies lacking Secure/HttpOnly/SameSite\n// 3. Password forms over GET or missing CSRF / SRI"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) and state its primary syntax or role.",
          "modelAnswer": "Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks."
        },
        {
          "marks": 5,
          "question": "Explain why Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Automating baseline checks keeps teams from shipping regressions accidentally. Example: `// Key Checks from Chapter 33 Auditor:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) in one sentence?",
          "answer": "Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks."
        },
        {
          "question": "What common bug happens with Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33) and how do you fix it?",
          "answer": "Unethical, illegal, and triggers availability disruption."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks.",
        "Why: Automating baseline checks keeps teams from shipping regressions accidentally.",
        "Watch out: Unethical, illegal, and triggers availability disruption."
      ],
      "keySyntax": [
        "// Key Checks from Chapter 33 Auditor:",
        "// 1. Missing CSP/HSTS/nosniff/frame-ancestors",
        "// 2. Cookies lacking Secure/HttpOnly/SameSite"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33).",
          "answer": "Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks."
        },
        {
          "prompt": "Fix this mistake: `Running aggressive high-rate scanners against unowned external servers.`",
          "answer": "Audit only localhost/owned targets with polite delays and read-only checks."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Secure Boilerplates & Automated Python Front-End Auditing (Ch 31 & 33)`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeou",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Read-only defensive auditing parses target HTML/headers cleanly (enforcing explicit permission confirmation, timeouts, crawl depth/page caps, and severity scoring) to spot missing CSP/HSTS/cookie flags and dangerous sinks. (Automating baseline checks keeps teams from shipping regressions accidentally.)"
    }
  },
  {
    "id": "m24-l14",
    "moduleId": "m24",
    "order": 14,
    "title": "Authorization Boundaries & Negative Regression Tests (Ch 60–61)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l13"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "authorization"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Write automated unit tests proving that Student B CANNOT update or delete Student A's records or bypass allowlisted fields!",
    "definition": "Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint.",
    "whyItExists": "Chapter 60's `rename(actorId, id, input)` test model is mirrored cleanly in `firestore.rules`!",
    "syntax": {
      "code": "const tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);\nfunction rename(actorId, id, input) {\n  const t = tasks.get(id);\n  if (!t || t.owner !== actorId) return false;\n  if (typeof input?.title !== 'string' || !input.title.trim()) return false;\n  t.title = input.title.trim(); return true;\n}\nconsole.log('Cross-user blocked:', !rename(8, 1, { title: 'Hacked' }), 'Owner allowed:', rename(7, 1, { title: 'CSS' }));",
      "language": "javascript",
      "highlights": [
        "Authorization Boundaries & Negative Regression Tests (Ch 60–61)"
      ]
    },
    "lineByLine": [
      {
        "line": "const tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);",
        "explanation": "Executes or declares `const tasks = new Map([[1, { owner: 7, title: 'HTML'` as part of `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`."
      },
      {
        "line": "function rename(actorId, id, input) {",
        "explanation": "Executes or declares `function rename(actorId, id, input) {` as part of `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`."
      },
      {
        "line": "const t = tasks.get(id);",
        "explanation": "Executes or declares `const t = tasks.get(id);` as part of `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`."
      },
      {
        "line": "if (!t || t.owner !== actorId) return false;",
        "explanation": "Executes or declares `if (!t || t.owner !== actorId) return false;` as part of `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`."
      },
      {
        "line": "if (typeof input?.title !== 'string' || !input.title.trim()) return false;",
        "explanation": "Executes or declares `if (typeof input?.title !== 'string' || !input.title` as part of `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`."
      },
      {
        "line": "t.title = input.title.trim(); return true;",
        "explanation": "Executes or declares `t.title = input.title.trim(); return true;` as part of `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`."
      }
    ],
    "whenAndWhere": [
      "Use Authorization Boundaries & Negative Regression Tests (Ch 60–61) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Authorization Boundaries & Negative Regression Tests (Ch 60–61) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Authorization Boundaries & Negative Regression Tests (Ch 60–61)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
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
      "js": "document.getElementById('out').textContent = 'Negative security tests assert BOTH authorized succeeds AND wrong-owner/invalid inputs fail.';",
      "description": "Modify the code tabs to observe how `Authorization Boundaries & Negative Regression Tests (Ch 60–61)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Authorization Boundaries & Negative Regression Tests (Ch 60–61)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Authorization Boundaries & Negative Regression Tests (Ch 60–61)",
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
        "wrongCode": "tasks.set(id, { ...existing, ...req.body }); // mass-assignment vulnerability!",
        "whyItFails": "Allows attacker to overwrite `owner: 8` or `role: 'admin'` cleanly.",
        "correctedCode": "Explicitly pick ONLY validated editable fields (`hasOnly` in Firestore Rules)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Authorization Boundaries & Negative Regression Tests (Ch 60–61) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Authorization Boundaries & Negative Regression Tests (Ch 60–61) inside the starter workspace.",
          "hints": [
            "Recall the core role of Authorization Boundaries & Negative Regression Tests (Ch 60–61): Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint.",
            "Check the syntax key tokens: Authorization Boundaries & Negative Regression Tests (Ch 60–61).",
            "Begin with: const tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);",
            "Full working snippet:\nconst tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);\nfunction rename(actorId, id, input) {\n  const t = tasks.get(id);\n  if (!t || t.owner !== actorId) return false;\n  if (typeof input?.title !== 'string' || !input.title.trim()) return false;\n  t.title = input.title.trim(); return true;\n}\nconsole.log('Cross-user blocked:', !rename(8, 1, { title: 'Hacked' }), 'Owner allowed:', rename(7, 1, { title: 'CSS' }));"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Rendered output includes a valid target element for Authorization Boundaries & Negative Regression Tests (Ch 60–61)."
          },
          "solutionSnippet": "const tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);\nfunction rename(actorId, id, input) {\n  const t = tasks.get(id);\n  if (!t || t.owner !== actorId) return false;\n  if (typeof input?.title !== 'string' || !input.title.trim()) return false;\n  t.title = input.title.trim(); return true;\n}\nconsole.log('Cross-user blocked:', !rename(8, 1, { title: 'Hacked' }), 'Owner allowed:', rename(7, 1, { title: 'CSS' }));"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Authorization Boundaries & Negative Regression Tests (Ch 60–61) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p id=\"out\"></p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "#out",
            "description": "Structure or style constraint verified for Authorization Boundaries & Negative Regression Tests (Ch 60–61)."
          },
          "solutionSnippet": "document.getElementById('out').textContent = 'Negative security tests assert BOTH authorized succeeds AND wrong-owner/invalid inputs fail.';"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Authorization Boundaries & Negative Regression Tests (Ch 60–61)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Authorization Boundaries & Negative Regression Tests (Ch 60–61)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Rendered output includes a valid target element for Authorization Boundaries & Negative Regression Tests (Ch 60–61)."
        },
        {
          "kind": "dom-exists",
          "selector": "#out",
          "description": "Structure or style constraint verified for Authorization Boundaries & Negative Regression Tests (Ch 60–61)."
        }
      ],
      "sampleSolution": {
        "html": "<p id=\"out\"></p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "document.getElementById('out').textContent = 'Negative security tests assert BOTH authorized succeeds AND wrong-owner/invalid inputs fail.';"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Authorization Boundaries & Negative Regression Tests (Ch 60–61) and state its primary syntax or role.",
          "modelAnswer": "Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint."
        },
        {
          "marks": 5,
          "question": "Explain why Authorization Boundaries & Negative Regression Tests (Ch 60–61) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Chapter 60's `rename(actorId, id, input)` test model is mirrored cleanly in `firestore.rules`! Example: `const tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Authorization Boundaries & Negative Regression Tests (Ch 60–61)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Authorization Boundaries & Negative Regression Tests (Ch 60–61) in one sentence?",
          "answer": "Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint."
        },
        {
          "question": "What common bug happens with Authorization Boundaries & Negative Regression Tests (Ch 60–61) and how do you fix it?",
          "answer": "Allows attacker to overwrite `owner: 8` or `role: 'admin'` cleanly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint.",
        "Why: Chapter 60's `rename(actorId, id, input)` test model is mirrored cleanly in `firestore.rules`!",
        "Watch out: Allows attacker to overwrite `owner: 8` or `role: 'admin'` cleanly."
      ],
      "keySyntax": [
        "const tasks = new Map([[1, { owner: 7, title: 'HTML' }]]);",
        "function rename(actorId, id, input) {",
        "const t = tasks.get(id);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Authorization Boundaries & Negative Regression Tests (Ch 60–61).",
          "answer": "Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint."
        },
        {
          "prompt": "Fix this mistake: `tasks.set(id, { ...existing, ...req.body }); // mass-assignment vulnerability!`",
          "answer": "Explicitly pick ONLY validated editable fields (`hasOnly` in Firestore Rules)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Authorization Boundaries & Negative Regression Tests (Ch 60–61)`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment)",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Defense-in-depth combines schema validation, explicit field allowlists (blocking `{ ...req.body }` mass assignment), atomic ownership checks, and negative regression tests verified against every endpoint. (Chapter 60's `rename(actorId, id, input)` test model is mirrored cleanly in `firestore.rules`!)"
    }
  },
  {
    "id": "m24-l15",
    "moduleId": "m24",
    "order": 15,
    "title": "Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)",
    "subject": "security",
    "track": "track-d",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m24-l14"
    ],
    "bookRef": {
      "chapters": [
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        60,
        61
      ],
      "pages": "179-274, 373-378"
    },
    "tags": [
      "security",
      "web"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Good security engineering documents reproducible steps, minimal synthetic evidence, root cause, clear remediation, and verified retest status.",
    "definition": "Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation.",
    "whyItExists": "Remember the one-page summary from Ch 34.8: Trust nothing from browser, Output = Encode, Cookie = Secure/HttpOnly/SameSite, Headers strict, Ethics first.",
    "syntax": {
      "code": "// One-Page Summary Checklist (Ch 34.8):\n// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always",
      "language": "javascript",
      "highlights": [
        "Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)"
      ]
    },
    "lineByLine": [
      {
        "line": "// One-Page Summary Checklist (Ch 34.8):",
        "explanation": "Documents `// One-Page Summary Checklist (Ch 34.8):` as part of `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)`."
      },
      {
        "line": "// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always",
        "explanation": "Documents `// Validate Server | Encode Output | Safe textContent | ` as part of `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)`."
      }
    ],
    "whenAndWhere": [
      "Use Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) when implementing standard SECURITY structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<div style=\"padding:10px;border:1px solid #cbd5e1;border-radius:8px\"><strong>One-Page Checklist:</strong> Never trust browser · Validate server · Output = Encode · Check ownership everywhere.</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// One-Page Summary Checklist (Ch 34.8):\n// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always",
      "description": "Modify the code tabs to observe how `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)",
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
        "wrongCode": "Publishing sensitive real user records inside a vulnerability report or social post.",
        "whyItFails": "Exposes private user data unnecessarily when synthetic fixtures suffice.",
        "correctedCode": "Stop upon proof, use synthetic test accounts, redact secrets, and follow `/.well-known/security.txt`."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) inside the starter workspace.",
          "hints": [
            "Recall the core role of Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34): Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation.",
            "Check the syntax key tokens: Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34).",
            "Begin with: // One-Page Summary Checklist (Ch 34.8):",
            "Full working snippet:\n// One-Page Summary Checklist (Ch 34.8):\n// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div",
            "description": "Rendered output includes a valid target element for Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)."
          },
          "solutionSnippet": "// One-Page Summary Checklist (Ch 34.8):\n// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<div style=\"padding:10px;border:1px solid #cbd5e1;border-radius:8px\"><strong>One-Page Checklist:</strong> Never trust browser · Validate server · Output = Encode · Check ownership everywhere.</div>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "div",
            "description": "Structure or style constraint verified for Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)."
          },
          "solutionSnippet": "// One-Page Summary Checklist (Ch 34.8):\n// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "div",
          "description": "Rendered output includes a valid target element for Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)."
        },
        {
          "kind": "dom-exists",
          "selector": "div",
          "description": "Structure or style constraint verified for Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)."
        }
      ],
      "sampleSolution": {
        "html": "<div style=\"padding:10px;border:1px solid #cbd5e1;border-radius:8px\"><strong>One-Page Checklist:</strong> Never trust browser · Validate server · Output = Encode · Check ownership everywhere.</div>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// One-Page Summary Checklist (Ch 34.8):\n// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) and state its primary syntax or role.",
          "modelAnswer": "Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation."
        },
        {
          "marks": 5,
          "question": "Explain why Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Remember the one-page summary from Ch 34.8: Trust nothing from browser, Output = Encode, Cookie = Secure/HttpOnly/SameSite, Headers strict, Ethics first. Example: `// One-Page Summary Checklist (Ch 34.8):`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) in one sentence?",
          "answer": "Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation."
        },
        {
          "question": "What common bug happens with Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34) and how do you fix it?",
          "answer": "Exposes private user data unnecessarily when synthetic fixtures suffice."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation.",
        "Why: Remember the one-page summary from Ch 34.8: Trust nothing from browser, Output = Encode, Cookie = Secure/HttpOnly/SameSite, Headers strict, Ethics first.",
        "Watch out: Exposes private user data unnecessarily when synthetic fixtures suffice."
      ],
      "keySyntax": [
        "// One-Page Summary Checklist (Ch 34.8):",
        "// Validate Server | Encode Output | Safe textContent | CSP | Ownership Check Always"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34).",
          "answer": "Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation."
        },
        {
          "prompt": "Fix this mistake: `Publishing sensitive real user records inside a vulnerability report or social post.`",
          "answer": "Stop upon proof, use synthetic test accounts, redact secrets, and follow `/.well-known/security.txt`."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Web Pentest Workflow, Responsible Reporting & Capstone Checklist (Ch 32 & 34)`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps"
      ],
      "correctIndex": 3,
      "explanation": "Correct: Structured reports specify Authorized Scope, Environment, Severity (impact × likelihood / CVSS), Reproduction Steps, Synthetic Evidence, Root Cause, Concrete Fix, and Retest Confirmation. (Remember the one-page summary from Ch 34.8: Trust nothing from browser, Output = Encode, Cookie = Secure/HttpOnly/SameSite, Headers strict, Ethics first.)"
    }
  }
];
