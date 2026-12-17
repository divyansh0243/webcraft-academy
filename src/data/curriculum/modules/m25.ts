import type { LessonDetail } from "../../../types/curriculum";

export const MODULE_LESSONS: LessonDetail[] = [
  {
    "id": "m25-l01",
    "moduleId": "m25",
    "order": 1,
    "title": "Relational Normalization (1NF–3NF) & Foreign Key Constraints",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "relational"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Eliminate duplicated entity updates cleanly across PostgreSQL tables linked via foreign keys and `ON DELETE` rules.",
    "definition": "Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows.",
    "whyItExists": "Unnormalized copies drift out of sync whenever a user updates their email or course title once.",
    "syntax": {
      "code": "CREATE TABLE enrollments (\n  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,\n  course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,\n  PRIMARY KEY (student_id, course_id)\n);",
      "language": "javascript",
      "highlights": [
        "Relational Normalization (1NF–3NF) & Foreign Key Constraints"
      ]
    },
    "lineByLine": [
      {
        "line": "CREATE TABLE enrollments (",
        "explanation": "Declares or executes line 1 cleanly for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
      },
      {
        "line": "student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,",
        "explanation": "Declares or executes line 2 cleanly for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
      },
      {
        "line": "course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,",
        "explanation": "Declares or executes line 3 cleanly for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
      },
      {
        "line": "PRIMARY KEY (student_id, course_id)",
        "explanation": "Declares or executes line 4 cleanly for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
      },
      {
        "line": ");",
        "explanation": "Declares or executes line 5 cleanly for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
      }
    ],
    "whenAndWhere": [
      "Use Relational Normalization (1NF–3NF) & Foreign Key Constraints when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Relational Normalization (1NF–3NF) & Foreign Key Constraints for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Relational Normalization (1NF–3NF) & Foreign Key Constraints` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Composite <code>PRIMARY KEY (student_id, course_id)</code> enforces uniqueness mathematically inside PostgreSQL.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "CREATE TABLE enrollments (\n  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,\n  course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,\n  PRIMARY KEY (student_id, course_id)\n);",
      "description": "Modify the code tabs to observe how `Relational Normalization (1NF–3NF) & Foreign Key Constraints` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Relational Normalization (1NF–3NF) & Foreign Key Constraints",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Relational Normalization (1NF–3NF) & Foreign Key Constraints",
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
        "wrongCode": "Storing comma-separated course IDs in a single `text` column (`'101,104,205'`).",
        "whyItFails": "Breaks foreign-key referential integrity, indexing, and safe joins.",
        "correctedCode": "Model many-to-many relationships cleanly with an associative join table."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Relational Normalization (1NF–3NF) & Foreign Key Constraints -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Relational Normalization (1NF–3NF) & Foreign Key Constraints inside the starter workspace.",
          "hints": [
            "Recall the core role of Relational Normalization (1NF–3NF) & Foreign Key Constraints: Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows.",
            "Check the syntax key tokens: Relational Normalization (1NF–3NF) & Foreign Key Constraints.",
            "Begin with: CREATE TABLE enrollments (",
            "Full working snippet:\nCREATE TABLE enrollments (\n  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,\n  course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,\n  PRIMARY KEY (student_id, course_id)\n);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
          },
          "solutionSnippet": "CREATE TABLE enrollments (\n  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,\n  course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,\n  PRIMARY KEY (student_id, course_id)\n);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Relational Normalization (1NF–3NF) & Foreign Key Constraints and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Composite <code>PRIMARY KEY (student_id, course_id)</code> enforces uniqueness mathematically inside PostgreSQL.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
          },
          "solutionSnippet": "CREATE TABLE enrollments (\n  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,\n  course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,\n  PRIMARY KEY (student_id, course_id)\n);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Relational Normalization (1NF–3NF) & Foreign Key Constraints` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Relational Normalization (1NF–3NF) & Foreign Key Constraints` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Relational Normalization (1NF–3NF) & Foreign Key Constraints."
        }
      ],
      "sampleSolution": {
        "html": "<p>Composite <code>PRIMARY KEY (student_id, course_id)</code> enforces uniqueness mathematically inside PostgreSQL.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "CREATE TABLE enrollments (\n  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,\n  course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,\n  PRIMARY KEY (student_id, course_id)\n);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Relational Normalization (1NF–3NF) & Foreign Key Constraints and state its primary syntax or role.",
          "modelAnswer": "Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows."
        },
        {
          "marks": 5,
          "question": "Explain why Relational Normalization (1NF–3NF) & Foreign Key Constraints exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Unnormalized copies drift out of sync whenever a user updates their email or course title once. Example: `CREATE TABLE enrollments (`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Relational Normalization (1NF–3NF) & Foreign Key Constraints` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Relational Normalization (1NF–3NF) & Foreign Key Constraints in one sentence?",
          "answer": "Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows."
        },
        {
          "question": "What common bug happens with Relational Normalization (1NF–3NF) & Foreign Key Constraints and how do you fix it?",
          "answer": "Breaks foreign-key referential integrity, indexing, and safe joins."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows.",
        "Why: Unnormalized copies drift out of sync whenever a user updates their email or course title once.",
        "Watch out: Breaks foreign-key referential integrity, indexing, and safe joins."
      ],
      "keySyntax": [
        "CREATE TABLE enrollments (",
        "student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,",
        "course_id BIGINT REFERENCES courses(id) ON DELETE RESTRICT,"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Relational Normalization (1NF–3NF) & Foreign Key Constraints.",
          "answer": "Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows."
        },
        {
          "prompt": "Fix this mistake: `Storing comma-separated course IDs in a single `text` column (`'101,104,205'`).`",
          "answer": "Model many-to-many relationships cleanly with an associative join table."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Relational Normalization (1NF–3NF) & Foreign Key Constraints`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Normal forms prevent insert, update, and delete anomalies by giving each entity a canonical primary key (`uuid` or `bigint GENERATED ALWAYS AS IDENTITY`) and referencing foreign keys instead of duplicating rows. (Unnormalized copies drift out of sync whenever a user updates their email or course title once.)"
    },
    "labId": "lab-sql-transactions"
  },
  {
    "id": "m25-l02",
    "moduleId": "m25",
    "order": 2,
    "title": "B-Tree Indexes, Composite Order & EXPLAIN ANALYZE",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l01"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "b-tree"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Database indexes turn slow `O(N)` sequential table scans into logarithmic `O(log N)` lookups—if column ordering matches your `WHERE` and `ORDER BY` predicates.",
    "definition": "In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`.",
    "whyItExists": "Adding indexes blindly slows down every `INSERT`/`UPDATE` because each index tree must be maintained.",
    "syntax": {
      "code": "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);\nEXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;",
      "language": "javascript",
      "highlights": [
        "B-Tree Indexes, Composite Order & EXPLAIN ANALYZE"
      ]
    },
    "lineByLine": [
      {
        "line": "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);",
        "explanation": "Declares or executes line 1 cleanly for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE."
      },
      {
        "line": "EXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;",
        "explanation": "Declares or executes line 2 cleanly for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE."
      }
    ],
    "whenAndWhere": [
      "Use B-Tree Indexes, Composite Order & EXPLAIN ANALYZE when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing B-Tree Indexes, Composite Order & EXPLAIN ANALYZE for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `B-Tree Indexes, Composite Order & EXPLAIN ANALYZE` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>Equality column first (owner_uid) -> Sort column second (created_at DESC)</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);\nEXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;",
      "description": "Modify the code tabs to observe how `B-Tree Indexes, Composite Order & EXPLAIN ANALYZE` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "B-Tree Indexes, Composite Order & EXPLAIN ANALYZE",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built B-Tree Indexes, Composite Order & EXPLAIN ANALYZE",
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
        "wrongCode": "Creating separate single-column indexes for every field or sorting on non-indexed expressions like `LOWER(email)`.",
        "whyItFails": "Postgres falls back to full table scans when queries mismatch the index expression.",
        "correctedCode": "Match composite index column ordering or define functional indexes when needed."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: B-Tree Indexes, Composite Order & EXPLAIN ANALYZE -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE inside the starter workspace.",
          "hints": [
            "Recall the core role of B-Tree Indexes, Composite Order & EXPLAIN ANALYZE: In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`.",
            "Check the syntax key tokens: B-Tree Indexes, Composite Order & EXPLAIN ANALYZE.",
            "Begin with: CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);",
            "Full working snippet:\nCREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);\nEXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE."
          },
          "solutionSnippet": "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);\nEXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>Equality column first (owner_uid) -> Sort column second (created_at DESC)</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE."
          },
          "solutionSnippet": "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);\nEXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `B-Tree Indexes, Composite Order & EXPLAIN ANALYZE` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `B-Tree Indexes, Composite Order & EXPLAIN ANALYZE` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for B-Tree Indexes, Composite Order & EXPLAIN ANALYZE."
        }
      ],
      "sampleSolution": {
        "html": "<pre>Equality column first (owner_uid) -> Sort column second (created_at DESC)</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);\nEXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define B-Tree Indexes, Composite Order & EXPLAIN ANALYZE and state its primary syntax or role.",
          "modelAnswer": "In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`."
        },
        {
          "marks": 5,
          "question": "Explain why B-Tree Indexes, Composite Order & EXPLAIN ANALYZE exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Adding indexes blindly slows down every `INSERT`/`UPDATE` because each index tree must be maintained. Example: `CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `B-Tree Indexes, Composite Order & EXPLAIN ANALYZE` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is B-Tree Indexes, Composite Order & EXPLAIN ANALYZE in one sentence?",
          "answer": "In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`."
        },
        {
          "question": "What common bug happens with B-Tree Indexes, Composite Order & EXPLAIN ANALYZE and how do you fix it?",
          "answer": "Postgres falls back to full table scans when queries mismatch the index expression."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`.",
        "Why: Adding indexes blindly slows down every `INSERT`/`UPDATE` because each index tree must be maintained.",
        "Watch out: Postgres falls back to full table scans when queries mismatch the index expression."
      ],
      "keySyntax": [
        "CREATE INDEX idx_notes_owner_recent ON notes (owner_uid, created_at DESC);",
        "EXPLAIN ANALYZE SELECT title FROM notes WHERE owner_uid = $1 ORDER BY created_at DESC LIMIT 20;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of B-Tree Indexes, Composite Order & EXPLAIN ANALYZE.",
          "answer": "In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`."
        },
        {
          "prompt": "Fix this mistake: `Creating separate single-column indexes for every field or sorting on non-indexed expressions like `LOWER(email)`.`",
          "answer": "Match composite index column ordering or define functional indexes when needed."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `B-Tree Indexes, Composite Order & EXPLAIN ANALYZE`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`.",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: In a composite index `(uid, created_at DESC)`, equality filters come FIRST (`uid`), range/sort columns LAST (`created_at`); verify real execution plans with `EXPLAIN (ANALYZE, BUFFERS)`. (Adding indexes blindly slows down every `INSERT`/`UPDATE` because each index tree must be maintained.)"
    }
  },
  {
    "id": "m25-l03",
    "moduleId": "m25",
    "order": 3,
    "title": "Zero-Downtime Schema Migrations & Expand-Contract Pattern",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l02"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "zero-downtime"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Never rename or drop live database columns mid-deployment while old API servers are still serving requests!",
    "definition": "Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits.",
    "whyItExists": "Direct `ALTER TABLE RENAME COLUMN` causes instant HTTP 500 crashes during rolling updates.",
    "syntax": {
      "code": "-- Safe Expand migration step:\nALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);",
      "language": "javascript",
      "highlights": [
        "Zero-Downtime Schema Migrations & Expand-Contract Pattern"
      ]
    },
    "lineByLine": [
      {
        "line": "-- Safe Expand migration step:",
        "explanation": "Declares or executes line 1 cleanly for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
      },
      {
        "line": "ALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;",
        "explanation": "Declares or executes line 2 cleanly for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
      },
      {
        "line": "CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);",
        "explanation": "Declares or executes line 3 cleanly for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
      }
    ],
    "whenAndWhere": [
      "Use Zero-Downtime Schema Migrations & Expand-Contract Pattern when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Zero-Downtime Schema Migrations & Expand-Contract Pattern for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Zero-Downtime Schema Migrations & Expand-Contract Pattern` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Always run <code>CREATE INDEX CONCURRENTLY</code> in production so live table writes aren't locked.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "-- Safe Expand migration step:\nALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);",
      "description": "Modify the code tabs to observe how `Zero-Downtime Schema Migrations & Expand-Contract Pattern` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Zero-Downtime Schema Migrations & Expand-Contract Pattern",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Zero-Downtime Schema Migrations & Expand-Contract Pattern",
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
        "wrongCode": "ALTER TABLE users DROP COLUMN full_name; -- while v1 API containers are still handling traffic!",
        "whyItFails": "Every active v1 container query crashes on missing column errors.",
        "correctedCode": "Add columns compatibly first, roll code forward, then clean up old columns in a follow-up release."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Zero-Downtime Schema Migrations & Expand-Contract Pattern -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Zero-Downtime Schema Migrations & Expand-Contract Pattern inside the starter workspace.",
          "hints": [
            "Recall the core role of Zero-Downtime Schema Migrations & Expand-Contract Pattern: Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits.",
            "Check the syntax key tokens: Zero-Downtime Schema Migrations & Expand-Contract Pattern.",
            "Begin with: -- Safe Expand migration step:",
            "Full working snippet:\n-- Safe Expand migration step:\nALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
          },
          "solutionSnippet": "-- Safe Expand migration step:\nALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Zero-Downtime Schema Migrations & Expand-Contract Pattern and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Always run <code>CREATE INDEX CONCURRENTLY</code> in production so live table writes aren't locked.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
          },
          "solutionSnippet": "-- Safe Expand migration step:\nALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Zero-Downtime Schema Migrations & Expand-Contract Pattern` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Zero-Downtime Schema Migrations & Expand-Contract Pattern` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Zero-Downtime Schema Migrations & Expand-Contract Pattern."
        }
      ],
      "sampleSolution": {
        "html": "<p>Always run <code>CREATE INDEX CONCURRENTLY</code> in production so live table writes aren't locked.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "-- Safe Expand migration step:\nALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Zero-Downtime Schema Migrations & Expand-Contract Pattern and state its primary syntax or role.",
          "modelAnswer": "Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits."
        },
        {
          "marks": 5,
          "question": "Explain why Zero-Downtime Schema Migrations & Expand-Contract Pattern exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Direct `ALTER TABLE RENAME COLUMN` causes instant HTTP 500 crashes during rolling updates. Example: `-- Safe Expand migration step:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Zero-Downtime Schema Migrations & Expand-Contract Pattern` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Zero-Downtime Schema Migrations & Expand-Contract Pattern in one sentence?",
          "answer": "Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits."
        },
        {
          "question": "What common bug happens with Zero-Downtime Schema Migrations & Expand-Contract Pattern and how do you fix it?",
          "answer": "Every active v1 container query crashes on missing column errors."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits.",
        "Why: Direct `ALTER TABLE RENAME COLUMN` causes instant HTTP 500 crashes during rolling updates.",
        "Watch out: Every active v1 container query crashes on missing column errors."
      ],
      "keySyntax": [
        "-- Safe Expand migration step:",
        "ALTER TABLE users ADD COLUMN IF NOT EXISTS handle TEXT;",
        "CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_handle ON users(handle);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Zero-Downtime Schema Migrations & Expand-Contract Pattern.",
          "answer": "Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits."
        },
        {
          "prompt": "Fix this mistake: `ALTER TABLE users DROP COLUMN full_name; -- while v1 API containers are still handling traffic!`",
          "answer": "Add columns compatibly first, roll code forward, then clean up old columns in a follow-up release."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Zero-Downtime Schema Migrations & Expand-Contract Pattern`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits."
      ],
      "correctIndex": 3,
      "explanation": "Correct: Expand-Contract rolls out schema changes across three safe deploys: (1) Expand by adding nullable column & dual-writing, (2) Backfill & switch reads cleanly, (3) Drop obsolete column only after old code exits. (Direct `ALTER TABLE RENAME COLUMN` causes instant HTTP 500 crashes during rolling updates.)"
    }
  },
  {
    "id": "m25-l04",
    "moduleId": "m25",
    "order": 4,
    "title": "Connection Pooling & Prepared Statements",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l03"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "connection"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Opening a fresh TCP + TLS + Postgres authentication handshake on every API request overwhelms databases quickly.",
    "definition": "A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`).",
    "whyItExists": "Unbounded pools exhaust PostgreSQL `max_connections` cleanly under traffic spikes.",
    "syntax": {
      "code": "import pg from 'pg';\nexport const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });",
      "language": "javascript",
      "highlights": [
        "Connection Pooling & Prepared Statements"
      ]
    },
    "lineByLine": [
      {
        "line": "import pg from 'pg';",
        "explanation": "Declares or executes line 1 cleanly for Connection Pooling & Prepared Statements."
      },
      {
        "line": "export const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });",
        "explanation": "Declares or executes line 2 cleanly for Connection Pooling & Prepared Statements."
      }
    ],
    "whenAndWhere": [
      "Use Connection Pooling & Prepared Statements when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Connection Pooling & Prepared Statements for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Connection Pooling & Prepared Statements` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Bound pool `max` connections + `connectionTimeoutMillis` so degraded DBs fail fast instead of hanging.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "import pg from 'pg';\nexport const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });",
      "description": "Modify the code tabs to observe how `Connection Pooling & Prepared Statements` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Connection Pooling & Prepared Statements",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Connection Pooling & Prepared Statements",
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
        "wrongCode": "const client = new pg.Client(); await client.connect(); // inside every app.get() handler!",
        "whyItFails": "Under 200 concurrent requests, DB connection limits saturate and leak sockets.",
        "correctedCode": "Share a single module-level bounded `Pool` across handlers cleanly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Connection Pooling & Prepared Statements -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Connection Pooling & Prepared Statements inside the starter workspace.",
          "hints": [
            "Recall the core role of Connection Pooling & Prepared Statements: A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`).",
            "Check the syntax key tokens: Connection Pooling & Prepared Statements.",
            "Begin with: import pg from 'pg';",
            "Full working snippet:\nimport pg from 'pg';\nexport const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Connection Pooling & Prepared Statements."
          },
          "solutionSnippet": "import pg from 'pg';\nexport const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Connection Pooling & Prepared Statements and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Bound pool `max` connections + `connectionTimeoutMillis` so degraded DBs fail fast instead of hanging.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Connection Pooling & Prepared Statements."
          },
          "solutionSnippet": "import pg from 'pg';\nexport const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Connection Pooling & Prepared Statements` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Connection Pooling & Prepared Statements` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Connection Pooling & Prepared Statements."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Connection Pooling & Prepared Statements."
        }
      ],
      "sampleSolution": {
        "html": "<p>Bound pool `max` connections + `connectionTimeoutMillis` so degraded DBs fail fast instead of hanging.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "import pg from 'pg';\nexport const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Connection Pooling & Prepared Statements and state its primary syntax or role.",
          "modelAnswer": "A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`)."
        },
        {
          "marks": 5,
          "question": "Explain why Connection Pooling & Prepared Statements exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Unbounded pools exhaust PostgreSQL `max_connections` cleanly under traffic spikes. Example: `import pg from 'pg';`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Connection Pooling & Prepared Statements` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Connection Pooling & Prepared Statements in one sentence?",
          "answer": "A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`)."
        },
        {
          "question": "What common bug happens with Connection Pooling & Prepared Statements and how do you fix it?",
          "answer": "Under 200 concurrent requests, DB connection limits saturate and leak sockets."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`).",
        "Why: Unbounded pools exhaust PostgreSQL `max_connections` cleanly under traffic spikes.",
        "Watch out: Under 200 concurrent requests, DB connection limits saturate and leak sockets."
      ],
      "keySyntax": [
        "import pg from 'pg';",
        "export const pool = new pg.Pool({ max: 15, idleTimeoutMillis: 30000, connectionTimeoutMillis: 3000 });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Connection Pooling & Prepared Statements.",
          "answer": "A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`)."
        },
        {
          "prompt": "Fix this mistake: `const client = new pg.Client(); await client.connect(); // inside every app.get() handler!`",
          "answer": "Share a single module-level bounded `Pool` across handlers cleanly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Connection Pooling & Prepared Statements`?",
      "options": [
        "A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`).",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: A connection pool (`pg.Pool` / PgBouncer) keeps a bounded set of warm DB sockets ready (`max: 10..20`), reusing connections safely across concurrent handlers with query timeouts (`statement_timeout`). (Unbounded pools exhaust PostgreSQL `max_connections` cleanly under traffic spikes.)"
    }
  },
  {
    "id": "m25-l05",
    "moduleId": "m25",
    "order": 5,
    "title": "N+1 Query Elimination, Dataloaders & Join Projections",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l04"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "n+1"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Fetching 50 modules and then running 50 separate queries inside a `for` loop creates 51 DB round-trips per page load!",
    "definition": "Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`.",
    "whyItExists": "Latency scales linearly with row count when issuing inside-loop queries.",
    "syntax": {
      "code": "-- Batch 50 owners in ONE query instead of 50 round trips:\nSELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);",
      "language": "javascript",
      "highlights": [
        "N+1 Query Elimination, Dataloaders & Join Projections"
      ]
    },
    "lineByLine": [
      {
        "line": "-- Batch 50 owners in ONE query instead of 50 round trips:",
        "explanation": "Declares or executes line 1 cleanly for N+1 Query Elimination, Dataloaders & Join Projections."
      },
      {
        "line": "SELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);",
        "explanation": "Declares or executes line 2 cleanly for N+1 Query Elimination, Dataloaders & Join Projections."
      }
    ],
    "whenAndWhere": [
      "Use N+1 Query Elimination, Dataloaders & Join Projections when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing N+1 Query Elimination, Dataloaders & Join Projections for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `N+1 Query Elimination, Dataloaders & Join Projections` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<pre>1 query (N+1 fixed) = 4ms | 51 sequential loop queries = 240ms+</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "-- Batch 50 owners in ONE query instead of 50 round trips:\nSELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);",
      "description": "Modify the code tabs to observe how `N+1 Query Elimination, Dataloaders & Join Projections` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "N+1 Query Elimination, Dataloaders & Join Projections",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built N+1 Query Elimination, Dataloaders & Join Projections",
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
        "wrongCode": "for (const mod of modules) { mod.lessons = await db.query('SELECT * FROM lessons WHERE mod_id = $1', [mod.id]); }",
        "whyItFails": "Triggers N redundant network round-trips to the DB per HTTP request.",
        "correctedCode": "Fetch parent & child collections cleanly in 1–2 batched queries."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: N+1 Query Elimination, Dataloaders & Join Projections -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for N+1 Query Elimination, Dataloaders & Join Projections inside the starter workspace.",
          "hints": [
            "Recall the core role of N+1 Query Elimination, Dataloaders & Join Projections: Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`.",
            "Check the syntax key tokens: N+1 Query Elimination, Dataloaders & Join Projections.",
            "Begin with: -- Batch 50 owners in ONE query instead of 50 round trips:",
            "Full working snippet:\n-- Batch 50 owners in ONE query instead of 50 round trips:\nSELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Rendered output includes a valid target element for N+1 Query Elimination, Dataloaders & Join Projections."
          },
          "solutionSnippet": "-- Batch 50 owners in ONE query instead of 50 round trips:\nSELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for N+1 Query Elimination, Dataloaders & Join Projections and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<pre>1 query (N+1 fixed) = 4ms | 51 sequential loop queries = 240ms+</pre>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "pre",
            "description": "Structure or style constraint verified for N+1 Query Elimination, Dataloaders & Join Projections."
          },
          "solutionSnippet": "-- Batch 50 owners in ONE query instead of 50 round trips:\nSELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `N+1 Query Elimination, Dataloaders & Join Projections` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `N+1 Query Elimination, Dataloaders & Join Projections` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Rendered output includes a valid target element for N+1 Query Elimination, Dataloaders & Join Projections."
        },
        {
          "kind": "dom-exists",
          "selector": "pre",
          "description": "Structure or style constraint verified for N+1 Query Elimination, Dataloaders & Join Projections."
        }
      ],
      "sampleSolution": {
        "html": "<pre>1 query (N+1 fixed) = 4ms | 51 sequential loop queries = 240ms+</pre>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "-- Batch 50 owners in ONE query instead of 50 round trips:\nSELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define N+1 Query Elimination, Dataloaders & Join Projections and state its primary syntax or role.",
          "modelAnswer": "Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`."
        },
        {
          "marks": 5,
          "question": "Explain why N+1 Query Elimination, Dataloaders & Join Projections exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Latency scales linearly with row count when issuing inside-loop queries. Example: `-- Batch 50 owners in ONE query instead of 50 round trips:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `N+1 Query Elimination, Dataloaders & Join Projections` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is N+1 Query Elimination, Dataloaders & Join Projections in one sentence?",
          "answer": "Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`."
        },
        {
          "question": "What common bug happens with N+1 Query Elimination, Dataloaders & Join Projections and how do you fix it?",
          "answer": "Triggers N redundant network round-trips to the DB per HTTP request."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`.",
        "Why: Latency scales linearly with row count when issuing inside-loop queries.",
        "Watch out: Triggers N redundant network round-trips to the DB per HTTP request."
      ],
      "keySyntax": [
        "-- Batch 50 owners in ONE query instead of 50 round trips:",
        "SELECT id, display_name FROM users WHERE id = ANY($1::bigint[]);"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of N+1 Query Elimination, Dataloaders & Join Projections.",
          "answer": "Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`."
        },
        {
          "prompt": "Fix this mistake: `for (const mod of modules) { mod.lessons = await db.query('SELECT * FROM lessons WHERE mod_id = $1', [mod.id]); }`",
          "answer": "Fetch parent & child collections cleanly in 1–2 batched queries."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `N+1 Query Elimination, Dataloaders & Join Projections`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Solve N+1 latency via single SQL `JOIN`s, `WHERE id = ANY($1)` batching, or per-request DataLoader coalescing, selecting strictly needed columns instead of `SELECT *`. (Latency scales linearly with row count when issuing inside-loop queries.)"
    },
    "labId": "lab-nosql-modeling"
  },
  {
    "id": "m25-l06",
    "moduleId": "m25",
    "order": 6,
    "title": "Redis Cache-Aside Pattern & TTL Stampede Protection",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l05"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "redis"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Store hot read-heavy lookups (course metadata, public leaderboards) in in-memory Redis cleanly using explicit TTLs and invalidation rules.",
    "definition": "Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes.",
    "whyItExists": "Never cache private user authorization decisions indefinitely—always keep permission checks authoritative.",
    "syntax": {
      "code": "// Cache-Aside read pattern:\n// const hit = await redis.get(key); if (hit) return JSON.parse(hit);\n// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });",
      "language": "javascript",
      "highlights": [
        "Redis Cache-Aside Pattern & TTL Stampede Protection"
      ]
    },
    "lineByLine": [
      {
        "line": "// Cache-Aside read pattern:",
        "explanation": "Documents syntax step 1 for Redis Cache-Aside Pattern & TTL Stampede Protection."
      },
      {
        "line": "// const hit = await redis.get(key); if (hit) return JSON.parse(hit);",
        "explanation": "Documents syntax step 2 for Redis Cache-Aside Pattern & TTL Stampede Protection."
      },
      {
        "line": "// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });",
        "explanation": "Documents syntax step 3 for Redis Cache-Aside Pattern & TTL Stampede Protection."
      }
    ],
    "whenAndWhere": [
      "Use Redis Cache-Aside Pattern & TTL Stampede Protection when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Redis Cache-Aside Pattern & TTL Stampede Protection for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Redis Cache-Aside Pattern & TTL Stampede Protection` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Cache Hit (~0.5ms) -> Cache Miss -> Query DB -> Store with EX TTL.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Cache-Aside read pattern:\n// const hit = await redis.get(key); if (hit) return JSON.parse(hit);\n// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });",
      "description": "Modify the code tabs to observe how `Redis Cache-Aside Pattern & TTL Stampede Protection` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Redis Cache-Aside Pattern & TTL Stampede Protection",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Redis Cache-Aside Pattern & TTL Stampede Protection",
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
        "wrongCode": "await redis.set('catalog', json); // forgot EX expiration and write invalidation!",
        "whyItFails": "Stale deleted items linger forever cleanly until memory fills.",
        "correctedCode": "Pair explicit write invalidation with short defensive TTLs (`EX`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Redis Cache-Aside Pattern & TTL Stampede Protection -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Redis Cache-Aside Pattern & TTL Stampede Protection inside the starter workspace.",
          "hints": [
            "Recall the core role of Redis Cache-Aside Pattern & TTL Stampede Protection: Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes.",
            "Check the syntax key tokens: Redis Cache-Aside Pattern & TTL Stampede Protection.",
            "Begin with: // Cache-Aside read pattern:",
            "Full working snippet:\n// Cache-Aside read pattern:\n// const hit = await redis.get(key); if (hit) return JSON.parse(hit);\n// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Redis Cache-Aside Pattern & TTL Stampede Protection."
          },
          "solutionSnippet": "// Cache-Aside read pattern:\n// const hit = await redis.get(key); if (hit) return JSON.parse(hit);\n// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Redis Cache-Aside Pattern & TTL Stampede Protection and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Cache Hit (~0.5ms) -> Cache Miss -> Query DB -> Store with EX TTL.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Redis Cache-Aside Pattern & TTL Stampede Protection."
          },
          "solutionSnippet": "// Cache-Aside read pattern:\n// const hit = await redis.get(key); if (hit) return JSON.parse(hit);\n// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Redis Cache-Aside Pattern & TTL Stampede Protection` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Redis Cache-Aside Pattern & TTL Stampede Protection` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Redis Cache-Aside Pattern & TTL Stampede Protection."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Redis Cache-Aside Pattern & TTL Stampede Protection."
        }
      ],
      "sampleSolution": {
        "html": "<p>Cache Hit (~0.5ms) -> Cache Miss -> Query DB -> Store with EX TTL.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Cache-Aside read pattern:\n// const hit = await redis.get(key); if (hit) return JSON.parse(hit);\n// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Redis Cache-Aside Pattern & TTL Stampede Protection and state its primary syntax or role.",
          "modelAnswer": "Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes."
        },
        {
          "marks": 5,
          "question": "Explain why Redis Cache-Aside Pattern & TTL Stampede Protection exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Never cache private user authorization decisions indefinitely—always keep permission checks authoritative. Example: `// Cache-Aside read pattern:`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Redis Cache-Aside Pattern & TTL Stampede Protection` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Redis Cache-Aside Pattern & TTL Stampede Protection in one sentence?",
          "answer": "Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes."
        },
        {
          "question": "What common bug happens with Redis Cache-Aside Pattern & TTL Stampede Protection and how do you fix it?",
          "answer": "Stale deleted items linger forever cleanly until memory fills."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes.",
        "Why: Never cache private user authorization decisions indefinitely—always keep permission checks authoritative.",
        "Watch out: Stale deleted items linger forever cleanly until memory fills."
      ],
      "keySyntax": [
        "// Cache-Aside read pattern:",
        "// const hit = await redis.get(key); if (hit) return JSON.parse(hit);",
        "// const fresh = await db.fetch(); await redis.set(key, JSON.stringify(fresh), { EX: 120 });"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Redis Cache-Aside Pattern & TTL Stampede Protection.",
          "answer": "Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes."
        },
        {
          "prompt": "Fix this mistake: `await redis.set('catalog', json); // forgot EX expiration and write invalidation!`",
          "answer": "Pair explicit write invalidation with short defensive TTLs (`EX`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Redis Cache-Aside Pattern & TTL Stampede Protection`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes.",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Cache-aside checks Redis first (`GET key`): on miss, queries DB, stores serialized JSON with bounded TTL (`SET key val EX 300`), and explicitly invalidates keys (`DEL`) after writes. (Never cache private user authorization decisions indefinitely—always keep permission checks authoritative.)"
    }
  },
  {
    "id": "m25-l07",
    "moduleId": "m25",
    "order": 7,
    "title": "Optimistic Locking (Version Numbers) vs Pessimistic Row Locks",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l06"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "optimistic"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Prevent silent overwritten edits in collaborative dashboards without holding slow long-lived DB locks while users type.",
    "definition": "Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`.",
    "whyItExists": "Ensures concurrent saves never silently clobber newer data cleanly.",
    "syntax": {
      "code": "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;",
      "language": "javascript",
      "highlights": [
        "Optimistic Locking (Version Numbers) vs Pessimistic Row Locks"
      ]
    },
    "lineByLine": [
      {
        "line": "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;",
        "explanation": "Declares or executes line 1 cleanly for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks."
      }
    ],
    "whenAndWhere": [
      "Use Optimistic Locking (Version Numbers) vs Pessimistic Row Locks when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Optimistic Locking (Version Numbers) vs Pessimistic Row Locks for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Optimistic Locking (Version Numbers) vs Pessimistic Row Locks` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>If <code>rowCount === 0</code> on versioned UPDATE, reject with HTTP <code>409 Conflict</code> cleanly.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;",
      "description": "Modify the code tabs to observe how `Optimistic Locking (Version Numbers) vs Pessimistic Row Locks` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Optimistic Locking (Version Numbers) vs Pessimistic Row Locks",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Optimistic Locking (Version Numbers) vs Pessimistic Row Locks",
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
        "wrongCode": "UPDATE projects SET files = $1 WHERE id = $2; -- blind overwrite!",
        "whyItFails": "Two open tabs silently overwrite each other's latest edits cleanly.",
        "correctedCode": "Track monotonic integer `version` or ETag match header (`If-Match`)."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Optimistic Locking (Version Numbers) vs Pessimistic Row Locks -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks inside the starter workspace.",
          "hints": [
            "Recall the core role of Optimistic Locking (Version Numbers) vs Pessimistic Row Locks: Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`.",
            "Check the syntax key tokens: Optimistic Locking (Version Numbers) vs Pessimistic Row Locks.",
            "Begin with: UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;",
            "Full working snippet:\nUPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks."
          },
          "solutionSnippet": "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>If <code>rowCount === 0</code> on versioned UPDATE, reject with HTTP <code>409 Conflict</code> cleanly.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks."
          },
          "solutionSnippet": "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Optimistic Locking (Version Numbers) vs Pessimistic Row Locks` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Optimistic Locking (Version Numbers) vs Pessimistic Row Locks` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Optimistic Locking (Version Numbers) vs Pessimistic Row Locks."
        }
      ],
      "sampleSolution": {
        "html": "<p>If <code>rowCount === 0</code> on versioned UPDATE, reject with HTTP <code>409 Conflict</code> cleanly.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Optimistic Locking (Version Numbers) vs Pessimistic Row Locks and state its primary syntax or role.",
          "modelAnswer": "Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`."
        },
        {
          "marks": 5,
          "question": "Explain why Optimistic Locking (Version Numbers) vs Pessimistic Row Locks exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Ensures concurrent saves never silently clobber newer data cleanly. Example: `UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Optimistic Locking (Version Numbers) vs Pessimistic Row Locks` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Optimistic Locking (Version Numbers) vs Pessimistic Row Locks in one sentence?",
          "answer": "Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`."
        },
        {
          "question": "What common bug happens with Optimistic Locking (Version Numbers) vs Pessimistic Row Locks and how do you fix it?",
          "answer": "Two open tabs silently overwrite each other's latest edits cleanly."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`.",
        "Why: Ensures concurrent saves never silently clobber newer data cleanly.",
        "Watch out: Two open tabs silently overwrite each other's latest edits cleanly."
      ],
      "keySyntax": [
        "UPDATE projects SET files = $1, version = version + 1 WHERE id = $2 AND version = $3 RETURNING version;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Optimistic Locking (Version Numbers) vs Pessimistic Row Locks.",
          "answer": "Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`."
        },
        {
          "prompt": "Fix this mistake: `UPDATE projects SET files = $1 WHERE id = $2; -- blind overwrite!`",
          "answer": "Track monotonic integer `version` or ETag match header (`If-Match`)."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Optimistic Locking (Version Numbers) vs Pessimistic Row Locks`?",
      "options": [
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`."
      ],
      "correctIndex": 3,
      "explanation": "Correct: Optimistic concurrency checks `WHERE id = $1 AND version = $2` when updating `version = version + 1`; if `rowCount === 0`, someone modified it concurrently—return HTTP `409 Conflict`. (Ensures concurrent saves never silently clobber newer data cleanly.)"
    },
    "labId": "lab-sql-transactions"
  },
  {
    "id": "m25-l08",
    "moduleId": "m25",
    "order": 8,
    "title": "Type-Safe Data Repositories & Prisma / Drizzle Boundaries",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l07"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "type-safe"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Isolate ORM or SQL driver details behind clean Repository functions (`findStudentProgress(uid)`) rather than scattering DB queries inside Express controllers.",
    "definition": "Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses.",
    "whyItExists": "Returning raw ORM models directly to `res.json(user)` accidentally leaks password hashes or internal flags.",
    "syntax": {
      "code": "export function toPublicUser(row: DbUser) {\n  return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };\n}",
      "language": "javascript",
      "highlights": [
        "Type-Safe Data Repositories & Prisma / Drizzle Boundaries"
      ]
    },
    "lineByLine": [
      {
        "line": "export function toPublicUser(row: DbUser) {",
        "explanation": "Declares or executes line 1 cleanly for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
      },
      {
        "line": "return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };",
        "explanation": "Declares or executes line 2 cleanly for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
      },
      {
        "line": "}",
        "explanation": "Declares or executes line 3 cleanly for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
      }
    ],
    "whenAndWhere": [
      "Use Type-Safe Data Repositories & Prisma / Drizzle Boundaries when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Type-Safe Data Repositories & Prisma / Drizzle Boundaries for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Type-Safe Data Repositories & Prisma / Drizzle Boundaries` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Explicit DTO mappers guarantee internal DB columns like <code>password_hash</code> never reach HTTP responses.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "export function toPublicUser(row: DbUser) {\n  return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };\n}",
      "description": "Modify the code tabs to observe how `Type-Safe Data Repositories & Prisma / Drizzle Boundaries` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Type-Safe Data Repositories & Prisma / Drizzle Boundaries",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Type-Safe Data Repositories & Prisma / Drizzle Boundaries",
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
        "wrongCode": "const user = await prisma.user.findUnique({ where: { id } }); res.json(user);",
        "whyItFails": "Serializes sensitive columns unless explicitly omitted or projected via DTO.",
        "correctedCode": "Always select explicit safe columns (`select: { id: true, name: true }`) cleanly."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Type-Safe Data Repositories & Prisma / Drizzle Boundaries -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Type-Safe Data Repositories & Prisma / Drizzle Boundaries inside the starter workspace.",
          "hints": [
            "Recall the core role of Type-Safe Data Repositories & Prisma / Drizzle Boundaries: Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses.",
            "Check the syntax key tokens: Type-Safe Data Repositories & Prisma / Drizzle Boundaries.",
            "Begin with: export function toPublicUser(row: DbUser) {",
            "Full working snippet:\nexport function toPublicUser(row: DbUser) {\n  return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };\n}"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
          },
          "solutionSnippet": "export function toPublicUser(row: DbUser) {\n  return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };\n}"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Type-Safe Data Repositories & Prisma / Drizzle Boundaries and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Explicit DTO mappers guarantee internal DB columns like <code>password_hash</code> never reach HTTP responses.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
          },
          "solutionSnippet": "export function toPublicUser(row: DbUser) {\n  return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };\n}"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Type-Safe Data Repositories & Prisma / Drizzle Boundaries` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Type-Safe Data Repositories & Prisma / Drizzle Boundaries` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Type-Safe Data Repositories & Prisma / Drizzle Boundaries."
        }
      ],
      "sampleSolution": {
        "html": "<p>Explicit DTO mappers guarantee internal DB columns like <code>password_hash</code> never reach HTTP responses.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "export function toPublicUser(row: DbUser) {\n  return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };\n}"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Type-Safe Data Repositories & Prisma / Drizzle Boundaries and state its primary syntax or role.",
          "modelAnswer": "Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses."
        },
        {
          "marks": 5,
          "question": "Explain why Type-Safe Data Repositories & Prisma / Drizzle Boundaries exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Returning raw ORM models directly to `res.json(user)` accidentally leaks password hashes or internal flags. Example: `export function toPublicUser(row: DbUser) {`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Type-Safe Data Repositories & Prisma / Drizzle Boundaries` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Type-Safe Data Repositories & Prisma / Drizzle Boundaries in one sentence?",
          "answer": "Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses."
        },
        {
          "question": "What common bug happens with Type-Safe Data Repositories & Prisma / Drizzle Boundaries and how do you fix it?",
          "answer": "Serializes sensitive columns unless explicitly omitted or projected via DTO."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses.",
        "Why: Returning raw ORM models directly to `res.json(user)` accidentally leaks password hashes or internal flags.",
        "Watch out: Serializes sensitive columns unless explicitly omitted or projected via DTO."
      ],
      "keySyntax": [
        "export function toPublicUser(row: DbUser) {",
        "return { uid: row.uid, displayName: row.display_name, learningMode: row.learning_mode };",
        "}"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Type-Safe Data Repositories & Prisma / Drizzle Boundaries.",
          "answer": "Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses."
        },
        {
          "prompt": "Fix this mistake: `const user = await prisma.user.findUnique({ where: { id } }); res.json(user);`",
          "answer": "Always select explicit safe columns (`select: { id: true, name: true }`) cleanly."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Type-Safe Data Repositories & Prisma / Drizzle Boundaries`?",
      "options": [
        "Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers."
      ],
      "correctIndex": 0,
      "explanation": "Correct: Repository boundaries keep HTTP serialization cleanly separated from persistence, make integration testing clean, and prevent leaking internal DB row fields (e.g., `passwordHash`) in API JSON responses. (Returning raw ORM models directly to `res.json(user)` accidentally leaks password hashes or internal flags.)"
    }
  },
  {
    "id": "m25-l09",
    "moduleId": "m25",
    "order": 9,
    "title": "Cursor Pagination vs Offset Pagination at Scale",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l08"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "cursor"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "`OFFSET 10000` still scans and discards 10,000 rows in SQL AND duplicates rows when new items arrive mid-scroll—use Keyset / Cursor pagination!",
    "definition": "Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth.",
    "whyItExists": "Unbounded `?limit=100000` lets a single API call exhaust DB memory—enforce strict server `Math.min(limit, 100)` caps.",
    "syntax": {
      "code": "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;",
      "language": "javascript",
      "highlights": [
        "Cursor Pagination vs Offset Pagination at Scale"
      ]
    },
    "lineByLine": [
      {
        "line": "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;",
        "explanation": "Declares or executes line 1 cleanly for Cursor Pagination vs Offset Pagination at Scale."
      }
    ],
    "whenAndWhere": [
      "Use Cursor Pagination vs Offset Pagination at Scale when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Cursor Pagination vs Offset Pagination at Scale for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Cursor Pagination vs Offset Pagination at Scale` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Cursor pagination keeps query cost fast from Page 1 through Page 10,000.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;",
      "description": "Modify the code tabs to observe how `Cursor Pagination vs Offset Pagination at Scale` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Cursor Pagination vs Offset Pagination at Scale",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Cursor Pagination vs Offset Pagination at Scale",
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
        "wrongCode": "SELECT * FROM logs LIMIT $1 OFFSET $2; -- deep offset + arbitrary client limit!",
        "whyItFails": "Page 500 scans thousands of skipped rows and shifts items when rows insert.",
        "correctedCode": "Use indexed keyset cursors `(created_at, id)` with capped page sizes."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Cursor Pagination vs Offset Pagination at Scale -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Cursor Pagination vs Offset Pagination at Scale inside the starter workspace.",
          "hints": [
            "Recall the core role of Cursor Pagination vs Offset Pagination at Scale: Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth.",
            "Check the syntax key tokens: Cursor Pagination vs Offset Pagination at Scale.",
            "Begin with: SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;",
            "Full working snippet:\nSELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Cursor Pagination vs Offset Pagination at Scale."
          },
          "solutionSnippet": "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Cursor Pagination vs Offset Pagination at Scale and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Cursor pagination keeps query cost fast from Page 1 through Page 10,000.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Cursor Pagination vs Offset Pagination at Scale."
          },
          "solutionSnippet": "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Cursor Pagination vs Offset Pagination at Scale` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Cursor Pagination vs Offset Pagination at Scale` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Cursor Pagination vs Offset Pagination at Scale."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Cursor Pagination vs Offset Pagination at Scale."
        }
      ],
      "sampleSolution": {
        "html": "<p>Cursor pagination keeps query cost fast from Page 1 through Page 10,000.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Cursor Pagination vs Offset Pagination at Scale and state its primary syntax or role.",
          "modelAnswer": "Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth."
        },
        {
          "marks": 5,
          "question": "Explain why Cursor Pagination vs Offset Pagination at Scale exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Unbounded `?limit=100000` lets a single API call exhaust DB memory—enforce strict server `Math.min(limit, 100)` caps. Example: `SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Cursor Pagination vs Offset Pagination at Scale` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Cursor Pagination vs Offset Pagination at Scale in one sentence?",
          "answer": "Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth."
        },
        {
          "question": "What common bug happens with Cursor Pagination vs Offset Pagination at Scale and how do you fix it?",
          "answer": "Page 500 scans thousands of skipped rows and shifts items when rows insert."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth.",
        "Why: Unbounded `?limit=100000` lets a single API call exhaust DB memory—enforce strict server `Math.min(limit, 100)` caps.",
        "Watch out: Page 500 scans thousands of skipped rows and shifts items when rows insert."
      ],
      "keySyntax": [
        "SELECT id, title, created_at FROM posts WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25;"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Cursor Pagination vs Offset Pagination at Scale.",
          "answer": "Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth."
        },
        {
          "prompt": "Fix this mistake: `SELECT * FROM logs LIMIT $1 OFFSET $2; -- deep offset + arbitrary client limit!`",
          "answer": "Use indexed keyset cursors `(created_at, id)` with capped page sizes."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Cursor Pagination vs Offset Pagination at Scale`?",
      "options": [
        "It can only be used inside Node.js and never in browsers.",
        "Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth.",
        "It is an obsolete presentational hack that works only in Quirks Mode.",
        "It bypasses browser parsing and server validation automatically."
      ],
      "correctIndex": 1,
      "explanation": "Correct: Cursor pagination passes an indexed opaque tuple `(created_at, id)` via `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 25`, achieving constant `O(log N)` performance at any depth. (Unbounded `?limit=100000` lets a single API call exhaust DB memory—enforce strict server `Math.min(limit, 100)` caps.)"
    }
  },
  {
    "id": "m25-l10",
    "moduleId": "m25",
    "order": 10,
    "title": "Idempotency Keys for Payments & State Mutations",
    "subject": "fullstack",
    "track": "track-c",
    "estimatedMinutes": 12,
    "priority": "Enrichment",
    "prerequisites": [
      "m25-l09"
    ],
    "bookRef": {
      "chapters": [
        54,
        55,
        63
      ],
      "pages": "352-358, 383-385"
    },
    "tags": [
      "fullstack",
      "idempotency"
    ],
    "modes": [
      "complete",
      "advanced"
    ],
    "introduction": "Mobile students on flaky Wi-Fi often tap Submit twice or clients retry timed-out POST requests—make state-changing POSTs idempotent cleanly!",
    "definition": "Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work.",
    "whyItExists": "Prevents duplicate orders, duplicate exam submissions, or double charges cleanly.",
    "syntax": {
      "code": "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion",
      "language": "javascript",
      "highlights": [
        "Idempotency Keys for Payments & State Mutations"
      ]
    },
    "lineByLine": [
      {
        "line": "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion",
        "explanation": "Documents syntax step 1 for Idempotency Keys for Payments & State Mutations."
      }
    ],
    "whenAndWhere": [
      "Use Idempotency Keys for Payments & State Mutations when implementing standard FULLSTACK structure or behavior cleanly.",
      "Apply whenever native browser semantics fit before reaching for custom workarounds."
    ],
    "whenNotToUse": [
      "Avoid misusing Idempotency Keys for Payments & State Mutations for unrelated presentational hacks or bypassing accessibility semantics.",
      "Never trust client-side markup/checks alone as a security boundary."
    ],
    "howItWorks": {
      "explanation": "During parsing and rendering, the browser interprets `Idempotency Keys for Payments & State Mutations` according to WHATWG/W3C/ECMAScript rules, building DOM/CSSOM nodes or executing lexical instructions in order.",
      "flowSteps": [
        "Parse source declaration",
        "Resolve context & constraints",
        "Apply DOM / Layout / Execution state",
        "Inspect result in DevTools"
      ]
    },
    "liveExample": {
      "html": "<p>Idempotent POST endpoints turn flaky mobile retries from duplicate bugs into safe replays.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion",
      "description": "Modify the code tabs to observe how `Idempotency Keys for Payments & State Mutations` renders and logs inside the isolated preview."
    },
    "comparison": {
      "leftTitle": "Idempotency Keys for Payments & State Mutations",
      "rightTitle": "Alternative Approach",
      "rows": [
        {
          "feature": "Semantic / Structural Role",
          "leftConcept": "Purpose-built Idempotency Keys for Payments & State Mutations",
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
        "wrongCode": "Processing credit deductions twice when network drops before client receives `200 OK`.",
        "whyItFails": "Client retries after timeout cannot tell whether server ran first attempt.",
        "correctedCode": "Require `Idempotency-Key` tied to `(uid, key)` inside the database transaction."
      }
    ],
    "guidedCoding": {
      "starterHtml": "<!-- Practice: Idempotency Keys for Payments & State Mutations -->\n<div id=\"app\">\n  \n</div>",
      "starterCss": "body { font-family: system-ui; padding: 16px; }",
      "starterJs": "",
      "steps": [
        {
          "stepNumber": 1,
          "instruction": "Implement the core markup/rules for Idempotency Keys for Payments & State Mutations inside the starter workspace.",
          "hints": [
            "Recall the core role of Idempotency Keys for Payments & State Mutations: Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work.",
            "Check the syntax key tokens: Idempotency Keys for Payments & State Mutations.",
            "Begin with: // Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion",
            "Full working snippet:\n// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Rendered output includes a valid target element for Idempotency Keys for Payments & State Mutations."
          },
          "solutionSnippet": "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion"
        },
        {
          "stepNumber": 2,
          "instruction": "Complete the refinement for Idempotency Keys for Payments & State Mutations and verify attributes, styles, or output.",
          "hints": [
            "Inspect whether required attributes, CSS rules, or JS return behavior match the goal.",
            "Avoid inline hacks when clean semantic markup or stylesheet declarations work.",
            "Compare your code line-by-line with the Live Example above.",
            "Reference working code:\n<p>Idempotent POST endpoints turn flaky mobile retries from duplicate bugs into safe replays.</p>"
          ],
          "assertion": {
            "kind": "dom-exists",
            "selector": "p",
            "description": "Structure or style constraint verified for Idempotency Keys for Payments & State Mutations."
          },
          "solutionSnippet": "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion"
        }
      ]
    },
    "independentPractice": {
      "prompt": "Build a clean mini-section from scratch demonstrating `Idempotency Keys for Payments & State Mutations` without copying external boilerplate.",
      "requirements": [
        "Validates cleanly for `Idempotency Keys for Payments & State Mutations` best practices",
        "Handles edge cases, responsive sizing, or invalid inputs gracefully",
        "Preserves semantic clarity and keyboard accessibility"
      ],
      "acceptanceCriteria": [
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Rendered output includes a valid target element for Idempotency Keys for Payments & State Mutations."
        },
        {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Structure or style constraint verified for Idempotency Keys for Payments & State Mutations."
        }
      ],
      "sampleSolution": {
        "html": "<p>Idempotent POST endpoints turn flaky mobile retries from duplicate bugs into safe replays.</p>",
        "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
        "js": "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion"
      }
    },
    "examQuestions": {
      "theory": [
        {
          "marks": 2,
          "question": "Define Idempotency Keys for Payments & State Mutations and state its primary syntax or role.",
          "modelAnswer": "Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work."
        },
        {
          "marks": 5,
          "question": "Explain why Idempotency Keys for Payments & State Mutations exists, when to apply it, and compare it against `alternatives` with an example.",
          "modelAnswer": "Prevents duplicate orders, duplicate exam submissions, or double charges cleanly. Example: `// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion`."
        }
      ],
      "practical": {
        "marks": 10,
        "prompt": "Write clean, accessible code applying `Idempotency Keys for Payments & State Mutations` in a university-style practical widget, then explain browser behavior and one security/accessibility consideration.",
        "rubric": [
          "Valid syntax & structure (4 marks)",
          "Semantic naming & accessibility/responsiveness (3 marks)",
          "Correct explanation of common pitfall & defense (3 marks)"
        ]
      },
      "viva": [
        {
          "question": "What is Idempotency Keys for Payments & State Mutations in one sentence?",
          "answer": "Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work."
        },
        {
          "question": "What common bug happens with Idempotency Keys for Payments & State Mutations and how do you fix it?",
          "answer": "Client retries after timeout cannot tell whether server ran first attempt."
        }
      ]
    },
    "revision": {
      "summaryBullets": [
        "Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work.",
        "Why: Prevents duplicate orders, duplicate exam submissions, or double charges cleanly.",
        "Watch out: Client retries after timeout cannot tell whether server ran first attempt."
      ],
      "keySyntax": [
        "// Server saves { actorUid, idempotencyKey, statusCode, body } atomically on first completion"
      ],
      "recallPrompts": [
        {
          "prompt": "State the purpose of Idempotency Keys for Payments & State Mutations.",
          "answer": "Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work."
        },
        {
          "prompt": "Fix this mistake: `Processing credit deductions twice when network drops before client receives `200 OK`.`",
          "answer": "Require `Idempotency-Key` tied to `(uid, key)` inside the database transaction."
        }
      ]
    },
    "masteryCheck": {
      "question": "Which statement accurately describes `Idempotency Keys for Payments & State Mutations`?",
      "options": [
        "It bypasses browser parsing and server validation automatically.",
        "It can only be used inside Node.js and never in browsers.",
        "Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work.",
        "It is an obsolete presentational hack that works only in Quirks Mode."
      ],
      "correctIndex": 2,
      "explanation": "Correct: Clients send a unique `Idempotency-Key: <uuid>` header; the server stores `(actor_uid, key)` -> cached response inside a unique transaction so retried POSTs return the original result without duplicating work. (Prevents duplicate orders, duplicate exam submissions, or double charges cleanly.)"
    },
    "labId": "lab-rest-contract"
  }
];
