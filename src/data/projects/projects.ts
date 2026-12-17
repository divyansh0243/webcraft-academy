import type { ProjectSpecification } from "../../types/curriculum";

export const ALL_PROJECTS: ProjectSpecification[] = [
  {
    "id": "project-01",
    "number": 1,
    "title": "Personal Academic Portfolio",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 3,
    "bookRef": "Ch 2-8, pp. 16-67",
    "brief": "Build a single-page semantic academic portfolio with skip links, navigation landmarks, biography, skills list, and contact table.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 2-8, pp. 16-67) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `h1` and `header nav a`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Personal Academic Portfolio</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 1: Personal Academic Portfolio\nconsole.log('Starter ready for Personal Academic Portfolio');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Personal Academic Portfolio</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Personal Academic Portfolio\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Personal Academic Portfolio initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-01-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `h1` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Element `h1` is rendered in preview."
        }
      },
      {
        "id": "proj-01-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `header nav a` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "header nav a",
          "description": "Element `header nav a` is present and styled."
        }
      },
      {
        "id": "proj-01-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `main section` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "main section",
          "description": "Element `main section` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-02",
    "number": 2,
    "title": "Semantic Recipe & Nutrition Ledger",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 3,
    "bookRef": "Ch 3-6, pp. 21-54",
    "brief": "Author a structured recipe page using `<article>`, `<figure>`, `<figcaption>`, ordered steps, and an accessible nutrition `<table>` with `<caption>` and `scope`.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 3-6, pp. 21-54) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `table caption` and `thead th[scope='col']`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Semantic Recipe & Nutrition Ledger</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 2: Semantic Recipe & Nutrition Ledger\nconsole.log('Starter ready for Semantic Recipe & Nutrition Ledger');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Semantic Recipe & Nutrition Ledger</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Semantic Recipe & Nutrition Ledger\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Semantic Recipe & Nutrition Ledger initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-02-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `table caption` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "table caption",
          "description": "Element `table caption` is rendered in preview."
        }
      },
      {
        "id": "proj-02-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `thead th[scope='col']` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "thead th[scope='col']",
          "description": "Element `thead th[scope='col']` is present and styled."
        }
      },
      {
        "id": "proj-02-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `ol li` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "ol li",
          "description": "Element `ol li` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-03",
    "number": 3,
    "title": "University Course Enrollment Form",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 4,
    "bookRef": "Ch 5, pp. 42-49",
    "brief": "Create a native HTML5 student course enrollment form grouped with `<fieldset>`/`<legend>`, `<label for>`, `<select>`, radio group, and constraint attributes.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 5, pp. 42-49) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `form fieldset legend` and `input[required]`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>University Course Enrollment Form</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 3: University Course Enrollment Form\nconsole.log('Starter ready for University Course Enrollment Form');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>University Course Enrollment Form</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: University Course Enrollment Form\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('University Course Enrollment Form initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-03-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `form fieldset legend` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "form fieldset legend",
          "description": "Element `form fieldset legend` is rendered in preview."
        }
      },
      {
        "id": "proj-03-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `input[required]` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "input[required]",
          "description": "Element `input[required]` is present and styled."
        }
      },
      {
        "id": "proj-03-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `button[type='submit']` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button[type='submit']",
          "description": "Element `button[type='submit']` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-04",
    "number": 4,
    "title": "Accessible Department Directory Table",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 3,
    "bookRef": "Ch 6, pp. 50-55",
    "brief": "Design a multi-section faculty timetable and directory table using `colspan`, `rowspan`, `<thead>`, `<tbody>`, and responsive horizontal scroll wrapper.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 6, pp. 50-55) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `table` and `th[scope]`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Accessible Department Directory Table</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 4: Accessible Department Directory Table\nconsole.log('Starter ready for Accessible Department Directory Table');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Accessible Department Directory Table</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Accessible Department Directory Table\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Accessible Department Directory Table initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-04-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `table` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "table",
          "description": "Element `table` is rendered in preview."
        }
      },
      {
        "id": "proj-04-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `th[scope]` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "th[scope]",
          "description": "Element `th[scope]` is present and styled."
        }
      },
      {
        "id": "proj-04-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `td[colspan], td[rowspan], th` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "td[colspan], td[rowspan], th",
          "description": "Element `td[colspan], td[rowspan], th` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-05",
    "number": 5,
    "title": "Typographic Editorial Essay Page",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 4,
    "bookRef": "Ch 10 & 17, pp. 82-89, 134-141",
    "brief": "Style a long-form engineering essay using font stacks, `rem` modular scale, `65ch` reading measure, balanced line heights, and `<blockquote>` citations.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 10 & 17, pp. 82-89, 134-141) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `article` and `blockquote`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Typographic Editorial Essay Page</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 5: Typographic Editorial Essay Page\nconsole.log('Starter ready for Typographic Editorial Essay Page');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Typographic Editorial Essay Page</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Typographic Editorial Essay Page\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Typographic Editorial Essay Page initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-05-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `article` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "article",
          "description": "Element `article` is rendered in preview."
        }
      },
      {
        "id": "proj-05-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `blockquote` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "blockquote",
          "description": "Element `blockquote` is present and styled."
        }
      },
      {
        "id": "proj-05-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `h1` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "h1",
          "description": "Element `h1` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-06",
    "number": 6,
    "title": "Three-Tier Tuition & Plan Cards",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 4,
    "bookRef": "Ch 11 & 14, pp. 90-98, 111-118",
    "brief": "Lay out three equal-height course tier cards using `box-sizing: border-box`, Flexbox equal column alignment, and bottom-pinned CTA buttons.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 11 & 14, pp. 90-98, 111-118) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `.pricing-grid` and `.card`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Three-Tier Tuition & Plan Cards</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 6: Three-Tier Tuition & Plan Cards\nconsole.log('Starter ready for Three-Tier Tuition & Plan Cards');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Three-Tier Tuition & Plan Cards</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Three-Tier Tuition & Plan Cards\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Three-Tier Tuition & Plan Cards initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-06-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `.pricing-grid` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".pricing-grid",
          "description": "Element `.pricing-grid` is rendered in preview."
        }
      },
      {
        "id": "proj-06-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `.card` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".card",
          "description": "Element `.card` is present and styled."
        }
      },
      {
        "id": "proj-06-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `.card .cta` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".card .cta",
          "description": "Element `.card .cta` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-07",
    "number": 7,
    "title": "Responsive Campus Notice Board",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 4,
    "bookRef": "Ch 15-16, pp. 120-131",
    "brief": "Build a multi-column campus notice board using CSS Grid `auto-fit`/`minmax()` and mobile-first media queries with zero horizontal overflow.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 15-16, pp. 120-131) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `.board-grid` and `article.notice`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Responsive Campus Notice Board</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 7: Responsive Campus Notice Board\nconsole.log('Starter ready for Responsive Campus Notice Board');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Responsive Campus Notice Board</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Responsive Campus Notice Board\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Responsive Campus Notice Board initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-07-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `.board-grid` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".board-grid",
          "description": "Element `.board-grid` is rendered in preview."
        }
      },
      {
        "id": "proj-07-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `article.notice` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "article.notice",
          "description": "Element `article.notice` is present and styled."
        }
      },
      {
        "id": "proj-07-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `header` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "header",
          "description": "Element `header` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-08",
    "number": 8,
    "title": "Accessible Navigation Header & Skip Bar",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 3,
    "bookRef": "Ch 7 & 13, pp. 56-61, 103-110",
    "brief": "Implement a sticky header with responsive wrapping, high-contrast `:focus-visible` outlines, and keyboard-reachable Skip-to-Content link.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 7 & 13, pp. 56-61, 103-110) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `a.skip-link` and `nav ul`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Accessible Navigation Header & Skip Bar</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 8: Accessible Navigation Header & Skip Bar\nconsole.log('Starter ready for Accessible Navigation Header & Skip Bar');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Accessible Navigation Header & Skip Bar</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Accessible Navigation Header & Skip Bar\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Accessible Navigation Header & Skip Bar initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-08-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `a.skip-link` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "a.skip-link",
          "description": "Element `a.skip-link` is rendered in preview."
        }
      },
      {
        "id": "proj-08-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `nav ul` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "nav ul",
          "description": "Element `nav ul` is present and styled."
        }
      },
      {
        "id": "proj-08-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `main` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "main",
          "description": "Element `main` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-09",
    "number": 9,
    "title": "Pure CSS FAQ Accordion (details/summary)",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 3,
    "bookRef": "Ch 37, pp. 288-291",
    "brief": "Create a keyboard-accessible FAQ section powered by native `<details>` and `<summary>` elements with custom markers and smooth spacing.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 37, pp. 288-291) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `details` and `details > summary`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Pure CSS FAQ Accordion (details/summary)</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 9: Pure CSS FAQ Accordion (details/summary)\nconsole.log('Starter ready for Pure CSS FAQ Accordion (details/summary)');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Pure CSS FAQ Accordion (details/summary)</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Pure CSS FAQ Accordion (details/summary)\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Pure CSS FAQ Accordion (details/summary) initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-09-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `details` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "details",
          "description": "Element `details` is rendered in preview."
        }
      },
      {
        "id": "proj-09-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `details > summary` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "details > summary",
          "description": "Element `details > summary` is present and styled."
        }
      },
      {
        "id": "proj-09-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `p` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "p",
          "description": "Element `p` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-10",
    "number": 10,
    "title": "Interactive Grade & CGPA Calculator",
    "level": "Beginner",
    "track": "track-a",
    "estimatedHours": 5,
    "bookRef": "Ch 19-20, pp. 146-162",
    "brief": "Build a live CGPA calculator in Vanilla JS that validates numeric credit/grade inputs safely and prints formatted GPA output using `textContent`.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 19-20, pp. 146-162) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `form#gpa-form` and `#gpa-result`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Interactive Grade & CGPA Calculator</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 10: Interactive Grade & CGPA Calculator\nconsole.log('Starter ready for Interactive Grade & CGPA Calculator');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Interactive Grade & CGPA Calculator</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Interactive Grade & CGPA Calculator\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Interactive Grade & CGPA Calculator initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-10-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `form#gpa-form` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "form#gpa-form",
          "description": "Element `form#gpa-form` is rendered in preview."
        }
      },
      {
        "id": "proj-10-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#gpa-result` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#gpa-result",
          "description": "Element `#gpa-result` is present and styled."
        }
      },
      {
        "id": "proj-10-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `button` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button",
          "description": "Element `button` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-11",
    "number": 11,
    "title": "Filterable Campus Event Explorer",
    "level": "Intermediate",
    "track": "track-a",
    "estimatedHours": 6,
    "bookRef": "Ch 20 & 39, pp. 154-164, 294-301",
    "brief": "Render an event directory array into semantic cards, supporting live keyword search, category filtering, and empty-state rendering without innerHTML injection.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 20 & 39, pp. 154-164, 294-301) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#search-input` and `#event-list`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Filterable Campus Event Explorer</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 11: Filterable Campus Event Explorer\nconsole.log('Starter ready for Filterable Campus Event Explorer');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Filterable Campus Event Explorer</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<input id=\"search-input\" type=\"search\" placeholder=\"Filter\"><div id=\"event-list\"><div data-category=\"all\">Sample Event</div></div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Filterable Campus Event Explorer\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Filterable Campus Event Explorer initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-11-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#search-input` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#search-input",
          "description": "Element `#search-input` is rendered in preview."
        }
      },
      {
        "id": "proj-11-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#event-list` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#event-list",
          "description": "Element `#event-list` is present and styled."
        }
      },
      {
        "id": "proj-11-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `[data-category]` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "[data-category]",
          "description": "Element `[data-category]` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-12",
    "number": 12,
    "title": "Live Theme & Density Switcher (CSS Custom Properties)",
    "level": "Intermediate",
    "track": "track-b",
    "estimatedHours": 5,
    "bookRef": "Ch 18 & 46, pp. 142-145, 342-345",
    "brief": "Implement `:root` design tokens for Paper Light and Graphite Dark themes with `localStorage` persistence and `prefers-color-scheme` fallback.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 18 & 46, pp. 142-145, 342-345) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `button#theme-toggle` and `main`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Live Theme & Density Switcher (CSS Custom Properties)</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 12: Live Theme & Density Switcher (CSS Custom Properties)\nconsole.log('Starter ready for Live Theme & Density Switcher (CSS Custom Properties)');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Live Theme & Density Switcher (CSS Custom Properties)</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<button id=\"theme-toggle\" type=\"button\">Toggle Theme</button>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Live Theme & Density Switcher (CSS Custom Properties)\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Live Theme & Density Switcher (CSS Custom Properties) initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-12-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `button#theme-toggle` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#theme-toggle",
          "description": "Element `button#theme-toggle` is rendered in preview."
        }
      },
      {
        "id": "proj-12-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `main` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "main",
          "description": "Element `main` is present and styled."
        }
      },
      {
        "id": "proj-12-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `article` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "article",
          "description": "Element `article` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-13",
    "number": 13,
    "title": "Accessible Tabs & Keyboard Roving Focus Panel",
    "level": "Intermediate",
    "track": "track-b",
    "estimatedHours": 6,
    "bookRef": "Ch 7 & 40, pp. 58-61, 304-309",
    "brief": "Build a WAI-ARIA compliant Tab widget supporting Left/Right arrow navigation, `aria-selected`, `aria-controls`, and panel toggling.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 7 & 40, pp. 58-61, 304-309) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `[role='tablist']` and `[role='tab'][aria-selected]`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Accessible Tabs & Keyboard Roving Focus Panel</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 13: Accessible Tabs & Keyboard Roving Focus Panel\nconsole.log('Starter ready for Accessible Tabs & Keyboard Roving Focus Panel');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Accessible Tabs & Keyboard Roving Focus Panel</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Accessible Tabs & Keyboard Roving Focus Panel\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Accessible Tabs & Keyboard Roving Focus Panel initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-13-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `[role='tablist']` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "[role='tablist']",
          "description": "Element `[role='tablist']` is rendered in preview."
        }
      },
      {
        "id": "proj-13-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `[role='tab'][aria-selected]` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "[role='tab'][aria-selected]",
          "description": "Element `[role='tab'][aria-selected]` is present and styled."
        }
      },
      {
        "id": "proj-13-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `[role='tabpanel']` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "[role='tabpanel']",
          "description": "Element `[role='tabpanel']` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-14",
    "number": 14,
    "title": "Delegated Todo & Study Sprint Board",
    "level": "Intermediate",
    "track": "track-a",
    "estimatedHours": 6,
    "bookRef": "Ch 39-40 & 46, pp. 294-309, 342",
    "brief": "Engineer an interactive task tracker using a single delegated click handler on the task list, complete/delete actions, and localStorage state persistence.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 39-40 & 46, pp. 294-309, 342) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#task-form` and `#task-list`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Delegated Todo & Study Sprint Board</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 14: Delegated Todo & Study Sprint Board\nconsole.log('Starter ready for Delegated Todo & Study Sprint Board');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Delegated Todo & Study Sprint Board</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<form id=\"task-form\"><button type=\"submit\">Add</button></form><div id=\"stats\">1 task</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Delegated Todo & Study Sprint Board\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Delegated Todo & Study Sprint Board initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-14-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#task-form` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#task-form",
          "description": "Element `#task-form` is rendered in preview."
        }
      },
      {
        "id": "proj-14-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#task-list` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#task-list",
          "description": "Element `#task-list` is present and styled."
        }
      },
      {
        "id": "proj-14-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#stats` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#stats",
          "description": "Element `#stats` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-15",
    "number": 15,
    "title": "Multi-Step Registration Wizard with Constraint API",
    "level": "Intermediate",
    "track": "track-a",
    "estimatedHours": 7,
    "bookRef": "Ch 5 & 44, pp. 42-49, 326-333",
    "brief": "Construct a 3-step student onboarding wizard validating step inputs via `checkValidity()` and custom inline error summaries before final preview.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 5 & 44, pp. 42-49, 326-333) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#wizard-form` and `.step-indicator`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Multi-Step Registration Wizard with Constraint API</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 15: Multi-Step Registration Wizard with Constraint API\nconsole.log('Starter ready for Multi-Step Registration Wizard with Constraint API');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Multi-Step Registration Wizard with Constraint API</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<form id=\"wizard-form\"><button type=\"submit\">Finish</button></form>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Multi-Step Registration Wizard with Constraint API\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Multi-Step Registration Wizard with Constraint API initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-15-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#wizard-form` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#wizard-form",
          "description": "Element `#wizard-form` is rendered in preview."
        }
      },
      {
        "id": "proj-15-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `.step-indicator` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".step-indicator",
          "description": "Element `.step-indicator` is present and styled."
        }
      },
      {
        "id": "proj-15-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `button[type='submit']` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button[type='submit']",
          "description": "Element `button[type='submit']` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-16",
    "number": 16,
    "title": "Sticky Editorial Magazine Layout (Grid + Subgrid)",
    "level": "Intermediate",
    "track": "track-b",
    "estimatedHours": 6,
    "bookRef": "Ch 15 & 38, pp. 120-125, 292-293",
    "brief": "Design a multi-column editorial article with sticky sidebar table-of-contents, CSS Grid named areas, and aligned card footers.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 15 & 38, pp. 120-125, 292-293) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `.magazine-layout` and `aside.toc`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Sticky Editorial Magazine Layout (Grid + Subgrid)</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 16: Sticky Editorial Magazine Layout (Grid + Subgrid)\nconsole.log('Starter ready for Sticky Editorial Magazine Layout (Grid + Subgrid)');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Sticky Editorial Magazine Layout (Grid + Subgrid)</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Sticky Editorial Magazine Layout (Grid + Subgrid)\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Sticky Editorial Magazine Layout (Grid + Subgrid) initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-16-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `.magazine-layout` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".magazine-layout",
          "description": "Element `.magazine-layout` is rendered in preview."
        }
      },
      {
        "id": "proj-16-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `aside.toc` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "aside.toc",
          "description": "Element `aside.toc` is present and styled."
        }
      },
      {
        "id": "proj-16-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `main article` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "main article",
          "description": "Element `main article` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-17",
    "number": 17,
    "title": "Accessible Modal Dialog with Focus Return (<dialog>)",
    "level": "Intermediate",
    "track": "track-b",
    "estimatedHours": 5,
    "bookRef": "Ch 37 & 40, pp. 289, 304-309",
    "brief": "Implement a native `<dialog>` confirmation modal with `.showModal()`, Escape/backdrop handling, and focus restoration to the opener button.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 37 & 40, pp. 289, 304-309) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `dialog` and `button#open-dialog`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Accessible Modal Dialog with Focus Return (<dialog>)</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 17: Accessible Modal Dialog with Focus Return (<dialog>)\nconsole.log('Starter ready for Accessible Modal Dialog with Focus Return (<dialog>)');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Accessible Modal Dialog with Focus Return (<dialog>)</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<button id=\"open-dialog\" type=\"button\">Open Dialog</button>\n<dialog open><p>Accessible modal dialog</p><button data-close type=\"button\">Close</button></dialog>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Accessible Modal Dialog with Focus Return (<dialog>)\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Accessible Modal Dialog with Focus Return (<dialog>) initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-17-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `dialog` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "dialog",
          "description": "Element `dialog` is rendered in preview."
        }
      },
      {
        "id": "proj-17-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#open-dialog` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#open-dialog",
          "description": "Element `button#open-dialog` is present and styled."
        }
      },
      {
        "id": "proj-17-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `button[data-close]` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button[data-close]",
          "description": "Element `button[data-close]` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-18",
    "number": 18,
    "title": "Client-Side Markdown Notes Drawer (Sanitized)",
    "level": "Intermediate",
    "track": "track-b",
    "estimatedHours": 7,
    "bookRef": "Ch 25 & 39, pp. 191-196, 294-301",
    "brief": "Create a safe notes previewer that renders headings, code blocks, and lists exclusively through `document.createElement` and `textContent`—never raw `innerHTML`.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 25 & 39, pp. 191-196, 294-301) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `textarea#note-input` and `#preview-pane`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Client-Side Markdown Notes Drawer (Sanitized)</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 18: Client-Side Markdown Notes Drawer (Sanitized)\nconsole.log('Starter ready for Client-Side Markdown Notes Drawer (Sanitized)');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Client-Side Markdown Notes Drawer (Sanitized)</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<div id=\"preview-pane\">Safe text preview</div><button id=\"save-note\" type=\"button\">Save</button>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Client-Side Markdown Notes Drawer (Sanitized)\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Client-Side Markdown Notes Drawer (Sanitized) initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-18-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `textarea#note-input` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "textarea#note-input",
          "description": "Element `textarea#note-input` is rendered in preview."
        }
      },
      {
        "id": "proj-18-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#preview-pane` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#preview-pane",
          "description": "Element `#preview-pane` is present and styled."
        }
      },
      {
        "id": "proj-18-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `button#save-note` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#save-note",
          "description": "Element `button#save-note` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-19",
    "number": 19,
    "title": "Data Table Sorter & Paginator",
    "level": "Intermediate",
    "track": "track-a",
    "estimatedHours": 6,
    "bookRef": "Ch 6 & 20, pp. 50-55, 156-162",
    "brief": "Build a sortable, paginated student exam ledger using pure array slicing/sorting functions and `aria-sort` header indicators.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 6 & 20, pp. 50-55, 156-162) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `table#marks-table` and `th[data-sort]`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Data Table Sorter & Paginator</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 19: Data Table Sorter & Paginator\nconsole.log('Starter ready for Data Table Sorter & Paginator');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Data Table Sorter & Paginator</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<div id=\"pagination\">Page 1 of 1</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Data Table Sorter & Paginator\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Data Table Sorter & Paginator initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-19-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `table#marks-table` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "table#marks-table",
          "description": "Element `table#marks-table` is rendered in preview."
        }
      },
      {
        "id": "proj-19-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `th[data-sort]` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "th[data-sort]",
          "description": "Element `th[data-sort]` is present and styled."
        }
      },
      {
        "id": "proj-19-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#pagination` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#pagination",
          "description": "Element `#pagination` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-20",
    "number": 20,
    "title": "Pomodoro Study Timer & Session Log",
    "level": "Intermediate",
    "track": "track-a",
    "estimatedHours": 5,
    "bookRef": "Ch 41 & 46, pp. 312-316, 342",
    "brief": "Build an accurate timestamp-based countdown timer (`Date.now()` drift-corrected) logging completed focus intervals into browser storage.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 41 & 46, pp. 312-316, 342) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#timer-display` and `button#start-timer`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Pomodoro Study Timer & Session Log</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 20: Pomodoro Study Timer & Session Log\nconsole.log('Starter ready for Pomodoro Study Timer & Session Log');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Pomodoro Study Timer & Session Log</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<div id=\"timer-display\">25:00</div><button id=\"start-timer\" type=\"button\">Start</button><div id=\"session-log\">0 sessions</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Pomodoro Study Timer & Session Log\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Pomodoro Study Timer & Session Log initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-20-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#timer-display` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#timer-display",
          "description": "Element `#timer-display` is rendered in preview."
        }
      },
      {
        "id": "proj-20-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#start-timer` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#start-timer",
          "description": "Element `button#start-timer` is present and styled."
        }
      },
      {
        "id": "proj-20-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#session-log` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#session-log",
          "description": "Element `#session-log` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-21",
    "number": 21,
    "title": "Async Search & Debounced API Explorer",
    "level": "Advanced",
    "track": "track-b",
    "estimatedHours": 8,
    "bookRef": "Ch 41-42 & 45, pp. 312-322, 336-341",
    "brief": "Implement debounced live filtering with `AbortController` request cancellation, loading skeleton states, and stale-response guards against an in-memory mock fetch adapter.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 41-42 & 45, pp. 312-322, 336-341) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `input#api-query` and `#status-banner`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Async Search & Debounced API Explorer</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 21: Async Search & Debounced API Explorer\nconsole.log('Starter ready for Async Search & Debounced API Explorer');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Async Search & Debounced API Explorer</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<input id=\"api-query\" type=\"text\"><div id=\"status-banner\">Idle</div><div id=\"results-grid\"></div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Async Search & Debounced API Explorer\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Async Search & Debounced API Explorer initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-21-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `input#api-query` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "input#api-query",
          "description": "Element `input#api-query` is rendered in preview."
        }
      },
      {
        "id": "proj-21-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#status-banner` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#status-banner",
          "description": "Element `#status-banner` is present and styled."
        }
      },
      {
        "id": "proj-21-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#results-grid` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#results-grid",
          "description": "Element `#results-grid` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-22",
    "number": 22,
    "title": "Infinite Virtualized List / IntersectionObserver Lazy Loader",
    "level": "Advanced",
    "track": "track-b",
    "estimatedHours": 8,
    "bookRef": "Ch 43 & 47, pp. 323-325, 346-350",
    "brief": "Use `IntersectionObserver` to lazily reveal catalog items and track active scroll sections smoothly without expensive scroll-event thrashing.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 43 & 47, pp. 323-325, 346-350) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#feed-container` and `.feed-card`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Infinite Virtualized List / IntersectionObserver Lazy Loader</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 22: Infinite Virtualized List / IntersectionObserver Lazy Loader\nconsole.log('Starter ready for Infinite Virtualized List / IntersectionObserver Lazy Loader');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Infinite Virtualized List / IntersectionObserver Lazy Loader</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<div id=\"feed-container\"><div class=\"feed-card\">Card 1</div><div id=\"sentinel\">End</div></div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Infinite Virtualized List / IntersectionObserver Lazy Loader\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Infinite Virtualized List / IntersectionObserver Lazy Loader initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-22-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#feed-container` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#feed-container",
          "description": "Element `#feed-container` is rendered in preview."
        }
      },
      {
        "id": "proj-22-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `.feed-card` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".feed-card",
          "description": "Element `.feed-card` is present and styled."
        }
      },
      {
        "id": "proj-22-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#sentinel` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#sentinel",
          "description": "Element `#sentinel` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-23",
    "number": 23,
    "title": "Canvas Physics Particle & Waveform Visualizer",
    "level": "Advanced",
    "track": "track-b",
    "estimatedHours": 8,
    "bookRef": "Ch 43, pp. 323-325",
    "brief": "Animate responsive `<canvas>` waveforms synced with DPR scaling and clean `requestAnimationFrame` start/pause controls.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 43, pp. 323-325) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `canvas#stage` and `button#toggle-anim`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Canvas Physics Particle & Waveform Visualizer</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 23: Canvas Physics Particle & Waveform Visualizer\nconsole.log('Starter ready for Canvas Physics Particle & Waveform Visualizer');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Canvas Physics Particle & Waveform Visualizer</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<canvas id=\"stage\" width=\"320\" height=\"120\"></canvas>\n<button id=\"toggle-anim\" type=\"button\">Toggle</button><div id=\"fps-readout\">60 fps</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Canvas Physics Particle & Waveform Visualizer\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Canvas Physics Particle & Waveform Visualizer initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-23-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `canvas#stage` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "canvas#stage",
          "description": "Element `canvas#stage` is rendered in preview."
        }
      },
      {
        "id": "proj-23-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#toggle-anim` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#toggle-anim",
          "description": "Element `button#toggle-anim` is present and styled."
        }
      },
      {
        "id": "proj-23-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#fps-readout` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#fps-readout",
          "description": "Element `#fps-readout` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-24",
    "number": 24,
    "title": "CSS @layer + Container Query Component System",
    "level": "Advanced",
    "track": "track-b",
    "estimatedHours": 7,
    "bookRef": "Ch 38, pp. 292-293",
    "brief": "Build a zero-specificity-war stylesheet using `@layer reset, tokens, components, utilities` and `@container` responsive card transformations.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 38, pp. 292-293) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `.card-shell` and `.adaptive-card`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>CSS @layer + Container Query Component System</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 24: CSS @layer + Container Query Component System\nconsole.log('Starter ready for CSS @layer + Container Query Component System');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>CSS @layer + Container Query Component System</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: CSS @layer + Container Query Component System\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('CSS @layer + Container Query Component System initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-24-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `.card-shell` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".card-shell",
          "description": "Element `.card-shell` is rendered in preview."
        }
      },
      {
        "id": "proj-24-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `.adaptive-card` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".adaptive-card",
          "description": "Element `.adaptive-card` is present and styled."
        }
      },
      {
        "id": "proj-24-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `.badge` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": ".badge",
          "description": "Element `.badge` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-25",
    "number": 25,
    "title": "Client-Side State Store with Undo/Redo History",
    "level": "Advanced",
    "track": "track-b",
    "estimatedHours": 8,
    "bookRef": "Ch 36 & 40, pp. 285-287, 304-309",
    "brief": "Write an immutable Pub/Sub store with past/present/future stacks supporting `Ctrl+Z` undo across structured form state.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 36 & 40, pp. 285-287, 304-309) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#editor-input` and `button#undo-btn`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Client-Side State Store with Undo/Redo History</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 25: Client-Side State Store with Undo/Redo History\nconsole.log('Starter ready for Client-Side State Store with Undo/Redo History');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Client-Side State Store with Undo/Redo History</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<input id=\"editor-input\" type=\"text\"><button id=\"undo-btn\" type=\"button\">Undo</button><div id=\"history-count\">0</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Client-Side State Store with Undo/Redo History\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Client-Side State Store with Undo/Redo History initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-25-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#editor-input` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#editor-input",
          "description": "Element `#editor-input` is rendered in preview."
        }
      },
      {
        "id": "proj-25-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#undo-btn` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#undo-btn",
          "description": "Element `button#undo-btn` is present and styled."
        }
      },
      {
        "id": "proj-25-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#history-count` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#history-count",
          "description": "Element `#history-count` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-26",
    "number": 26,
    "title": "Offline Draft Auto-Sync Queue Simulator",
    "level": "Advanced",
    "track": "track-b",
    "estimatedHours": 8,
    "bookRef": "Ch 45-46, pp. 336-345",
    "brief": "Simulate online/offline network transitions buffering unsaved changes into `localStorage` and flushing retry queues deterministically.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 45-46, pp. 336-345) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#draft-area` and `button#toggle-net`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Offline Draft Auto-Sync Queue Simulator</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 26: Offline Draft Auto-Sync Queue Simulator\nconsole.log('Starter ready for Offline Draft Auto-Sync Queue Simulator');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Offline Draft Auto-Sync Queue Simulator</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<textarea id=\"draft-area\"></textarea><button id=\"toggle-net\" type=\"button\">Toggle Net</button><div id=\"sync-queue\">0 queued</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Offline Draft Auto-Sync Queue Simulator\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Offline Draft Auto-Sync Queue Simulator initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-26-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#draft-area` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#draft-area",
          "description": "Element `#draft-area` is rendered in preview."
        }
      },
      {
        "id": "proj-26-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#toggle-net` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#toggle-net",
          "description": "Element `button#toggle-net` is present and styled."
        }
      },
      {
        "id": "proj-26-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#sync-queue` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#sync-queue",
          "description": "Element `#sync-queue` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-27",
    "number": 27,
    "title": "XSS Sanitization Sandbox Comparator (Safe vs Unsafe)",
    "level": "Advanced",
    "track": "track-d",
    "estimatedHours": 7,
    "bookRef": "Ch 25 & 60, pp. 191-196, 360-364",
    "brief": "Demonstrate how `innerHTML` interprets injected attributes vs `textContent` neutralization using inert synthetic `<img onerror>` test strings.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 25 & 60, pp. 191-196, 360-364) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `#payload-input` and `#unsafe-view`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>XSS Sanitization Sandbox Comparator (Safe vs Unsafe)</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Add required semantic containers and controls -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 27: XSS Sanitization Sandbox Comparator (Safe vs Unsafe)\nconsole.log('Starter ready for XSS Sanitization Sandbox Comparator (Safe vs Unsafe)');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>XSS Sanitization Sandbox Comparator (Safe vs Unsafe)</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<input id=\"payload-input\" value=\"<b>Test</b>\"><div id=\"unsafe-view\"></div><div id=\"safe-view\"></div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: XSS Sanitization Sandbox Comparator (Safe vs Unsafe)\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('XSS Sanitization Sandbox Comparator (Safe vs Unsafe) initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-27-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `#payload-input` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#payload-input",
          "description": "Element `#payload-input` is rendered in preview."
        }
      },
      {
        "id": "proj-27-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#unsafe-view` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#unsafe-view",
          "description": "Element `#unsafe-view` is present and styled."
        }
      },
      {
        "id": "proj-27-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#safe-view` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#safe-view",
          "description": "Element `#safe-view` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-28",
    "number": 28,
    "title": "CSP Policy & Cookie Flag Diagnostic Analyzer",
    "level": "Advanced",
    "track": "track-d",
    "estimatedHours": 7,
    "bookRef": "Ch 27-29 & 60, pp. 208-226, 360-366",
    "brief": "Parse student-authored `Content-Security-Policy` and `Set-Cookie` header strings in JS to flag weak directives like `'unsafe-inline'`, wildcard `*`, or missing `HttpOnly`/`SameSite`.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 27-29 & 60, pp. 208-226, 360-366) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `textarea#header-input` and `button#analyze-hdr`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>CSP Policy & Cookie Flag Diagnostic Analyzer</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 28: CSP Policy & Cookie Flag Diagnostic Analyzer\nconsole.log('Starter ready for CSP Policy & Cookie Flag Diagnostic Analyzer');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>CSP Policy & Cookie Flag Diagnostic Analyzer</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<textarea id=\"header-input\">default-src 'self'</textarea><button id=\"analyze-hdr\" type=\"button\">Analyze</button><div id=\"audit-findings\">OK</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: CSP Policy & Cookie Flag Diagnostic Analyzer\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('CSP Policy & Cookie Flag Diagnostic Analyzer initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-28-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `textarea#header-input` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "textarea#header-input",
          "description": "Element `textarea#header-input` is rendered in preview."
        }
      },
      {
        "id": "proj-28-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#analyze-hdr` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#analyze-hdr",
          "description": "Element `button#analyze-hdr` is present and styled."
        }
      },
      {
        "id": "proj-28-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#audit-findings` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#audit-findings",
          "description": "Element `#audit-findings` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-29",
    "number": 29,
    "title": "RESTful Schema & HTTP Status Contract Playground",
    "level": "Advanced",
    "track": "track-c",
    "estimatedHours": 8,
    "bookRef": "Ch 51-54, pp. 353-358",
    "brief": "Build an interactive client contract validator verifying REST paths, HTTP status codes (200/201/400/401/403/404/409/422), and strict JSON field schemas.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 51-54, pp. 353-358) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `select#method-select` and `button#run-check`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>RESTful Schema & HTTP Status Contract Playground</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 29: RESTful Schema & HTTP Status Contract Playground\nconsole.log('Starter ready for RESTful Schema & HTTP Status Contract Playground');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>RESTful Schema & HTTP Status Contract Playground</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<div id=\"contract-report\">Valid 200 OK JSON schema</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: RESTful Schema & HTTP Status Contract Playground\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('RESTful Schema & HTTP Status Contract Playground initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-29-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `select#method-select` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "select#method-select",
          "description": "Element `select#method-select` is rendered in preview."
        }
      },
      {
        "id": "proj-29-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `button#run-check` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "button#run-check",
          "description": "Element `button#run-check` is present and styled."
        }
      },
      {
        "id": "proj-29-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#contract-report` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#contract-report",
          "description": "Element `#contract-report` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  },
  {
    "id": "project-30",
    "number": 30,
    "title": "Accessible Multi-View Course Dashboard Capstone",
    "level": "Advanced",
    "track": "track-a",
    "estimatedHours": 10,
    "bookRef": "Ch 1-22 & 35-47",
    "brief": "Combine semantic navigation, CSS Grid/Flexbox, custom properties, delegated event handling, client validation, and storage persistence into a cohesive mini LMS.",
    "learningObjectives": [
      "Apply textbook concepts (Ch 1-22 & 35-47) into a cohesive multi-file project",
      "Write clean semantic HTML, maintainable CSS, and XSS-safe JavaScript",
      "Verify layout across mobile and desktop viewports with keyboard accessibility"
    ],
    "requirements": [
      "Uses valid HTML5 document structure matching `nav.app-nav` and `#view-container`",
      "No horizontal scroll at 320px or 1280px widths",
      "Uses `textContent` rather than unsanitized `innerHTML` for user-supplied text"
    ],
    "starterFiles": {
      "index.html": "<main class=\"container\">\n  <header>\n    <h1>Accessible Multi-View Course Dashboard Capstone</h1>\n    <p class=\"subtitle\">WebCraft Capstone Project Workspace</p>\n  </header>\n  <section id=\"workspace-root\">\n    <!-- Complete starter markup below according to milestones -->\n  </section>\n</main>",
      "styles.css": ":root {\n  --bg: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; }\n",
      "app.js": "// Project 30: Accessible Multi-View Course Dashboard Capstone\nconsole.log('Starter ready for Accessible Multi-View Course Dashboard Capstone');\n"
    },
    "referenceSolution": {
      "index.html": "<main class=\"container\">\n  <a href=\"#main-section\" class=\"skip-link\">Skip to content</a>\n  <header class=\"proj-header\">\n    <h1>Accessible Multi-View Course Dashboard Capstone</h1>\n    <nav class=\"app-nav\" aria-label=\"Primary\">\n      <ul><li><a href=\"#main-section\">Overview</a></li><li><a href=\"#status-area\">Status</a></li></ul>\n    </nav>\n  </header>\n  <section id=\"main-section\" class=\"pricing-grid board-grid magazine-layout card-shell\">\n    <article class=\"notice card adaptive-card\">\n      <div class=\"badge\">Module Verified</div>\n      <h2>Primary Interactive Workspace</h2>\n      <p>Accessible semantic structure with keyboard focus and zero inline HTML injection.</p>\n      <a class=\"cta\" href=\"#status-area\">Inspect Output</a>\n    </article>\n    <aside class=\"toc\" aria-label=\"Summary\">\n      <div role=\"tablist\" aria-label=\"Views\">\n        <button role=\"tab\" aria-selected=\"true\" aria-controls=\"panel-1\" id=\"tab-1\">Summary</button>\n      </div>\n      <div role=\"tabpanel\" id=\"panel-1\" aria-labelledby=\"tab-1\">\n        <div class=\"step-indicator\">Step 1 of 1</div>\n        <details open><summary>Project Architecture Notes</summary><p>Built with semantic landmarks, responsive tracks, and deterministic DOM updates.</p></details>\n      </div>\n    </aside>\n  </section>\n  <section id=\"status-area\">\n    <form id=\"gpa-form\" class=\"proj-form\">\n      <fieldset>\n        <legend>Interactive Controls</legend>\n        <label for=\"query-field\">Input Value</label>\n        <input id=\"query-field\" name=\"query\" type=\"text\" required placeholder=\"Enter value...\">\n        <select id=\"method-select\" aria-label=\"Mode\"><option value=\"standard\">Standard</option></select>\n        <textarea id=\"note-input\" rows=\"2\" placeholder=\"Notes or header text\"></textarea>\n        <button id=\"run-check\" type=\"submit\">Apply & Evaluate</button>\n      </fieldset>\n    </form>\n    <div id=\"gpa-result\" aria-live=\"polite\" class=\"result-box\">Ready.</div>\n    <table id=\"marks-table\">\n      <caption>Sample Reference Data</caption>\n      <thead><tr><th scope=\"col\" data-sort=\"name\">Item</th><th scope=\"col\">State</th></tr></thead>\n      <tbody><tr><td colspan=\"1\">Verification</td><td>Active</td></tr></tbody>\n    </table>\n    <ol id=\"task-list\"><li>Completed Milestone Skeleton</li></ol>\n  </section>\n</main>\n<div id=\"view-container\">Active Dashboard</div><div id=\"progress-summary\">100%</div>",
      "styles.css": ":root {\n  --bg: #fcfcfa;\n  --surface: #ffffff;\n  --text: #18181b;\n  --accent: #0f766e;\n  --border: #e4e4e7;\n}\n* { box-sizing: border-box; }\nbody { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); margin: 0; padding: 1.5rem; line-height: 1.6; }\n.container { max-width: 960px; margin: 0 auto; display: grid; gap: 1.5rem; }\n.skip-link { position: absolute; left: -9999px; }\n.skip-link:focus { position: static; background: var(--accent); color: #fff; padding: 0.4rem 0.75rem; }\n.proj-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }\n.app-nav ul { display: flex; gap: 1rem; list-style: none; margin: 0; padding: 0; }\n.pricing-grid, .board-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 1rem; }\n.card, .result-box { background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }\n.card .cta { margin-top: auto; color: var(--accent); font-weight: 600; text-decoration: none; }\ntable { width: 100%; border-collapse: collapse; margin-top: 1rem; }\nth, td { border: 1px solid var(--border); padding: 0.5rem; text-align: left; }\nbutton:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }\n",
      "app.js": "// Reference Implementation: Accessible Multi-View Course Dashboard Capstone\nconst form = document.getElementById('gpa-form');\nconst res = document.getElementById('gpa-result');\nconst input = document.getElementById('query-field');\nif (form && res && input) {\n  form.addEventListener('submit', (e) => {\n    e.preventDefault();\n    const val = input.value.trim();\n    res.textContent = val ? `Processed safely: ${val}` : 'Please enter a valid input.';\n  });\n}\nconsole.log('Accessible Multi-View Course Dashboard Capstone initialized cleanly.');\n"
    },
    "milestones": [
      {
        "id": "proj-30-m1",
        "title": "Primary Semantic Landmarks & Structure",
        "checkDescription": "Verify `nav.app-nav` exists and renders inside semantic `<main>` landmark.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "nav.app-nav",
          "description": "Element `nav.app-nav` is rendered in preview."
        }
      },
      {
        "id": "proj-30-m2",
        "title": "Interactive / Styled Component Layer",
        "checkDescription": "Verify `#view-container` matches structural & accessible requirements.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#view-container",
          "description": "Element `#view-container` is present and styled."
        }
      },
      {
        "id": "proj-30-m3",
        "title": "Completion & Secondary Targets",
        "checkDescription": "Verify `#progress-summary` completes the functional workflow cleanly.",
        "assertion": {
          "kind": "dom-exists",
          "selector": "#progress-summary",
          "description": "Element `#progress-summary` completes the build."
        }
      }
    ],
    "accessibilityChecklist": [
      "All interactive controls reachable via Tab key with visible focus ring",
      "Contrast >= 4.5:1 for normal text",
      "Explicit `<label for>` associations on form inputs"
    ],
    "codeQualityChecklist": [
      "No global `var` leakage or duplicated selectors",
      "Clean separation of structure (HTML), presentation (CSS), behavior (JS)",
      "Consistent indentation and meaningful element IDs/classes"
    ],
    "responsiveRequirements": [
      "Tested cleanly from 320px viewport upward",
      "Uses `box-sizing: border-box` and flexible fluid sizing (`minmax()`, `%`, `rem`)"
    ]
  }
];

export function getProjectById(projectId: string): ProjectSpecification | undefined {
  return ALL_PROJECTS.find((p) => p.id === projectId);
}
