import type { ReferenceEntry } from "../../types/curriculum";

export const REFERENCE_ENTRIES: ReferenceEntry[] = [
  {
    "id": "ref-html-001",
    "category": "html",
    "name": "<!doctype html>",
    "definition": "Declares HTML5 Standards Mode on line 1.",
    "syntax": "<!doctype html>",
    "parametersOrValues": [
      "Must precede <html>"
    ],
    "exampleCode": {
      "html": "<html><head><title>Doc</title></head><body><h1>Standards</h1></body></html>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<!doctype html>` without consulting `Ch 2, p. 16` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 2, p. 16"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 2, p. 16"
  },
  {
    "id": "ref-html-002",
    "category": "html",
    "name": "<html>",
    "definition": "Root document element wrapping <head> and <body>.",
    "syntax": "<html lang=\"en\">...</html>",
    "parametersOrValues": [
      "lang='en' (BCP 47 language code)"
    ],
    "exampleCode": {
      "html": "<html lang=\"en\"><body>Content</body></html>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<html>` without consulting `Ch 2, p. 17` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 2, p. 17"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 2, p. 17"
  },
  {
    "id": "ref-html-003",
    "category": "html",
    "name": "<head>",
    "definition": "Metadata container invisible in viewport (title, meta, link, scripts).",
    "syntax": "<head><meta charset=\"utf-8\"><title>...</title></head>",
    "parametersOrValues": [
      "Contains title, meta, link, style, script"
    ],
    "exampleCode": {
      "html": "<title>Metadata</title>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<head>` without consulting `Ch 2, p. 18` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 2, p. 18"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 2, p. 18"
  },
  {
    "id": "ref-html-004",
    "category": "html",
    "name": "<meta charset>",
    "definition": "Declares UTF-8 character encoding cleanly.",
    "syntax": "<meta charset=\"utf-8\">",
    "parametersOrValues": [
      "charset='utf-8'"
    ],
    "exampleCode": {
      "html": "<p>UTF-8 check: ✓</p>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<meta charset>` without consulting `Ch 2, p. 18` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 2, p. 18"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 2, p. 18"
  },
  {
    "id": "ref-html-005",
    "category": "html",
    "name": "<meta name=\"viewport\">",
    "definition": "Configures mobile layout viewport width and scale.",
    "syntax": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
    "parametersOrValues": [
      "width=device-width",
      "initial-scale=1"
    ],
    "exampleCode": {
      "html": "<p>Responsive viewport</p>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<meta name=\"viewport\">` without consulting `Ch 16, p. 126` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 16, p. 126"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 16, p. 126"
  },
  {
    "id": "ref-html-006",
    "category": "html",
    "name": "<title>",
    "definition": "Document title shown in browser tabs and screen readers.",
    "syntax": "<title>Page - Site</title>",
    "parametersOrValues": [
      "Text only"
    ],
    "exampleCode": {
      "html": "<p>Inspect browser tab title</p>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<title>` without consulting `Ch 2, p. 18` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 2, p. 18"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 2, p. 18"
  },
  {
    "id": "ref-html-007",
    "category": "html",
    "name": "<header>",
    "definition": "Introductory content or navigation banner landmark.",
    "syntax": "<header>...</header>",
    "parametersOrValues": [
      "Landmark at page root"
    ],
    "exampleCode": {
      "html": "<header><h1>Site</h1></header>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<header>` without consulting `Ch 3, p. 22` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 22"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 22"
  },
  {
    "id": "ref-html-008",
    "category": "html",
    "name": "<nav>",
    "definition": "Section containing major navigation links.",
    "syntax": "<nav aria-label=\"Primary\">...</nav>",
    "parametersOrValues": [
      "aria-label distinguishes multiple navs"
    ],
    "exampleCode": {
      "html": "<nav><a href=\"#main\">Home</a></nav>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<nav>` without consulting `Ch 3, p. 22` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 22"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 22"
  },
  {
    "id": "ref-html-009",
    "category": "html",
    "name": "<main>",
    "definition": "Unique dominant content area of the document.",
    "syntax": "<main id=\"content\">...</main>",
    "parametersOrValues": [
      "At most one visible <main>"
    ],
    "exampleCode": {
      "html": "<main><h2>Article</h2></main>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<main>` without consulting `Ch 3, p. 22` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 22"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 22"
  },
  {
    "id": "ref-html-010",
    "category": "html",
    "name": "<article>",
    "definition": "Self-contained redistributable composition (post, card, comment).",
    "syntax": "<article>...</article>",
    "parametersOrValues": [
      "Should start with a heading"
    ],
    "exampleCode": {
      "html": "<article><h2>Post</h2><p>Body</p></article>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<article>` without consulting `Ch 3, p. 23` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 23"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 23"
  },
  {
    "id": "ref-html-011",
    "category": "html",
    "name": "<section>",
    "definition": "Thematic grouping of related content with a heading.",
    "syntax": "<section>...</section>",
    "parametersOrValues": [
      "Needs heading"
    ],
    "exampleCode": {
      "html": "<section><h2>Topics</h2></section>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<section>` without consulting `Ch 3, p. 23` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 23"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 23"
  },
  {
    "id": "ref-html-012",
    "category": "html",
    "name": "<aside>",
    "definition": "Tangentially related sidebar, callout, or glossary note.",
    "syntax": "<aside>...</aside>",
    "parametersOrValues": [
      "Landmark outside <article>"
    ],
    "exampleCode": {
      "html": "<aside><p>Side note</p></aside>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<aside>` without consulting `Ch 3, p. 24` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 24"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 24"
  },
  {
    "id": "ref-html-013",
    "category": "html",
    "name": "<footer>",
    "definition": "Closing metadata, copyright, or secondary links.",
    "syntax": "<footer>...</footer>",
    "parametersOrValues": [
      "Page or section footer"
    ],
    "exampleCode": {
      "html": "<footer><small>© WebCraft</small></footer>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<footer>` without consulting `Ch 3, p. 24` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 24"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 24"
  },
  {
    "id": "ref-html-014",
    "category": "html",
    "name": "<h1> to <h6>",
    "definition": "Hierarchical outline headings (never skip levels for styling).",
    "syntax": "<h1>Main</h1><h2>Sub</h2>",
    "parametersOrValues": [
      "Level 1 to 6"
    ],
    "exampleCode": {
      "html": "<h1>Chapter</h1><h2>Section</h2>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<h1> to <h6>` without consulting `Ch 3, p. 25` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 25"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 25"
  },
  {
    "id": "ref-html-015",
    "category": "html",
    "name": "<p>",
    "definition": "Semantic paragraph block.",
    "syntax": "<p>Text</p>",
    "parametersOrValues": [
      "Flow phrasing content"
    ],
    "exampleCode": {
      "html": "<p>Readable prose block.</p>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<p>` without consulting `Ch 3, p. 26` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 26"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 26"
  },
  {
    "id": "ref-html-016",
    "category": "html",
    "name": "<a>",
    "definition": "Hyperlink connecting to URLs, fragments, mailto, or tel.",
    "syntax": "<a href=\"/docs\" rel=\"noopener\">Docs</a>",
    "parametersOrValues": [
      "href",
      "target",
      "rel",
      "download"
    ],
    "exampleCode": {
      "html": "<a href=\"#top\">Back to top</a>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<a>` without consulting `Ch 4, p. 30` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 4, p. 30"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 4, p. 30"
  },
  {
    "id": "ref-html-017",
    "category": "html",
    "name": "<img>",
    "definition": "Embedded raster/vector image requiring descriptive alt text.",
    "syntax": "<img src=\"pic.webp\" alt=\"Diagram\" width=\"300\" height=\"200\" loading=\"lazy\">",
    "parametersOrValues": [
      "src",
      "alt",
      "width",
      "height",
      "loading"
    ],
    "exampleCode": {
      "html": "<img src=\"\" alt=\"Placeholder diagram\">",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<img>` without consulting `Ch 4, p. 33` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 4, p. 33"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 4, p. 33"
  },
  {
    "id": "ref-html-018",
    "category": "html",
    "name": "<figure> & <figcaption>",
    "definition": "Self-contained illustration or code figure with caption.",
    "syntax": "<figure><img ...><figcaption>Caption</figcaption></figure>",
    "parametersOrValues": [
      "Semantic figure grouping"
    ],
    "exampleCode": {
      "html": "<figure><pre>x = 1</pre><figcaption>Listing 1</figcaption></figure>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<figure> & <figcaption>` without consulting `Ch 4, p. 35` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 4, p. 35"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 4, p. 35"
  },
  {
    "id": "ref-html-019",
    "category": "html",
    "name": "<picture> & <source>",
    "definition": "Responsive art-direction and modern format image switching.",
    "syntax": "<picture><source srcset=\"a.avif\" type=\"image/avif\"><img src=\"a.jpg\" alt=\"\"></picture>",
    "parametersOrValues": [
      "srcset",
      "media",
      "type"
    ],
    "exampleCode": {
      "html": "<picture><img src=\"\" alt=\"Responsive graphic\"></picture>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<picture> & <source>` without consulting `Ch 4, p. 36` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 4, p. 36"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 4, p. 36"
  },
  {
    "id": "ref-html-020",
    "category": "html",
    "name": "<ul> & <ol>",
    "definition": "Unordered bullet lists and ordered sequential lists.",
    "syntax": "<ul><li>Item</li></ul>",
    "parametersOrValues": [
      "Children must be <li>"
    ],
    "exampleCode": {
      "html": "<ol><li>Parse</li><li>Paint</li></ol>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<ul> & <ol>` without consulting `Ch 3, p. 27` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 27"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 3, p. 27"
  },
  {
    "id": "ref-html-021",
    "category": "html",
    "name": "<dl>, <dt>, <dd>",
    "definition": "Description list pairing terms (<dt>) with definitions (<dd>).",
    "syntax": "<dl><dt>DNS</dt><dd>Name lookup</dd></dl>",
    "parametersOrValues": [
      "Term-value glossary markup"
    ],
    "exampleCode": {
      "html": "<dl><dt>HTTP</dt><dd>Stateless protocol</dd></dl>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<dl>, <dt>, <dd>` without consulting `Ch 3, p. 28` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3, p. 28"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 3, p. 28"
  },
  {
    "id": "ref-html-022",
    "category": "html",
    "name": "<form>",
    "definition": "Interactive control container with HTTP submission endpoint.",
    "syntax": "<form action=\"/submit\" method=\"POST\">...</form>",
    "parametersOrValues": [
      "action",
      "method",
      "novalidate"
    ],
    "exampleCode": {
      "html": "<form><label for=\"n\">Name</label><input id=\"n\"></form>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<form>` without consulting `Ch 5, p. 42` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 42"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 42"
  },
  {
    "id": "ref-html-023",
    "category": "html",
    "name": "<label>",
    "definition": "Accessible clickable caption bound to a form input.",
    "syntax": "<label for=\"email\">Email</label>",
    "parametersOrValues": [
      "for matching control id"
    ],
    "exampleCode": {
      "html": "<label for=\"u\">User</label><input id=\"u\">",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<label>` without consulting `Ch 5, p. 43` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 43"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 43"
  },
  {
    "id": "ref-html-024",
    "category": "html",
    "name": "<input>",
    "definition": "Versatile form input (text, email, number, date, checkbox, radio, password).",
    "syntax": "<input type=\"email\" id=\"e\" name=\"email\" required>",
    "parametersOrValues": [
      "type",
      "name",
      "required",
      "pattern",
      "minlength"
    ],
    "exampleCode": {
      "html": "<input type=\"email\" placeholder=\"you@uni.edu\">",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<input>` without consulting `Ch 5, p. 44` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 44"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 44"
  },
  {
    "id": "ref-html-025",
    "category": "html",
    "name": "<select> & <option>",
    "definition": "Dropdown menu choosing one or more predefined options.",
    "syntax": "<select name=\"track\"><option value=\"a\">Track A</option></select>",
    "parametersOrValues": [
      "name",
      "multiple",
      "selected"
    ],
    "exampleCode": {
      "html": "<select><option>HTML</option><option>CSS</option></select>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<select> & <option>` without consulting `Ch 5, p. 46` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 46"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 46"
  },
  {
    "id": "ref-html-026",
    "category": "html",
    "name": "<textarea>",
    "definition": "Multi-line free-text input field.",
    "syntax": "<textarea name=\"notes\" rows=\"4\"></textarea>",
    "parametersOrValues": [
      "rows",
      "cols",
      "maxlength"
    ],
    "exampleCode": {
      "html": "<textarea rows=\"2\" placeholder=\"Write note\"></textarea>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<textarea>` without consulting `Ch 5, p. 46` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 46"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 46"
  },
  {
    "id": "ref-html-027",
    "category": "html",
    "name": "<fieldset> & <legend>",
    "definition": "Semantically groups related controls (like radio groups).",
    "syntax": "<fieldset><legend>Track</legend>...</fieldset>",
    "parametersOrValues": [
      "Accessibility grouping"
    ],
    "exampleCode": {
      "html": "<fieldset><legend>Mode</legend><label><input type=\"radio\" name=\"m\"> Fast</label></fieldset>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<fieldset> & <legend>` without consulting `Ch 5, p. 47` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 47"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 47"
  },
  {
    "id": "ref-html-028",
    "category": "html",
    "name": "<button>",
    "definition": "Interactive action trigger (specify type='button'|'submit'|'reset').",
    "syntax": "<button type=\"button\">Run</button>",
    "parametersOrValues": [
      "type='button' avoids accidental submit"
    ],
    "exampleCode": {
      "html": "<button type=\"button\">Run Test</button>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<button>` without consulting `Ch 5, p. 48` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 5, p. 48"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 5, p. 48"
  },
  {
    "id": "ref-html-029",
    "category": "html",
    "name": "<table> & <caption>",
    "definition": "Structured tabular data matrix with descriptive caption.",
    "syntax": "<table><caption>Schedule</caption>...</table>",
    "parametersOrValues": [
      "tabular data only"
    ],
    "exampleCode": {
      "html": "<table><caption>Hours</caption><tr><th>Day</th><td>Mon</td></tr></table>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<table> & <caption>` without consulting `Ch 6, p. 50` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 6, p. 50"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 6, p. 50"
  },
  {
    "id": "ref-html-030",
    "category": "html",
    "name": "<thead>, <tbody>, <tfoot>",
    "definition": "Logical row groups for table headers, body, and totals.",
    "syntax": "<table><thead>...</thead><tbody>...</tbody></table>",
    "parametersOrValues": [
      "Enables sticky headers & print repeats"
    ],
    "exampleCode": {
      "html": "<table><thead><tr><th>Topic</th></tr></thead><tbody><tr><td>DOM</td></tr></tbody></table>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<thead>, <tbody>, <tfoot>` without consulting `Ch 6, p. 51` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 6, p. 51"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 6, p. 51"
  },
  {
    "id": "ref-html-031",
    "category": "html",
    "name": "<th scope=\"col|row\">",
    "definition": "Associates table header cells with columns or rows for screen readers.",
    "syntax": "<th scope=\"col\">Score</th>",
    "parametersOrValues": [
      "scope='col'|'row'|'colgroup'",
      "colspan",
      "rowspan"
    ],
    "exampleCode": {
      "html": "<table><tr><th scope=\"col\">ID</th></tr><tr><td>01</td></tr></table>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<th scope=\"col|row\">` without consulting `Ch 6, p. 52` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 6, p. 52"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 6, p. 52"
  },
  {
    "id": "ref-html-032",
    "category": "html",
    "name": "<details> & <summary>",
    "definition": "Zero-JS native collapsible disclosure widget.",
    "syntax": "<details><summary>Hint</summary><p>Answer</p></details>",
    "parametersOrValues": [
      "open boolean attribute"
    ],
    "exampleCode": {
      "html": "<details><summary>Toggle Hint</summary><p>Revealed text</p></details>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<details> & <summary>` without consulting `Ch 37, p. 289` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 37, p. 289"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 37, p. 289"
  },
  {
    "id": "ref-html-033",
    "category": "html",
    "name": "<dialog>",
    "definition": "Native modal or non-modal dialog box with Top Layer stacking.",
    "syntax": "<dialog id=\"d\"><p>Hi</p></dialog>",
    "parametersOrValues": [
      "showModal()",
      "close()",
      "::backdrop"
    ],
    "exampleCode": {
      "html": "<dialog open><p>Native Modal</p></dialog>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<dialog>` without consulting `Ch 37, p. 290` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 37, p. 290"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 37, p. 290"
  },
  {
    "id": "ref-html-034",
    "category": "html",
    "name": "<template>",
    "definition": "Inert DOM fragment parsed once and cloned via JS.",
    "syntax": "<template id=\"tpl\"><li></li></template>",
    "parametersOrValues": [
      "content.cloneNode(true)"
    ],
    "exampleCode": {
      "html": "<template id=\"t\"><p>Template</p></template>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<template>` without consulting `Ch 37, p. 291` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 37, p. 291"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 37, p. 291"
  },
  {
    "id": "ref-html-035",
    "category": "html",
    "name": "<progress> & <meter>",
    "definition": "Task completion progress bar vs known-range scalar gauge.",
    "syntax": "<progress value=\"70\" max=\"100\"></progress>",
    "parametersOrValues": [
      "value",
      "max",
      "low/high/optimum (meter)"
    ],
    "exampleCode": {
      "html": "<progress value=\"65\" max=\"100\"></progress>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<progress> & <meter>` without consulting `Ch 37, p. 290` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 37, p. 290"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 37, p. 290"
  },
  {
    "id": "ref-html-036",
    "category": "html",
    "name": "<iframe>",
    "definition": "Nested browsing context; isolate untrusted user code without allow-same-origin.",
    "syntax": "<iframe sandbox=\"allow-scripts\" srcdoc=\"...\"></iframe>",
    "parametersOrValues": [
      "sandbox",
      "srcdoc",
      "title"
    ],
    "exampleCode": {
      "html": "<iframe title=\"Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p>Sandboxed</p>\"></iframe>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<iframe>` without consulting `Ch 4 & 28, p. 38` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 4 & 28, p. 38"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 4 & 28, p. 38"
  },
  {
    "id": "ref-html-037",
    "category": "html",
    "name": "role / aria-*",
    "definition": "WAI-ARIA attributes supplementing semantics only when native HTML lacks a control.",
    "syntax": "<div role=\"status\" aria-live=\"polite\">Saved</div>",
    "parametersOrValues": [
      "First rule: prefer native HTML"
    ],
    "exampleCode": {
      "html": "<div aria-live=\"polite\">Status ready</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `role / aria-*` without consulting `Ch 7, p. 58` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 7, p. 58"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 7, p. 58"
  },
  {
    "id": "ref-html-038",
    "category": "html",
    "name": "tabindex",
    "definition": "Controls keyboard focusability (0 inserts in natural order; avoid >0).",
    "syntax": "<div tabindex=\"0\">Focusable</div>",
    "parametersOrValues": [
      "0 (natural flow) or -1 (script focus only)"
    ],
    "exampleCode": {
      "html": "<button>Natural focus</button>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `tabindex` without consulting `Ch 7, p. 57` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 7, p. 57"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 7, p. 57"
  },
  {
    "id": "ref-html-039",
    "category": "html",
    "name": "data-* attributes",
    "definition": "Embeds custom structured data safely in HTML for dataset JS access.",
    "syntax": "<li data-id=\"42\">Item</li>",
    "parametersOrValues": [
      "element.dataset.id"
    ],
    "exampleCode": {
      "html": "<div data-course=\"CSE106\">CSE106</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `data-* attributes` without consulting `Ch 37, p. 288` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 37, p. 288"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 37, p. 288"
  },
  {
    "id": "ref-html-040",
    "category": "html",
    "name": "<font> & <center>",
    "definition": "OBSOLETE HTML4 presentational tags removed from modern HTML5.",
    "syntax": "<!-- Obsolete: do not use -->",
    "parametersOrValues": [
      "Replace with CSS color/font/text-align"
    ],
    "exampleCode": {
      "html": "<p style=\"text-align:center\">Use CSS instead</p>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<font> & <center>` without consulting `Ch 3 & 65, p. 26` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 3 & 65, p. 26"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 3 & 65, p. 26",
    "obsoleteWarning": "Deprecated & obsolete in HTML5: always style typography and centering with CSS instead of <font> or <center>."
  },
  {
    "id": "ref-html-041",
    "category": "html",
    "name": "<marquee>",
    "definition": "OBSOLETE moving text tag creating motion accessibility hazards.",
    "syntax": "<!-- Obsolete: do not use -->",
    "parametersOrValues": [
      "Use CSS animations honoring prefers-reduced-motion"
    ],
    "exampleCode": {
      "html": "<p>Static accessible notice</p>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `<marquee>` without consulting `Ch 65, p. 388` context or browser constraints."
    ],
    "relatedConcepts": [
      "HTML Standards",
      "Ch 65, p. 388"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 65, p. 388",
    "obsoleteWarning": "Deprecated HTML element creating accessibility and seizure/motion problems."
  },
  {
    "id": "ref-css-001",
    "category": "css",
    "name": "box-sizing",
    "definition": "Controls whether width/height include padding and border.",
    "syntax": "box-sizing: border-box;",
    "parametersOrValues": [
      "content-box (default)",
      "border-box"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".b { width: 140px; padding: 12px; border: 2px solid #0f766e; box-sizing: border-box; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `box-sizing` without consulting `Ch 11, p. 93` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 11, p. 93"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 11, p. 93"
  },
  {
    "id": "ref-css-002",
    "category": "css",
    "name": "display",
    "definition": "Sets outer and inner layout model (block, inline, flex, grid, none).",
    "syntax": "display: flex | grid | block | inline-block | none;",
    "parametersOrValues": [
      "block",
      "inline",
      "flex",
      "grid",
      "none"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".d { display: flex; gap: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `display` without consulting `Ch 11-15, p. 95` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 11-15, p. 95"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 11-15, p. 95"
  },
  {
    "id": "ref-css-003",
    "category": "css",
    "name": "position",
    "definition": "Selects coordinate system and flow participation.",
    "syntax": "position: static | relative | absolute | fixed | sticky;",
    "parametersOrValues": [
      "static",
      "relative",
      "absolute",
      "fixed",
      "sticky"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".p { position: sticky; top: 0; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `position` without consulting `Ch 13, p. 103` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 13, p. 103"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 13, p. 103"
  },
  {
    "id": "ref-css-004",
    "category": "css",
    "name": "z-index",
    "definition": "Sets stack painting order along Z-axis within a stacking context.",
    "syntax": "z-index: 10;",
    "parametersOrValues": [
      "auto | <integer> (requires non-static position or flex/grid child)"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".z { position: relative; z-index: 2; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `z-index` without consulting `Ch 13, p. 108` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 13, p. 108"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 13, p. 108"
  },
  {
    "id": "ref-css-005",
    "category": "css",
    "name": "margin & padding",
    "definition": "Outer spacing between boxes vs inner spacing around content.",
    "syntax": "margin: 1rem auto; padding: 1rem;",
    "parametersOrValues": [
      "4-value TRBL shorthand",
      "auto horizontal centering"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".m { padding: 10px; border: 1px solid #888; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `margin & padding` without consulting `Ch 11, p. 91` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 11, p. 91"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 11, p. 91"
  },
  {
    "id": "ref-css-006",
    "category": "css",
    "name": "grid-template-columns",
    "definition": "Defines explicit vertical grid tracks using px, %, fr, or minmax().",
    "syntax": "grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));",
    "parametersOrValues": [
      "fr tracks",
      "repeat()",
      "minmax()"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".g { display: grid; grid-template-columns: 1fr 2fr; gap: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `grid-template-columns` without consulting `Ch 15, p. 121` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 15, p. 121"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 15, p. 121"
  },
  {
    "id": "ref-css-007",
    "category": "css",
    "name": "flex-direction",
    "definition": "Sets the main axis orientation inside a Flexbox container.",
    "syntax": "flex-direction: row | column | row-reverse | column-reverse;",
    "parametersOrValues": [
      "row (default)",
      "column"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".f { display: flex; flex-direction: column; gap: 4px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `flex-direction` without consulting `Ch 14, p. 112` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 14, p. 112"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 14, p. 112"
  },
  {
    "id": "ref-css-008",
    "category": "css",
    "name": "justify-content",
    "definition": "Distributes free space along the Flexbox/Grid main axis.",
    "syntax": "justify-content: space-between | center | flex-start;",
    "parametersOrValues": [
      "center",
      "space-between",
      "space-around",
      "space-evenly"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".jc { display: flex; justify-content: space-between; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `justify-content` without consulting `Ch 14, p. 113` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 14, p. 113"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 14, p. 113"
  },
  {
    "id": "ref-css-009",
    "category": "css",
    "name": "align-items",
    "definition": "Aligns children across the cross axis.",
    "syntax": "align-items: stretch | center | flex-start | baseline;",
    "parametersOrValues": [
      "stretch (default)",
      "center",
      "baseline"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".ai { display: flex; align-items: center; height: 48px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `align-items` without consulting `Ch 14, p. 114` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 14, p. 114"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 14, p. 114"
  },
  {
    "id": "ref-css-010",
    "category": "css",
    "name": "gap",
    "definition": "Adds uniform spacing between Flex or Grid rows and columns without margin hacks.",
    "syntax": "gap: 1rem 1.5rem;",
    "parametersOrValues": [
      "row-gap column-gap"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".gp { display: flex; gap: 12px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `gap` without consulting `Ch 14-15, p. 115` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 14-15, p. 115"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 14-15, p. 115"
  },
  {
    "id": "ref-css-011",
    "category": "css",
    "name": "clamp()",
    "definition": "Clamps a fluid value between a minimum and maximum bound.",
    "syntax": "font-size: clamp(1rem, 2.5vw, 2rem);",
    "parametersOrValues": [
      "clamp(min, preferred, max)"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".cl { font-size: clamp(1rem, 2vw, 1.5rem); }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `clamp()` without consulting `Ch 16-17, p. 132` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 16-17, p. 132"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 16-17, p. 132"
  },
  {
    "id": "ref-css-012",
    "category": "css",
    "name": "CSS Custom Properties (--var)",
    "definition": "Runtime inherited variables scoped to DOM cascade.",
    "syntax": ":root { --accent: #0f766e; } color: var(--accent, #000);",
    "parametersOrValues": [
      "--name definition",
      "var(--name, fallback)"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".v { --c: #0f766e; color: var(--c); }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `CSS Custom Properties (--var)` without consulting `Ch 18, p. 142` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 18, p. 142"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 18, p. 142"
  },
  {
    "id": "ref-css-013",
    "category": "css",
    "name": "@media",
    "definition": "Applies rules conditionally based on viewport width, hover, or motion prefs.",
    "syntax": "@media (min-width: 768px) { ... }",
    "parametersOrValues": [
      "min-width",
      "prefers-color-scheme",
      "prefers-reduced-motion"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".mq { color: #0f766e; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `@media` without consulting `Ch 16, p. 127` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 16, p. 127"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 16, p. 127"
  },
  {
    "id": "ref-css-014",
    "category": "css",
    "name": "@container",
    "definition": "Applies responsive styles based on an ancestor container's inline size.",
    "syntax": "@container (min-width: 400px) { ... }",
    "parametersOrValues": [
      "Requires container-type: inline-size"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".cq { container-type: inline-size; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `@container` without consulting `Ch 38, p. 293` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 38, p. 293"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 38, p. 293"
  },
  {
    "id": "ref-css-015",
    "category": "css",
    "name": "@layer",
    "definition": "Establishes explicit cascade priority tiers overriding selector specificity conflicts.",
    "syntax": "@layer base, components, utilities;",
    "parametersOrValues": [
      "Ordered cascade layers"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": "@layer base { p { color: #333; } }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `@layer` without consulting `Ch 38, p. 292` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 38, p. 292"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m09-l01"
    ],
    "bookRef": "Ch 38, p. 292"
  },
  {
    "id": "ref-css-016",
    "category": "css",
    "name": ":is() & :where()",
    "definition": "Selector lists matching multiple patterns (:where() contributes 0 specificity).",
    "syntax": ":where(article, aside) h2 { margin-top: 0; }",
    "parametersOrValues": [
      ":is() takes highest specificity",
      ":where() is 0"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".w { font-weight: 600; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `:is() & :where()` without consulting `Ch 38, p. 292` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 38, p. 292"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 38, p. 292"
  },
  {
    "id": "ref-css-017",
    "category": "css",
    "name": ":has()",
    "definition": "Relational parent selector styling ancestors matching a descendant state.",
    "syntax": "form:has(input:invalid) button { opacity: 0.6; }",
    "parametersOrValues": [
      "Parent/previous-sibling matching"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".h { padding: 4px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `:has()` without consulting `Ch 38, p. 293` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 38, p. 293"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 38, p. 293"
  },
  {
    "id": "ref-css-018",
    "category": "css",
    "name": ":focus-visible",
    "definition": "Matches keyboard focus indicators without cluttering mouse clicks.",
    "syntax": "button:focus-visible { outline: 2px solid #0f766e; }",
    "parametersOrValues": [
      "Keyboard accessibility focus ring"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": "button:focus-visible { outline: 2px solid #0f766e; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `:focus-visible` without consulting `Ch 7 & 10, p. 60` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 7 & 10, p. 60"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 7 & 10, p. 60"
  },
  {
    "id": "ref-css-019",
    "category": "css",
    "name": "transition",
    "definition": "Smoothly interpolates property changes between states.",
    "syntax": "transition: transform 200ms ease, opacity 200ms ease;",
    "parametersOrValues": [
      "property duration timing-function delay"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".tr { transition: opacity 150ms ease; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `transition` without consulting `Ch 18, p. 143` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 18, p. 143"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 18, p. 143"
  },
  {
    "id": "ref-css-020",
    "category": "css",
    "name": "@keyframes & animation",
    "definition": "Multi-step keyframe animation timeline.",
    "syntax": "@keyframes pulse { from { opacity: .6; } to { opacity: 1; } }",
    "parametersOrValues": [
      "name duration timing-function iteration-count"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".an { border-left: 3px solid #0f766e; padding-left: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `@keyframes & animation` without consulting `Ch 18, p. 144` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 18, p. 144"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 18, p. 144"
  },
  {
    "id": "ref-css-021",
    "category": "css",
    "name": "transform",
    "definition": "Hardware-composited 2D/3D scale, rotate, skew, and translate.",
    "syntax": "transform: translateY(-2px) scale(1.02);",
    "parametersOrValues": [
      "Does not trigger layout reflow"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".tf { transform: translateX(4px); }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `transform` without consulting `Ch 18, p. 144` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 18, p. 144"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 18, p. 144"
  },
  {
    "id": "ref-css-022",
    "category": "css",
    "name": "aspect-ratio",
    "definition": "Locks preferred width-to-height proportions preventing CLS layout shift.",
    "syntax": "aspect-ratio: 16 / 9;",
    "parametersOrValues": [
      "width / height ratio"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".ar { aspect-ratio: 16 / 9; background: #e4e4e7; max-width: 160px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `aspect-ratio` without consulting `Ch 16, p. 130` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 16, p. 130"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 16, p. 130"
  },
  {
    "id": "ref-css-023",
    "category": "css",
    "name": "overflow",
    "definition": "Controls clipped, scrollable, or visible box overflow behavior.",
    "syntax": "overflow: auto | hidden | clip | scroll;",
    "parametersOrValues": [
      "visible",
      "hidden",
      "clip",
      "auto"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".ov { max-width: 180px; overflow-x: auto; white-space: nowrap; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `overflow` without consulting `Ch 11, p. 94` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 11, p. 94"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 11, p. 94"
  },
  {
    "id": "ref-css-024",
    "category": "css",
    "name": "grid-template-areas",
    "definition": "ASCII visual named template mapping regions onto Grid.",
    "syntax": "grid-template-areas: 'head head' 'nav main';",
    "parametersOrValues": [
      "String rows matching grid-area names"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".ga { display: grid; gap: 4px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `grid-template-areas` without consulting `Ch 15, p. 123` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 15, p. 123"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 15, p. 123"
  },
  {
    "id": "ref-css-025",
    "category": "css",
    "name": "font-size & line-height",
    "definition": "Typographic scale and vertical baseline rhythm (use unitless line-height).",
    "syntax": "font-size: 1rem; line-height: 1.6;",
    "parametersOrValues": [
      "rem for fonts",
      "unitless line-height"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".lh { font-size: 16px; line-height: 1.6; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `font-size & line-height` without consulting `Ch 17, p. 135` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 17, p. 135"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 17, p. 135"
  },
  {
    "id": "ref-css-026",
    "category": "css",
    "name": "color & background-color",
    "definition": "Foreground and fill colors respecting 4.5:1 WCAG AA contrast.",
    "syntax": "color: #18181b; background-color: #ffffff;",
    "parametersOrValues": [
      "hex, rgb(), hsl(), oklch()"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".cc { color: #18181b; background: #f4f4f5; padding: 6px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `color & background-color` without consulting `Ch 17, p. 138` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 17, p. 138"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 17, p. 138"
  },
  {
    "id": "ref-css-027",
    "category": "css",
    "name": "calc()",
    "definition": "Performs mixed-unit math expressions at CSS layout calculation time.",
    "syntax": "width: calc(100% - 2rem);",
    "parametersOrValues": [
      "Requires spaces around + and -"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".ca { width: calc(100% - 24px); background: #f4f4f5; padding: 6px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `calc()` without consulting `Ch 16, p. 129` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 16, p. 129"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 16, p. 129"
  },
  {
    "id": "ref-css-028",
    "category": "css",
    "name": "object-fit",
    "definition": "Scales replaced media (img/video) inside its box without distortion.",
    "syntax": "object-fit: cover | contain;",
    "parametersOrValues": [
      "cover",
      "contain",
      "scale-down"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".of { font-size: 13px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `object-fit` without consulting `Ch 4 & 16, p. 130` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 4 & 16, p. 130"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 4 & 16, p. 130"
  },
  {
    "id": "ref-css-029",
    "category": "css",
    "name": "prefers-reduced-motion",
    "definition": "Media query respecting user OS reduced-motion setting.",
    "syntax": "@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }",
    "parametersOrValues": [
      "no-preference",
      "reduce"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".rm { color: #18181b; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `prefers-reduced-motion` without consulting `Ch 7 & 18, p. 145` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 7 & 18, p. 145"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 7 & 18, p. 145"
  },
  {
    "id": "ref-css-030",
    "category": "css",
    "name": "!important",
    "definition": "Last-resort declaration flag breaking natural cascade; avoid in normal authoring.",
    "syntax": "color: red !important;",
    "parametersOrValues": [
      "Reserve strictly for accessibility overrides"
    ],
    "exampleCode": {
      "html": "<div class=\"css-demo\">Preview active</div>",
      "css": ".imp { font-weight: 500; }",
      "js": ""
    },
    "commonMistakes": [
      "Misusing `!important` without consulting `Ch 10, p. 86` context or browser constraints."
    ],
    "relatedConcepts": [
      "CSS Standards",
      "Ch 10, p. 86"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m14-l01"
    ],
    "bookRef": "Ch 10, p. 86"
  },
  {
    "id": "ref-javascript-001",
    "category": "javascript",
    "name": "let & const",
    "definition": "Block-scoped variable declarations with TDZ (prefer const by default).",
    "syntax": "const MAX = 10; let count = 0;",
    "parametersOrValues": [
      "Block scoped",
      "Subject to Temporal Dead Zone"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('const & let block scope');"
    },
    "commonMistakes": [
      "Misusing `let & const` without consulting `Ch 19, p. 147` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 19, p. 147"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 19, p. 147"
  },
  {
    "id": "ref-javascript-002",
    "category": "javascript",
    "name": "var (legacy)",
    "definition": "Function-scoped hoisted declaration prone to loop closure bugs.",
    "syntax": "var legacy = 1; // avoid in modern ES6+",
    "parametersOrValues": [
      "Function scoped, hoisted as undefined"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Avoid var; prefer const/let');"
    },
    "commonMistakes": [
      "Misusing `var (legacy)` without consulting `Ch 19 & 65, p. 147` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 19 & 65, p. 147"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 19 & 65, p. 147",
    "obsoleteWarning": "Legacy declaration pattern: prefer block-scoped const and let in modern JavaScript."
  },
  {
    "id": "ref-javascript-003",
    "category": "javascript",
    "name": "Arrow Functions (=>)",
    "definition": "Lexical-this concise function syntax.",
    "syntax": "const square = (n) => n * n;",
    "parametersOrValues": [
      "Lexical this",
      "Implicit single-expression return"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log([1,2,3].map(n => n * n));"
    },
    "commonMistakes": [
      "Misusing `Arrow Functions (=>)` without consulting `Ch 36, p. 285` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 36, p. 285"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 36, p. 285"
  },
  {
    "id": "ref-javascript-004",
    "category": "javascript",
    "name": "Template Literals",
    "definition": "Backtick strings supporting interpolation and multi-line text.",
    "syntax": "`Hello, ${name}`",
    "parametersOrValues": [
      "${expression} interpolation"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "const user='Ada'; console.log(`Hi, ${user}`);"
    },
    "commonMistakes": [
      "Misusing `Template Literals` without consulting `Ch 19, p. 149` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 19, p. 149"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 19, p. 149"
  },
  {
    "id": "ref-javascript-005",
    "category": "javascript",
    "name": "Strict Equality (===)",
    "definition": "Compares both type and value without implicit coercion.",
    "syntax": "a === b",
    "parametersOrValues": [
      "No type coercion unlike =="
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('0' === 0, 0 === 0);"
    },
    "commonMistakes": [
      "Misusing `Strict Equality (===)` without consulting `Ch 19, p. 150` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 19, p. 150"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 19, p. 150"
  },
  {
    "id": "ref-javascript-006",
    "category": "javascript",
    "name": "Array.prototype.map()",
    "definition": "Transforms every element cleanly into a new array of equal length.",
    "syntax": "arr.map((item, idx) => item * 2)",
    "parametersOrValues": [
      "Pure non-mutating transform"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log([2,4].map(x => x * 10));"
    },
    "commonMistakes": [
      "Misusing `Array.prototype.map()` without consulting `Ch 20, p. 156` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 20, p. 156"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 20, p. 156"
  },
  {
    "id": "ref-javascript-007",
    "category": "javascript",
    "name": "Array.prototype.filter()",
    "definition": "Creates a new array keeping items whose predicate returns true.",
    "syntax": "arr.filter((item) => item.active)",
    "parametersOrValues": [
      "Predicate callback returning boolean"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log([1,2,3,4].filter(n => n % 2 === 0));"
    },
    "commonMistakes": [
      "Misusing `Array.prototype.filter()` without consulting `Ch 20, p. 157` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 20, p. 157"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 20, p. 157"
  },
  {
    "id": "ref-javascript-008",
    "category": "javascript",
    "name": "Array.prototype.reduce()",
    "definition": "Folds an array left-to-right into a single accumulated value.",
    "syntax": "arr.reduce((acc, cur) => acc + cur, 0)",
    "parametersOrValues": [
      "Always supply initialValue"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log([5,10,15].reduce((a,b) => a + b, 0));"
    },
    "commonMistakes": [
      "Misusing `Array.prototype.reduce()` without consulting `Ch 20, p. 158` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 20, p. 158"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 20, p. 158"
  },
  {
    "id": "ref-javascript-009",
    "category": "javascript",
    "name": "Destructuring Assignment",
    "definition": "Unpacks array elements or object properties cleanly into variables.",
    "syntax": "const { id, title = 'Untitled' } = lesson;",
    "parametersOrValues": [
      "Defaults",
      "Renaming (: alias)"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "const { a, b } = { a: 1, b: 2 }; console.log(a + b);"
    },
    "commonMistakes": [
      "Misusing `Destructuring Assignment` without consulting `Ch 36, p. 286` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 36, p. 286"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 36, p. 286"
  },
  {
    "id": "ref-javascript-010",
    "category": "javascript",
    "name": "Spread & Rest (...)",
    "definition": "Expands iterables immutably or collects remaining arguments/properties.",
    "syntax": "const next = { ...state, saved: true };",
    "parametersOrValues": [
      "Shallow clone/merge",
      "Variadic ...args"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log([...[1,2], 3]);"
    },
    "commonMistakes": [
      "Misusing `Spread & Rest (...)` without consulting `Ch 36, p. 286` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 36, p. 286"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 36, p. 286"
  },
  {
    "id": "ref-javascript-011",
    "category": "javascript",
    "name": "Optional Chaining (?.) & Nullish (??)",
    "definition": "Safely accesses nested keys and falls back only on null/undefined.",
    "syntax": "const city = user?.address?.city ?? 'Unknown';",
    "parametersOrValues": [
      "Short-circuits on nullish"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "const u = null; console.log(u?.name ?? 'Guest');"
    },
    "commonMistakes": [
      "Misusing `Optional Chaining (?.) & Nullish (??)` without consulting `Ch 36, p. 287` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 36, p. 287"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 36, p. 287"
  },
  {
    "id": "ref-javascript-012",
    "category": "javascript",
    "name": "Closure",
    "definition": "Function bundling its code with references to surrounding lexical variables.",
    "syntax": "function counter() { let n = 0; return () => ++n; }",
    "parametersOrValues": [
      "Lexical environment retention"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "const mk = () => { let n=0; return () => ++n; }; const c=mk(); console.log(c(), c());"
    },
    "commonMistakes": [
      "Misusing `Closure` without consulting `Ch 36, p. 287` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 36, p. 287"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m17-l01"
    ],
    "bookRef": "Ch 36, p. 287"
  },
  {
    "id": "ref-javascript-013",
    "category": "javascript",
    "name": "document.querySelector()",
    "definition": "Returns first DOM Element matching a CSS selector (or null).",
    "syntax": "const el = document.querySelector('#app .btn');",
    "parametersOrValues": [
      "Returns Element | null"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log(typeof document.querySelector);"
    },
    "commonMistakes": [
      "Misusing `document.querySelector()` without consulting `Ch 39, p. 295` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 39, p. 295"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 39, p. 295"
  },
  {
    "id": "ref-javascript-014",
    "category": "javascript",
    "name": "element.textContent",
    "definition": "Reads/sets plain text safely without invoking HTML parsing (prevents XSS).",
    "syntax": "el.textContent = untrustedString;",
    "parametersOrValues": [
      "Safe against HTML injection"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Use textContent for untrusted text');"
    },
    "commonMistakes": [
      "Misusing `element.textContent` without consulting `Ch 25 & 39, p. 297` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 25 & 39, p. 297"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 25 & 39, p. 297"
  },
  {
    "id": "ref-javascript-015",
    "category": "javascript",
    "name": "element.addEventListener()",
    "definition": "Attaches non-overwriting event handlers with options (capture, once, passive).",
    "syntax": "btn.addEventListener('click', handler, { once: false });",
    "parametersOrValues": [
      "Supports delegation via e.target.closest()"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Listener registered cleanly');"
    },
    "commonMistakes": [
      "Misusing `element.addEventListener()` without consulting `Ch 40, p. 305` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 40, p. 305"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 40, p. 305"
  },
  {
    "id": "ref-javascript-016",
    "category": "javascript",
    "name": "Promise & async/await",
    "definition": "Structured asynchronous coordination resolving in the Microtask Queue.",
    "syntax": "async function load() { const data = await fetchJSON(); }",
    "parametersOrValues": [
      "try/catch error handling",
      "Promise.all / Promise.allSettled"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "Promise.resolve(42).then(v => console.log('Async:', v));"
    },
    "commonMistakes": [
      "Misusing `Promise & async/await` without consulting `Ch 42, p. 318` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 42, p. 318"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 42, p. 318"
  },
  {
    "id": "ref-javascript-017",
    "category": "javascript",
    "name": "fetch() + AbortController",
    "definition": "Standard promise-based HTTP client with timeout/cancellation control.",
    "syntax": "fetch(url, { signal: controller.signal })",
    "parametersOrValues": [
      "Check res.ok manually (HTTP 404/500 does not reject!)"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Always verify response.ok on fetch');"
    },
    "commonMistakes": [
      "Misusing `fetch() + AbortController` without consulting `Ch 45, p. 336` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 45, p. 336"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 45, p. 336"
  },
  {
    "id": "ref-javascript-018",
    "category": "javascript",
    "name": "JSON.parse() & JSON.stringify()",
    "definition": "Deserializes JSON text into objects and serializes back to UTF-8 JSON.",
    "syntax": "const obj = JSON.parse(raw);",
    "parametersOrValues": [
      "Wrap JSON.parse in try/catch"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log(JSON.stringify({ ok: true }));"
    },
    "commonMistakes": [
      "Misusing `JSON.parse() & JSON.stringify()` without consulting `Ch 45, p. 339` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 45, p. 339"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 45, p. 339"
  },
  {
    "id": "ref-javascript-019",
    "category": "javascript",
    "name": "localStorage",
    "definition": "Synchronous ~5MB origin-scoped string key-value store (not for secrets!).",
    "syntax": "localStorage.setItem('theme', 'dark');",
    "parametersOrValues": [
      "Visible to all scripts on origin"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Origin-scoped UI preference store');"
    },
    "commonMistakes": [
      "Misusing `localStorage` without consulting `Ch 46, p. 342` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 46, p. 342"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 46, p. 342"
  },
  {
    "id": "ref-javascript-020",
    "category": "javascript",
    "name": "eval() & new Function()",
    "definition": "DANGEROUS dynamic code compilation opening severe XSS/RCE risks.",
    "syntax": "// Avoid eval(userInput) — use JSON.parse()",
    "parametersOrValues": [
      "Never pass untrusted input"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Prefer structured data over eval()');"
    },
    "commonMistakes": [
      "Misusing `eval() & new Function()` without consulting `Ch 25 & 65, p. 390` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 25 & 65, p. 390"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 25 & 65, p. 390",
    "obsoleteWarning": "Security risk: eval() compiles arbitrary strings as code and is commonly blocked by strict Content-Security-Policy."
  },
  {
    "id": "ref-javascript-021",
    "category": "javascript",
    "name": "document.write()",
    "definition": "OBSOLETE blocking parser injection method that overwrites document if called late.",
    "syntax": "// Avoid document.write()",
    "parametersOrValues": [
      "Replaced by createElement / textContent"
    ],
    "exampleCode": {
      "html": "<div class=\"javascript-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Prefer DOM API createElement()');"
    },
    "commonMistakes": [
      "Misusing `document.write()` without consulting `Ch 65, p. 390` context or browser constraints."
    ],
    "relatedConcepts": [
      "JAVASCRIPT Standards",
      "Ch 65, p. 390"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m20-l01"
    ],
    "bookRef": "Ch 65, p. 390",
    "obsoleteWarning": "Legacy API that blocks HTML parsing and can blank loaded pages."
  },
  {
    "id": "ref-security-001",
    "category": "security",
    "name": "Same-Origin Policy (SOP)",
    "definition": "Core browser boundary blocking cross-origin JS from reading responses unless permitted by CORS.",
    "syntax": "Origin = (scheme, host, port)",
    "parametersOrValues": [
      "Allows simple navigation/embedding; isolates DOM & reads"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Origin:', location.origin);"
    },
    "commonMistakes": [
      "Misusing `Same-Origin Policy (SOP)` without consulting `Ch 28, p. 216` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 28, p. 216"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 28, p. 216"
  },
  {
    "id": "ref-security-002",
    "category": "security",
    "name": "Cross-Origin Resource Sharing (CORS)",
    "definition": "Server response headers opt-in allowing specific origins to read cross-origin responses.",
    "syntax": "Access-Control-Allow-Origin: https://app.example.com",
    "parametersOrValues": [
      "Never mix wildcard * with Allow-Credentials: true"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Verify ACAO headers on cross-origin APIs');"
    },
    "commonMistakes": [
      "Misusing `Cross-Origin Resource Sharing (CORS)` without consulting `Ch 28, p. 219` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 28, p. 219"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 28, p. 219"
  },
  {
    "id": "ref-security-003",
    "category": "security",
    "name": "Content-Security-Policy (CSP)",
    "definition": "HTTP header restricting permitted script, style, connect, and frame sources.",
    "syntax": "Content-Security-Policy: default-src 'self'; object-src 'none';",
    "parametersOrValues": [
      "Avoid 'unsafe-inline' & 'unsafe-eval'"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('CSP acts as defense-in-depth against XSS');"
    },
    "commonMistakes": [
      "Misusing `Content-Security-Policy (CSP)` without consulting `Ch 27, p. 208` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 27, p. 208"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 27, p. 208"
  },
  {
    "id": "ref-security-004",
    "category": "security",
    "name": "Cross-Site Scripting (XSS)",
    "definition": "Execution of attacker-controlled JavaScript inside a victim origin via Reflected, Stored, or DOM sinks.",
    "syntax": "Defense: el.textContent + strict CSP",
    "parametersOrValues": [
      "Escape by context: HTML text, attr, JS, URL"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Never assign untrusted input to innerHTML');"
    },
    "commonMistakes": [
      "Misusing `Cross-Site Scripting (XSS)` without consulting `Ch 25, p. 191` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 25, p. 191"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 25, p. 191"
  },
  {
    "id": "ref-security-005",
    "category": "security",
    "name": "Cross-Site Request Forgery (CSRF)",
    "definition": "Tricks victim's browser into sending authenticated cross-site state-changing requests via ambient cookies.",
    "syntax": "Set-Cookie: sid=...; SameSite=Lax; HttpOnly; Secure",
    "parametersOrValues": [
      "Verify Origin/Referer + anti-CSRF token + SameSite"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('GET must remain state-safe');"
    },
    "commonMistakes": [
      "Misusing `Cross-Site Request Forgery (CSRF)` without consulting `Ch 26, p. 200` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 26, p. 200"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 26, p. 200"
  },
  {
    "id": "ref-security-006",
    "category": "security",
    "name": "HttpOnly, Secure & SameSite Cookies",
    "definition": "Hardens browser session cookies against JS reading, cleartext sniffing, and CSRF.",
    "syntax": "Set-Cookie: id=abc; HttpOnly; Secure; SameSite=Lax",
    "parametersOrValues": [
      "HttpOnly hides from document.cookie"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Session cookies belong in HttpOnly flags');"
    },
    "commonMistakes": [
      "Misusing `HttpOnly, Secure & SameSite Cookies` without consulting `Ch 29, p. 224` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 29, p. 224"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 29, p. 224"
  },
  {
    "id": "ref-security-007",
    "category": "security",
    "name": "Clickjacking Defense",
    "definition": "Blocks invisible attacker iframes overlay tricks via frame-ancestors.",
    "syntax": "Content-Security-Policy: frame-ancestors 'none';",
    "parametersOrValues": [
      "X-Frame-Options: DENY legacy equivalent"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('frame-ancestors protects sensitive actions');"
    },
    "commonMistakes": [
      "Misusing `Clickjacking Defense` without consulting `Ch 29, p. 226` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 29, p. 226"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 29, p. 226"
  },
  {
    "id": "ref-security-008",
    "category": "security",
    "name": "iframe sandbox=\"allow-scripts\"",
    "definition": "Executes untrusted student code in an opaque null origin isolated from parent cookies/DOM.",
    "syntax": "<iframe sandbox=\"allow-scripts\" srcdoc=\"...\"></iframe>",
    "parametersOrValues": [
      "MUST omit allow-same-origin alongside allow-scripts"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Null origin sandbox isolates student code');"
    },
    "commonMistakes": [
      "Misusing `iframe sandbox=\"allow-scripts\"` without consulting `Ch 28 & 65, p. 220` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 28 & 65, p. 220"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 28 & 65, p. 220"
  },
  {
    "id": "ref-security-009",
    "category": "security",
    "name": "Input Validation vs Encoding",
    "definition": "Schema validation rejects bad shapes early; contextual output encoding prevents injection at sink.",
    "syntax": "Validate structure on server; encode per output context",
    "parametersOrValues": [
      "Allowlist > denylist"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Validate early, encode at final sink');"
    },
    "commonMistakes": [
      "Misusing `Input Validation vs Encoding` without consulting `Ch 24 & 31, p. 188` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 24 & 31, p. 188"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 24 & 31, p. 188"
  },
  {
    "id": "ref-security-010",
    "category": "security",
    "name": "Argon2id / bcrypt Password Hashing",
    "definition": "Slow, memory-hard, per-user salted one-way hashing for authentication credentials.",
    "syntax": "hash = argon2id(password, randomSalt16B)",
    "parametersOrValues": [
      "Never reversible encryption or fast SHA-256"
    ],
    "exampleCode": {
      "html": "<div class=\"security-demo\">Preview active</div>",
      "css": "body { font-family: system-ui; padding: 12px; }",
      "js": "console.log('Salt + slow KDF resists offline cracking');"
    },
    "commonMistakes": [
      "Misusing `Argon2id / bcrypt Password Hashing` without consulting `Ch 31 & 58, p. 241` context or browser constraints."
    ],
    "relatedConcepts": [
      "SECURITY Standards",
      "Ch 31 & 58, p. 241"
    ],
    "browserCompatibility": "Baseline Widely Available across modern Chromium, Firefox, and Safari.",
    "relatedLessonIds": [
      "m24-l01"
    ],
    "bookRef": "Ch 31 & 58, p. 241"
  },
  {
    "id": "ref-topic-100",
    "category": "html",
    "name": "Websites vs Webpages & Static vs Dynamic Sites",
    "definition": "A webpage is a single HTML document served over HTTP(S), whereas a website is a structured collection of linked webpages sharing an origin; static sites deliver fixed files as stored, while dynamic sites generate personalized responses per request.",
    "syntax": "<!-- Static landing file: index.html -->",
    "parametersOrValues": [
      "<!doctype html>",
      "Static site",
      "Dynamic response"
    ],
    "exampleCode": {
      "html": "<!-- Static landing file: index.html -->\n<!doctype html>\n<html lang=\"en\">\n  <head><meta charset=\"utf-8\"><title>Course Hub</title></head>\n  <body><h1>Static Page</h1><p>Served directly from disk or CDN.</p></body>\n</html>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Any HTML/CSS/JS sent to the browser is readable by the client; privacy requires server-side authorization."
    ],
    "relatedConcepts": [
      "web",
      "websites"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l01"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-101",
    "category": "html",
    "name": "Frontend, Backend & Client-Server Architecture",
    "definition": "Client-server architecture divides responsibilities across a network boundary: the frontend (client) renders UI and handles interaction, while the backend (server) enforces business invariants, authentication, and persistence.",
    "syntax": "<!-- Client submits form request to Server endpoint -->",
    "parametersOrValues": [
      "Frontend, Backend & Client-Server Architecture"
    ],
    "exampleCode": {
      "html": "<!-- Client submits form request to Server endpoint -->\n<form action=\"/api/submit\" method=\"POST\">\n  <label for=\"course\">Course Code</label>\n  <input id=\"course\" name=\"course\" value=\"CSE106\" required>\n  <button type=\"submit\">Enroll</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "A student can open DevTools or cURL and alter hidden input fields before sending the request."
    ],
    "relatedConcepts": [
      "web",
      "frontend,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l02"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-102",
    "category": "html",
    "name": "Anatomy of a URL (6 Parts & Encoding)",
    "definition": "A URL (`scheme://host:port/path?query#fragment`) identifies a resource location; the scheme, host, port, path, and query travel over the network, while `#fragment` remains inside the browser.",
    "syntax": "const u = new URL(\"https://www.example.com:443/blog/post.html?id=7&lang=en#comments\");",
    "parametersOrValues": [
      "Anatomy of a URL (6 Parts & Encoding)"
    ],
    "exampleCode": {
      "html": "<div id=\"url-out\">Inspecting URL parts...</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const u = new URL('https://www.example.com:443/blog/post.html?id=7#top');\ndocument.getElementById('url-out').textContent = `${u.protocol} // ${u.hostname} ${u.pathname} ${u.search} ${u.hash}`;"
    },
    "commonMistakes": [
      "Unencoded spaces or `&` inside parameter values break query parsing."
    ],
    "relatedConcepts": [
      "web",
      "anatomy"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l03"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-103",
    "category": "html",
    "name": "Domain Names, DNS, IP Addresses & Ports",
    "definition": "DNS (Domain Name System) translates human domain names into IPv4 (`A`) or IPv6 (`AAAA`) addresses; ports (80 HTTP, 443 HTTPS) identify which listening server process receives the packet.",
    "syntax": "$ dig +short example.com A",
    "parametersOrValues": [
      "Domain Names, DNS, IP Addresses & Ports"
    ],
    "exampleCode": {
      "html": "<p class=\"dns-demo\">DNS A Record: example.com -> 203.0.113.10:443</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Omitting `127.0.0.1:` exposes a local practice server to the entire hostel or campus LAN."
    ],
    "relatedConcepts": [
      "web",
      "domain"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l04"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-104",
    "category": "html",
    "name": "HTTP, HTTPS, Requests, Responses & HTTP/3",
    "definition": "HTTP is an application-layer request-response protocol; HTTPS wraps HTTP inside TLS for confidentiality, integrity, and server domain authentication.",
    "syntax": "GET /index.html HTTP/1.1",
    "parametersOrValues": [
      "HTTP, HTTPS, Requests, Responses & HTTP/3"
    ],
    "exampleCode": {
      "html": "<pre class=\"http-box\">GET /index.html HTTP/1.1 -> 200 OK (text/html)</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Phishing domains obtain free TLS certificates too; HTTPS proves identity/encryption for that domain, not honesty."
    ],
    "relatedConcepts": [
      "web",
      "http,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l05"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-105",
    "category": "html",
    "name": "HTTP Methods & Status Code Families",
    "definition": "Status codes group outcomes into 1xx (info), 2xx (200 OK, 201 Created, 204 No Content), 3xx (301/302 redirect, 304 Not Modified), 4xx (400/401/403/404 client error), and 5xx (500 server error).",
    "syntax": "200 OK          // Resource retrieved cleanly",
    "parametersOrValues": [
      "HTTP Methods & Status Code Families"
    ],
    "exampleCode": {
      "html": "<ul id=\"codes\"><li><strong>200 OK</strong>: Success</li><li><strong>404 Not Found</strong>: Missing resource</li></ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Changing server state with GET lets pre-fetchers or image links trigger destructive mutations."
    ],
    "relatedConcepts": [
      "web",
      "http"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l06"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-106",
    "category": "html",
    "name": "Request/Response Headers & HTTP Caching",
    "definition": "HTTP headers are key-value metadata lines sent before the body; `Cache-Control`, `ETag`, and `If-None-Match` let browsers reuse unchanged static assets without re-downloading.",
    "syntax": "Cache-Control: max-age=31536000, immutable   # Hashed assets (app.9f3a.css)",
    "parametersOrValues": [
      "Request/Response Headers & HTTP Caching"
    ],
    "exampleCode": {
      "html": "<div class=\"cache-card\"><code>Cache-Control: max-age=3600</code> vs <code>no-store</code></div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Shared CDNs or proxies can cache one student's private page and serve it to another."
    ],
    "relatedConcepts": [
      "web",
      "request/response"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l07"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-107",
    "category": "html",
    "name": "Browsers, Engines & Web Standards (HTML/CSS/JS Trio)",
    "definition": "HTML expresses document structure (WHATWG Living Standard), CSS defines visual presentation (W3C CSSWG), and JavaScript implements behavior (ECMA TC39).",
    "syntax": "<article class=\"lesson-card\">",
    "parametersOrValues": [
      "Browsers, Engines & Web Standards (HTML/CSS/JS Trio)"
    ],
    "exampleCode": {
      "html": "<article class=\"lesson-card\">\n  <h2>Three Web Languages</h2>\n  <p>HTML builds structure; CSS paints layout; JS wires interactivity.</p>\n</article>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Uses a non-focusable generic div with inline CSS and inline JS instead of a standard accessible `<a>` link."
    ],
    "relatedConcepts": [
      "web",
      "browsers,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l08"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-108",
    "category": "html",
    "name": "Browser Critical Rendering Pipeline (DOM & CSSOM)",
    "definition": "The rendering pipeline parses HTML into the DOM, parses CSS into the CSSOM, merges visible nodes into the Render Tree, computes Layout geometry, Paints pixels into layers, and Composites on the GPU.",
    "syntax": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->",
    "parametersOrValues": [
      "Browser Critical Rendering Pipeline (DOM & CSSOM)"
    ],
    "exampleCode": {
      "html": "<!-- Step 1: HTML -> DOM | Step 2: CSS -> CSSOM | Step 3: Render Tree -->\n<div class=\"pill\">GPU Composited Layer</div>",
      "css": ".pill { display: inline-block; padding: 8px 16px; background: #2451e6; color: #fff; border-radius: 999px; transition: transform 150ms; }\n.pill:hover { transform: translateY(-2px); }",
      "js": ""
    },
    "commonMistakes": [
      "Animating `left` or `width` forces full Layout recalculation on every frame."
    ],
    "relatedConcepts": [
      "web",
      "browser"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l09"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-109",
    "category": "html",
    "name": "Browser Developer Tools & Debugging Workflow",
    "definition": "DevTools Panels (Elements, Console, Network, Sources, Application, Lighthouse) expose the browser's live state—often differing from raw View Source after parser recovery or DOM scripts run.",
    "syntax": "// Run in DevTools Console:",
    "parametersOrValues": [
      "Browser Developer Tools & Debugging Workflow"
    ],
    "exampleCode": {
      "html": "<p id=\"compat\">Check compat mode</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('compat').textContent = 'document.compatMode = ' + document.compatMode;"
    },
    "commonMistakes": [
      "View Source shows raw initial HTML before scripts mutate nodes or CSS applies."
    ],
    "relatedConcepts": [
      "web",
      "browser"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l10"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-110",
    "category": "html",
    "name": "VS Code, Live Server, File Extensions & Paths",
    "definition": "Relative paths (`css/style.css`, `../index.html`) resolve from the current file's directory, whereas root-relative paths (`/css/style.css`) resolve from the web server root.",
    "syntax": "<!-- Project: my-website/index.html linking css/ and js/ -->",
    "parametersOrValues": [
      "VS Code, Live Server, File Extensions & Paths"
    ],
    "exampleCode": {
      "html": "<nav class=\"site-nav\">\n  <a href=\"index.html\">Home</a> · <a href=\"about.html\">About</a> · <a href=\"contact.html\">Contact</a>\n</nav>\n<p>Linked css/style.css + js/script.js cleanly.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Local disk filesystem paths fail completely when hosted on a server or opened on another device."
    ],
    "relatedConcepts": [
      "web",
      "vs"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l11"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-111",
    "category": "html",
    "name": "Project Organization & Basic Git Workflow",
    "definition": "Standard multi-page project layout (`index.html`, `about.html`, `contact.html`, `css/style.css`, `js/script.js`, `images/`, `assets/`) paired with Git commits provides clean asset boundaries and version rollback.",
    "syntax": "my-website/",
    "parametersOrValues": [
      "Project Organization & Basic Git Workflow"
    ],
    "exampleCode": {
      "html": "<pre>my-website/\n  index.html\n  about.html\n  contact.html\n  css/style.css\n  js/script.js</pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Commits `.env` secrets, OS junk, and huge `node_modules` folders permanently into Git history."
    ],
    "relatedConcepts": [
      "web",
      "project"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m01-l12"
    ],
    "bookRef": "Ch 1, 65, pp. 7-15"
  },
  {
    "id": "ref-topic-112",
    "category": "html",
    "name": "HTML Document Structure & DOCTYPE Modes",
    "definition": "`<!DOCTYPE html>` instructs the browser parser to render in Standards Mode rather than legacy Quirks Mode, wrapping metadata in `<head>` and visible content in `<body>` inside `<html lang=\"en\">`.",
    "syntax": "<!DOCTYPE html>",
    "parametersOrValues": [
      "HTML Document Structure & DOCTYPE Modes"
    ],
    "exampleCode": {
      "html": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello, world</h1>\n</body>\n</html>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Missing `<!DOCTYPE html>` triggers Quirks Mode layout incompatibilities across browsers."
    ],
    "relatedConcepts": [
      "html",
      "html"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l01"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-113",
    "category": "html",
    "name": "Tags vs Elements, Opening & Closing Pairs",
    "definition": "An HTML element consists of a start tag (`<tag>`), optional attributes, content/children, and a matching end tag (`</tag>`), parsed into a DOM node.",
    "syntax": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
    "parametersOrValues": [
      "Tags vs Elements, Opening & Closing Pairs"
    ],
    "exampleCode": {
      "html": "<p class=\"lead\">This complete paragraph from start to end tag is one <strong>element</strong>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Overlapping close tags violate LIFO nesting order and produce unexpected DOM trees."
    ],
    "relatedConcepts": [
      "html",
      "tags"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l02"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-114",
    "category": "html",
    "name": "Attributes, Quoted Values & Boolean Attributes",
    "definition": "Attributes configure elements inside start tags; boolean attributes (`disabled`, `required`, `hidden`, `defer`, `checked`) evaluate true whenever present regardless of value text.",
    "syntax": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>",
    "parametersOrValues": [
      "Attributes, Quoted Values & Boolean Attributes"
    ],
    "exampleCode": {
      "html": "<button type=\"button\" id=\"save-btn\" class=\"btn\" disabled>Locked</button>\n<input type=\"email\" required placeholder=\"you@example.edu\">",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Any value on a boolean attribute activates it; the button stays disabled."
    ],
    "relatedConcepts": [
      "html",
      "attributes,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l03"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-115",
    "category": "html",
    "name": "Global Attributes (id, class, data-*, hidden, inert)",
    "definition": "Global attributes (`id`, `class`, `title`, `hidden`, `lang`, `dir`, `tabindex`, `data-*`, `inert`) attach unique identity, shared classes, metadata, focus rules, or disabled interaction subtrees to any element.",
    "syntax": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">",
    "parametersOrValues": [
      "Global Attributes (id, class, data-*, hidden, inert)"
    ],
    "exampleCode": {
      "html": "<section id=\"profile-card\" class=\"card active\" data-student-id=\"cse-104\" lang=\"en\">\n  <h2>Asha Rao</h2>\n  <p hidden>Draft note</p>\n</section>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Duplicate `id` values violate uniqueness and break `<label for>` and `getElementById` lookups."
    ],
    "relatedConcepts": [
      "html",
      "global"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l04"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-116",
    "category": "html",
    "name": "Void Elements (Self-Closing vs Div Mistakes)",
    "definition": "Void elements (`area`, `base`, `br`, `col`, `embed`, `hr`, `img`, `input`, `link`, `meta`, `source`, `track`, `wbr`) cannot have children or closing tags in HTML5.",
    "syntax": "<label for=\"u\">Username</label><br>",
    "parametersOrValues": [
      "Void Elements (Self-Closing vs Div Mistakes)"
    ],
    "exampleCode": {
      "html": "<label for=\"u\">Username</label><br>\n<input id=\"u\" type=\"text\">\n<hr>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "HTML ignores `/` on non-void elements like `div` and `span`, leaving them unclosed."
    ],
    "relatedConcepts": [
      "html",
      "void"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l05"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-117",
    "category": "html",
    "name": "HTML Nesting Rules & Content Models (Ch 35)",
    "definition": "Content models specify legal parent-child relationships in WHATWG HTML; for example `<p>` accepts phrasing content only, and interactive controls (`<a>`, `<button>`) cannot nest inside each other.",
    "syntax": "<article>",
    "parametersOrValues": [
      "HTML Nesting Rules & Content Models (Ch 35)"
    ],
    "exampleCode": {
      "html": "<article>\n  <h2>Notice</h2>\n  <p>Read the <strong>guidelines</strong> carefully.</p>\n</article>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "The HTML parser auto-closes `<p>` before `<div>`, leaving 'Continuation' orphaned outside."
    ],
    "relatedConcepts": [
      "html",
      "html"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l06"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-118",
    "category": "html",
    "name": "HTML Comments & Production Security Hygiene",
    "definition": "HTML comments (`<!-- ... -->`) document intent in source markup without rendering, cannot be nested, and remain fully visible in View Source.",
    "syntax": "<!-- Primary curriculum container -->",
    "parametersOrValues": [
      "HTML Comments & Production Security Hygiene"
    ],
    "exampleCode": {
      "html": "<div class=\"demo\">\n  <h2>HTML Comments & Production Security Hygiene</h2>\n  <p id=\"out\">Live demonstration container</p>\n</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Any visitor can press Ctrl+U and read HTML comments during passive reconnaissance."
    ],
    "relatedConcepts": [
      "html",
      "html"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l07"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-119",
    "category": "html",
    "name": "HTML Entities & Output Encoding Foundations",
    "definition": "Character references (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&#39;`, `&copy;`, `&nbsp;`, `&#8377;`) represent reserved or special Unicode symbols unambiguously.",
    "syntax": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
    "parametersOrValues": [
      "HTML Entities & Output Encoding Foundations"
    ],
    "exampleCode": {
      "html": "<p>Write <code>&lt;p&gt;Hello&lt;/p&gt;</code> &mdash; Fee: &#8377;500 &copy; 2026</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Unencoded `<p>` is parsed as an actual nested paragraph element instead of literal code text."
    ],
    "relatedConcepts": [
      "html",
      "html"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l08"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-120",
    "category": "html",
    "name": "Document Language (`lang`), Direction (`dir`) & Charset",
    "definition": "`<meta charset=\"UTF-8\">` must appear within the first 1024 bytes, `<html lang=\"en\">` sets BCP-47 pronunciation/hypenation hints, and `dir=\"ltr|rtl|auto\"` controls text flow.",
    "syntax": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
    "parametersOrValues": [
      "Document Language (`lang`), Direction (`dir`) & Charset"
    ],
    "exampleCode": {
      "html": "<p lang=\"en\">Welcome to the lab: <span lang=\"hi\" dir=\"ltr\">नमस्ते</span></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Missing `<meta charset=\"UTF-8\">` and `lang` attribute leads to mojibake and poor accessibility."
    ],
    "relatedConcepts": [
      "html",
      "document"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l09"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-121",
    "category": "html",
    "name": "Everything Inside `<head>`, Metadata, Title & Favicon",
    "definition": "Metadata elements (`<title>`, `<meta name=\"viewport\">`, `<meta name=\"description\">`, `<link rel=\"icon\">`, `<link rel=\"stylesheet\">`) configure document behavior, SEO snippets, mobile scaling, and asset loading.",
    "syntax": "<head>",
    "parametersOrValues": [
      "Everything Inside `<head>`, Metadata, Title & Favicon"
    ],
    "exampleCode": {
      "html": "<p>Head metadata configured cleanly: UTF-8, responsive viewport, favicon, and SEO title.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Disabling pinch-zoom (`user-scalable=no` or `maximum-scale=1`) fails WCAG 2.2 accessibility."
    ],
    "relatedConcepts": [
      "html",
      "everything"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l10"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-122",
    "category": "html",
    "name": "Script Loading: Blocking, `async`, `defer` & `type=\"module\"`",
    "definition": "`defer` downloads scripts in parallel and executes them in document order after HTML parsing completes; `async` runs immediately upon arrival out of order; `type=\"module\"` defers automatically with ES module scope.",
    "syntax": "<script src=\"analytics.js\" async></script>",
    "parametersOrValues": [
      "Script Loading: Blocking, `async`, `defer` & `type=\"module\"`"
    ],
    "exampleCode": {
      "html": "<p id=\"status\">Deferred scripts execute after DOM elements exist.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Parser halts and `document.querySelector('#btn')` inside `dom-init.js` returns `null` because `<body>` hasn't parsed yet."
    ],
    "relatedConcepts": [
      "html",
      "script"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l11"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-123",
    "category": "html",
    "name": "Block vs Inline Elements, HTML Parsing & Error Recovery",
    "definition": "Block-level/flow elements start new vertical lines spanning available width, while inline/phrasing elements sit inside text runs; WHATWG parsing recovers malformed markup deterministically without halting.",
    "syntax": "<div class=\"block-box\">Block container (starts new line)</div>",
    "parametersOrValues": [
      "Block vs Inline Elements, HTML Parsing & Error Recovery"
    ],
    "exampleCode": {
      "html": "<div class=\"block-box\">Block container (starts new line)</div>\n<p>Inline <span class=\"tag\">span</span> flows inside text.</p>",
      "css": ".block-box { background: #ebf0fe; padding: 8px; border-radius: 6px; margin-bottom: 8px; }\n.tag { background: #fef3c7; padding: 2px 6px; border-radius: 4px; }",
      "js": ""
    },
    "commonMistakes": [
      "Violates phrasing content rules and causes unpredictable CSS inheritance."
    ],
    "relatedConcepts": [
      "html",
      "block"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m02-l12"
    ],
    "bookRef": "Ch 2, 35, pp. 16-26, 279-282"
  },
  {
    "id": "ref-topic-124",
    "category": "html",
    "name": "Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)",
    "definition": "Headings (`<h1>` through `<h6>`) establish hierarchical document structure; `<hgroup>` pairs a primary heading with secondary taglines.",
    "syntax": "<header>",
    "parametersOrValues": [
      "Heading Hierarchy (`<h1>`–`<h6>` & `<hgroup>`)"
    ],
    "exampleCode": {
      "html": "<header>\n  <h1>Computer Networks</h1>\n  <h2>Transport Layer</h2>\n  <h3>TCP Handshake</h3>\n</header>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Skipping heading ranks confuses assistive technology outline announcements."
    ],
    "relatedConcepts": [
      "html",
      "heading"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l01"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-125",
    "category": "html",
    "name": "Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace",
    "definition": "`<p>` encloses a prose paragraph, `<br>` forces a semantic line break inside content (address/poem), `<hr>` denotes a thematic break, and `<wbr>` suggests safe wrap points in long strings.",
    "syntax": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>",
    "parametersOrValues": [
      "Paragraphs, Line Breaks (`<br>`), `<hr>` & Whitespace"
    ],
    "exampleCode": {
      "html": "<p>South Asian University<br>Maidan Garhi, New Delhi</p>\n<hr>\n<p>Long URL wrap: https://example.edu/<wbr>courses/<wbr>web-design</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Presentational `<br>` chains pollute screen-reader output and ignore responsive CSS rhythm."
    ],
    "relatedConcepts": [
      "html",
      "paragraphs,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l02"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-126",
    "category": "html",
    "name": "`<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting",
    "definition": "`<strong>` conveys urgent importance and `<em>` marks vocal stress (changing sentence meaning), while `<b>` highlights keywords without importance and `<i>` marks alternate voice/technical terms; `<mark>` highlights reference matches.",
    "syntax": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
    "parametersOrValues": [
      "`<strong>` & `<em>` vs `<b>` & `<i>` and Text Highlighting"
    ],
    "exampleCode": {
      "html": "<p>You <em>must</em> back up data before <strong>deleting the database</strong>. Search matched <mark>HTML5</mark>.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Misses semantic urgency conveyed by `<strong>`."
    ],
    "relatedConcepts": [
      "html",
      "`<strong>`"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l03"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-127",
    "category": "html",
    "name": "Superscript, Subscript, Inserted & Deleted Text",
    "definition": "`<sub>` and `<sup>` format chemical/mathematical sub- and superscripts; `<del>` and `<ins>` record document edits, while `<s>` marks no-longer-accurate text.",
    "syntax": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>",
    "parametersOrValues": [
      "Superscript, Subscript, Inserted & Deleted Text"
    ],
    "exampleCode": {
      "html": "<p>Formula: H<sub>2</sub>O and E = mc<sup>2</sup></p>\n<p>Tuition fee: <del>₹2500</del> <ins>₹1800</ins></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Stripping CSS turns H2O into flat text instead of semantic subscript."
    ],
    "relatedConcepts": [
      "html",
      "superscript,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l04"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-128",
    "category": "html",
    "name": "Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`",
    "definition": "`<q>` handles inline quotes, `<blockquote>` cites long blocks with `cite` URL, `<cite>` names a creative work, `<abbr title>` expands acronyms, and `<time datetime>` encodes ISO dates.",
    "syntax": "<blockquote cite=\"https://html.spec.whatwg.org\">",
    "parametersOrValues": [
      "Quotations (`<q>`, `<blockquote>`, `<cite>`) & `<abbr>` / `<time>`"
    ],
    "exampleCode": {
      "html": "<blockquote cite=\"https://html.spec.whatwg.org\">\n  <p><abbr title=\"HyperText Markup Language\">HTML</abbr> is a living standard.</p>\n</blockquote>\n<p>Published <time datetime=\"2026-11-01\">1 Nov 2026</time></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Uses visual italics instead of `<cite>` and `<q>`."
    ],
    "relatedConcepts": [
      "html",
      "quotations"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l05"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-129",
    "category": "html",
    "name": "Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)",
    "definition": "`<code>` marks code fragments, `<kbd>` marks user keystrokes, `<samp>` marks sample program output, `<var>` marks variables, and `<pre>` preserves whitespace and line breaks.",
    "syntax": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>",
    "parametersOrValues": [
      "Code Elements (`<code>`, `<kbd>`, `<samp>`, `<var>`, `<pre>`)"
    ],
    "exampleCode": {
      "html": "<p>Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> after editing <code>style.css</code>.</p>\n<pre><code>let status = <samp>200</samp>;</code></pre>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "HTML collapses whitespace inside `<div>`, ruining indentation."
    ],
    "relatedConcepts": [
      "html",
      "code"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l06"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-130",
    "category": "html",
    "name": "Anchor Elements (`<a>`): Internal, External, Fragment & Special Links",
    "definition": "The `<a>` anchor with an `href` destination enables keyboard-focusable navigation; external `_blank` links must include `rel=\"noopener noreferrer\"` against reverse tabnabbing.",
    "syntax": "<nav>",
    "parametersOrValues": [
      "Anchor Elements (`<a>`): Internal, External, Fragment & Special Links"
    ],
    "exampleCode": {
      "html": "<nav>\n  <a href=\"#details\">Jump to Details</a>\n  <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Docs</a>\n  <a href=\"mailto:lab@example.edu\">Email Lab</a>\n  <a href=\"tel:+911124122500\">Call Dept</a>\n</nav>\n<section id=\"details\"><p>Details section</p></section>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Exposes `window.opener` on older browsers (reverse tabnabbing attack) and lacks user indication."
    ],
    "relatedConcepts": [
      "html",
      "anchor"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l07"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-131",
    "category": "html",
    "name": "Download Links & Safe URL Validation",
    "definition": "`download=\"filename.ext\"` prompts the browser to save same-origin resources; dynamic `href` targets must allow-list `http:`/`https:` schemes to reject `javascript:` payloads.",
    "syntax": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
    "parametersOrValues": [
      "Download Links & Safe URL Validation"
    ],
    "exampleCode": {
      "html": "<a href=\"syllabus.pdf\" download=\"SAU-WebDesign-Syllabus.pdf\" type=\"application/pdf\">Download PDF</a>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Executes arbitrary JavaScript in the site origin when clicked."
    ],
    "relatedConcepts": [
      "html",
      "download"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l08"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-132",
    "category": "html",
    "name": "Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`",
    "definition": "`<img src alt width height loading=\"lazy\">` embeds raster/vector graphics with reserved aspect dimensions to avoid CLS; `<figure>` + `<figcaption>` binds self-contained media to its caption.",
    "syntax": "<figure>",
    "parametersOrValues": [
      "Images, Meaningful `alt` Text & `<figure>` / `<figcaption>`"
    ],
    "exampleCode": {
      "html": "<figure>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='80'%3E%3Crect width='220' height='80' fill='%232451e6' rx='8'/%3E%3Ctext x='18' y='45' fill='white' font-family='sans-serif'%3EDiagram Preview%3C/text%3E%3C/svg%3E\" alt=\"Blue architecture block diagram\" width=\"220\" height=\"80\">\n  <figcaption>Figure 1: Client-server request flow.</figcaption>\n</figure>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Fails WCAG 1.1.1 (no `alt`) and triggers layout shift while loading."
    ],
    "relatedConcepts": [
      "html",
      "images,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l09"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-133",
    "category": "html",
    "name": "Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)",
    "definition": "`srcset` + `sizes` lets the browser pick the best resolution for the viewport/DPR, while `<picture>` with `<source>` provides art-direction cropping and modern format fallbacks (`AVIF`/`WebP`).",
    "syntax": "<picture>",
    "parametersOrValues": [
      "Responsive Images (`srcset`, `sizes`, `<picture>` & `<source>`)"
    ],
    "exampleCode": {
      "html": "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"hero-wide.webp\" type=\"image/webp\">\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='100'%3E%3Crect width='320' height='100' fill='%230f766e'/%3E%3Ctext x='16' y='55' fill='white' font-family='sans-serif'%3EResponsive Image Slot%3C/text%3E%3C/svg%3E\" alt=\"Responsive campus banner\" width=\"320\" height=\"100\">\n</picture>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Downloads multi-megabyte pixels only to shrink them to 300px on mobile."
    ],
    "relatedConcepts": [
      "html",
      "responsive"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l10"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-134",
    "category": "html",
    "name": "Audio, Video & Accessible Captions (`<track>`)",
    "definition": "`<audio>` and `<video>` take `controls`, `preload`, and nested `<source>` fallbacks; `<track kind=\"captions\" srclang=\"en\" label=\"English\">` delivers WebVTT captions.",
    "syntax": "<figure>",
    "parametersOrValues": [
      "Audio, Video & Accessible Captions (`<track>`)"
    ],
    "exampleCode": {
      "html": "<figure>\n  <audio controls preload=\"metadata\">\n    <source src=\"lecture.ogg\" type=\"audio/ogg\">\n    <source src=\"lecture.mp3\" type=\"audio/mpeg\">\n    Audio lecture unavailable.\n  </audio>\n  <figcaption>Lecture 1 audio summary (captions supported via track element).</figcaption>\n</figure>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Browsers block unmuted autoplay and users lack play/pause controls or captions."
    ],
    "relatedConcepts": [
      "html",
      "audio,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l11"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-135",
    "category": "html",
    "name": "Image Maps (`<map>`, `<area>`) & Keyboard Alternatives",
    "definition": "`<img usemap=\"#name\">` pairs with `<map name=\"name\">` and `<area shape coords href alt>` to create coordinate regions with text links as fallback.",
    "syntax": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">",
    "parametersOrValues": [
      "Image Maps (`<map>`, `<area>`) & Keyboard Alternatives"
    ],
    "exampleCode": {
      "html": "<img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='80'%3E%3Crect width='120' height='80' fill='%231d4ed8'/%3E%3Crect x='120' width='120' height='80' fill='%230f766e'/%3E%3C/svg%3E\" usemap=\"#zones\" alt=\"Two clickable lab zones\" width=\"240\" height=\"80\">\n<map name=\"zones\">\n  <area shape=\"rect\" coords=\"0,0,120,80\" href=\"#left\" alt=\"HTML Zone\">\n  <area shape=\"rect\" coords=\"120,0,240,80\" href=\"#right\" alt=\"CSS Zone\">\n</map>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Missing `alt` on `<area>` creates an unlabeled link in screen readers."
    ],
    "relatedConcepts": [
      "html",
      "image"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l12"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-136",
    "category": "html",
    "name": "Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)",
    "definition": "`<iframe>` nests another HTML document; adding `sandbox` drops privileges (scripts, forms, popups, same-origin) unless explicitly re-enabled.",
    "syntax": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
    "parametersOrValues": [
      "Sandboxed `<iframe>` & Safe Embeds (`<object>`/`<embed>`)"
    ],
    "exampleCode": {
      "html": "<iframe title=\"Sandboxed Student Demo\" sandbox=\"allow-scripts\" srcdoc=\"<p style='font-family:sans-serif'>Isolated iframe preview</p>\" width=\"100%\" height=\"90\"></iframe>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Grants unrestricted top navigation, modals, scripts, and lacks accessible `title`."
    ],
    "relatedConcepts": [
      "html",
      "sandboxed"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l13"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-137",
    "category": "html",
    "name": "Inline SVG Fundamentals & Crisp Vector Icons",
    "definition": "`<svg viewBox=\"0 0 w h\">` embeds resolution-independent shapes (`<rect>`, `<circle>`, `<path>`, `<line>`) inspectable in the DOM and themeable via CSS `currentColor`.",
    "syntax": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">",
    "parametersOrValues": [
      "Inline SVG Fundamentals & Crisp Vector Icons"
    ],
    "exampleCode": {
      "html": "<svg width=\"140\" height=\"60\" viewBox=\"0 0 140 60\" role=\"img\" aria-label=\"Green check badge\">\n  <rect x=\"2\" y=\"2\" width=\"136\" height=\"56\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2\"/>\n  <path d=\"M24 31 L34 41 L52 21\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n  <text x=\"64\" y=\"35\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#14532d\">Verified</text>\n</svg>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Raster icons blur under DPI scaling and cannot inherit CSS `currentColor`."
    ],
    "relatedConcepts": [
      "html",
      "inline"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m03-l14"
    ],
    "bookRef": "Ch 3, 4, 5, pp. 27-45"
  },
  {
    "id": "ref-topic-138",
    "category": "html",
    "name": "Unordered Lists (`<ul>` & `<li>`)",
    "definition": "`<ul>` represents an unordered bullet list whose direct children must be `<li>` elements.",
    "syntax": "<ul>",
    "parametersOrValues": [
      "Unordered Lists (`<ul>` & `<li>`)"
    ],
    "exampleCode": {
      "html": "<ul>\n  <li>Semantic HTML5</li>\n  <li>CSS Layout</li>\n  <li>DOM Scripting</li>\n</ul>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Only `<li>` (or script-supporting elements) may be direct children of `<ul>`/`<ol>`."
    ],
    "relatedConcepts": [
      "html",
      "unordered"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l01"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-139",
    "category": "html",
    "name": "Ordered Lists (`<ol>`, `start`, `type`, `reversed`)",
    "definition": "`<ol>` renders sequential items controlled by `start`, `type` (`1`, `a`, `A`, `i`, `I`), `reversed`, or per-item `value` attributes.",
    "syntax": "<ol start=\"3\" type=\"1\">",
    "parametersOrValues": [
      "Ordered Lists (`<ol>`, `start`, `type`, `reversed`)"
    ],
    "exampleCode": {
      "html": "<ol start=\"3\" type=\"1\">\n  <li>Parse CSS rules</li>\n  <li>Build Render Tree</li>\n  <li>Compute Layout</li>\n</ol>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Loses list semantics and automatic numbering."
    ],
    "relatedConcepts": [
      "html",
      "ordered"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l02"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-140",
    "category": "html",
    "name": "Description Lists (`<dl>`, `<dt>`, `<dd>`)",
    "definition": "`<dl>` pairs terms (`<dt>`) with one or more descriptions (`<dd>`), ideal for definitions and metadata key-value tables.",
    "syntax": "<dl>",
    "parametersOrValues": [
      "Description Lists (`<dl>`, `<dt>`, `<dd>`)"
    ],
    "exampleCode": {
      "html": "<dl>\n  <dt>DOM</dt>\n  <dd>Document Object Model tree built by the HTML parser.</dd>\n  <dt>CSSOM</dt>\n  <dd>CSS Object Model mapping computed style rules.</dd>\n</dl>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Missing semantic key-value association."
    ],
    "relatedConcepts": [
      "html",
      "description"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l03"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-141",
    "category": "html",
    "name": "Nested Lists & Multi-Level Navigation Menus",
    "definition": "A nested list must always be placed inside an `<li>` element of its parent `<ul>` or `<ol>`, never directly as a sibling inside `<ul>`.",
    "syntax": "<nav aria-label=\"Course menu\">",
    "parametersOrValues": [
      "Nested Lists & Multi-Level Navigation Menus"
    ],
    "exampleCode": {
      "html": "<nav aria-label=\"Course menu\">\n  <ul>\n    <li><a href=\"#html\">HTML</a>\n      <ul>\n        <li><a href=\"#forms\">Forms</a></li>\n        <li><a href=\"#tables\">Tables</a></li>\n      </ul>\n    </li>\n  </ul>\n</nav>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "`<ul>` cannot be a direct child of another `<ul>`."
    ],
    "relatedConcepts": [
      "html",
      "nested"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l04"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-142",
    "category": "html",
    "name": "Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)",
    "definition": "`<table>` wraps an optional descriptive `<caption>`, table rows (`<tr>`), semantic header cells (`<th>`), and data cells (`<td>`).",
    "syntax": "<table>",
    "parametersOrValues": [
      "Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)"
    ],
    "exampleCode": {
      "html": "<table>\n  <caption>CSE106 Internal Marks</caption>\n  <tr><th scope=\"col\">Student</th><th scope=\"col\">Score</th></tr>\n  <tr><td>Aman</td><td>92</td></tr>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; } th { background: #f1f5f9; }",
      "js": ""
    },
    "commonMistakes": [
      "Uses `<td>` + `<b>` instead of semantic `<th scope=\"col\">` headers."
    ],
    "relatedConcepts": [
      "html",
      "data"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l05"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-143",
    "category": "html",
    "name": "Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`",
    "definition": "`<thead>` holds column headings, `<tbody>` wraps main data rows, `<tfoot>` holds column totals, and `<colgroup>`/`<col>` style whole columns cleanly.",
    "syntax": "<table>",
    "parametersOrValues": [
      "Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`"
    ],
    "exampleCode": {
      "html": "<table>\n  <caption>Semester Fee Breakdown</caption>\n  <colgroup><col><col style=\"background:#f8fafc\"></colgroup>\n  <thead><tr><th scope=\"col\">Item</th><th scope=\"col\">Amount</th></tr></thead>\n  <tbody><tr><td>Lab</td><td>₹1200</td></tr></tbody>\n  <tfoot><tr><th scope=\"row\">Total</th><td>₹1200</td></tr></tfoot>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Bare text or orphan cells directly inside `<table>` get ejected above the table by parser error recovery."
    ],
    "relatedConcepts": [
      "html",
      "row"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l06"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-144",
    "category": "html",
    "name": "Merging Cells with `colspan` & `rowspan` (University Timetable)",
    "definition": "`colspan=\"n\"` merges a cell horizontally across `n` columns; `rowspan=\"n\"` merges vertically across `n` rows—omitting displaced cells in subsequent rows.",
    "syntax": "<table>",
    "parametersOrValues": [
      "Merging Cells with `colspan` & `rowspan` (University Timetable)"
    ],
    "exampleCode": {
      "html": "<table>\n  <caption>Monday Timetable</caption>\n  <thead><tr><th>Time</th><th>09:30</th><th>10:30</th></tr></thead>\n  <tbody>\n    <tr><th scope=\"row\">CSE-A</th><td colspan=\"2\">Web Design Lab (2 hrs)</td></tr>\n    <tr><th scope=\"row\" rowspan=\"2\">Room</th><td>Hall 1</td><td>Lab 3</td></tr>\n    <tr><td>Theory</td><td>Practical</td></tr>\n  </tbody>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #94a3b8; padding: 8px; text-align: center; }",
      "js": ""
    },
    "commonMistakes": [
      "Adding unadjusted cells after `colspan=\"2\"` creates 4 columns inside a 3-column grid."
    ],
    "relatedConcepts": [
      "html",
      "merging"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l07"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-145",
    "category": "html",
    "name": "Accessible Tables (`scope`, `headers`/`id`) & CSV Security",
    "definition": "`scope=\"col|row|colgroup|rowgroup\"` maps headers to cells in assistive tech; complex multi-level headers use `headers=\"id1 id2\"`.",
    "syntax": "<table>",
    "parametersOrValues": [
      "Accessible Tables (`scope`, `headers`/`id`) & CSV Security"
    ],
    "exampleCode": {
      "html": "<table>\n  <caption>Student Marks</caption>\n  <thead><tr><th scope=\"col\">ID</th><th scope=\"col\">HTML</th><th scope=\"col\">CSS</th></tr></thead>\n  <tbody><tr><th scope=\"row\">24CSE01</th><td>94</td><td>91</td></tr></tbody>\n</table>",
      "css": "table { border-collapse: collapse; width: 100%; } th, td { border: 1px solid #cbd5e1; padding: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Stored `<img onerror=...>` inside a student name executes in the viewer's browser."
    ],
    "relatedConcepts": [
      "html",
      "accessible"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l08"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-146",
    "category": "html",
    "name": "Responsive Data Tables on Mobile Viewports",
    "definition": "Wrap wide tables in a scrollable `<div class=\"table-wrap\">` with `overflow-x: auto`, or stack cells below a breakpoint using `data-label` + `td::before { content: attr(data-label) }`.",
    "syntax": "<div style=\"overflow-x:auto\">",
    "parametersOrValues": [
      "Responsive Data Tables on Mobile Viewports"
    ],
    "exampleCode": {
      "html": "<div style=\"overflow-x:auto\">\n  <table style=\"min-width:500px;border-collapse:collapse\">\n    <caption>Course Comparison</caption>\n    <thead><tr><th>Track</th><th>Hours</th><th>Exam</th></tr></thead>\n    <tbody><tr><td>Core A</td><td>45h</td><td>70 Marks</td></tr></tbody>\n  </table>\n</div>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Forces the entire mobile viewport to scroll sideways and clips text."
    ],
    "relatedConcepts": [
      "html",
      "responsive"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l09"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-147",
    "category": "html",
    "name": "Lists & Tables Project: Academic Marksheet & Course Catalog",
    "definition": "Production academic tables integrate `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `scope`, `border-collapse`, and mobile overflow containers.",
    "syntax": "<div class=\"wrap\">",
    "parametersOrValues": [
      "Lists & Tables Project: Academic Marksheet & Course Catalog"
    ],
    "exampleCode": {
      "html": "<div class=\"wrap\">\n  <table>\n    <caption>Term Gradesheet</caption>\n    <thead><tr><th scope=\"col\">Code</th><th scope=\"col\">Course</th><th scope=\"col\">Grade</th></tr></thead>\n    <tbody><tr><td>CSE106</td><td>Web Design</td><td>A+</td></tr></tbody>\n    <tfoot><tr><th scope=\"row\" colspan=\"2\">SGPA</th><td>9.6</td></tr></tfoot>\n  </table>\n</div>",
      "css": ".wrap { overflow-x: auto; } table { width: 100%; border-collapse: collapse; } th, td { border: 1px solid #cbd5e1; padding: 8px; } th { background: #f1f5f9; }",
      "js": ""
    },
    "commonMistakes": [
      "Div-soup fakes tables visually while stripping screen reader row/column navigation."
    ],
    "relatedConcepts": [
      "html",
      "lists"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m04-l10"
    ],
    "bookRef": "Ch 6, pp. 46-51"
  },
  {
    "id": "ref-topic-148",
    "category": "html",
    "name": "Form Structure, `action`, `method`, `name` & `value`",
    "definition": "`<form action method>` defines where and how inputs submit; only non-disabled controls with a `name` attribute (and checked boxes/radios) are transmitted.",
    "syntax": "<form action=\"/enroll\" method=\"POST\">",
    "parametersOrValues": [
      "Form Structure, `action`, `method`, `name` & `value`"
    ],
    "exampleCode": {
      "html": "<form action=\"/enroll\" method=\"POST\">\n  <label for=\"roll\">Roll No</label>\n  <input id=\"roll\" name=\"rollNo\" value=\"24CSE01\">\n  <button type=\"submit\">Submit</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Missing `name` attribute prevents the input's value from appearing in FormData or POST body."
    ],
    "relatedConcepts": [
      "html",
      "form"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l01"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-149",
    "category": "html",
    "name": "GET vs POST & Request Encoding (`enctype`)",
    "definition": "`GET` appends form data to the URL query string (bookmarkable, ~2000 char practical cap, logged in browser history); `POST` sends data in the HTTP request body using `application/x-www-form-urlencoded` or `multipart/form-data`.",
    "syntax": "<form action=\"/search\" method=\"GET\">",
    "parametersOrValues": [
      "GET vs POST & Request Encoding (`enctype`)"
    ],
    "exampleCode": {
      "html": "<form action=\"/search\" method=\"GET\">\n  <label for=\"q\">Search</label>\n  <input id=\"q\" name=\"q\" type=\"search\" placeholder=\"flexbox\">\n  <button type=\"submit\">Search</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Places plaintext password right into browser URL bar, history, proxy logs, and `Referer` headers."
    ],
    "relatedConcepts": [
      "html",
      "get"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l02"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-150",
    "category": "html",
    "name": "Accessible Labels, `<fieldset>` & `<legend>`",
    "definition": "`<label for=\"id\">` (or wrapping `<label><input> Text</label>`) binds text to a control, enlarging touch target area and informing screen readers; `<fieldset>` + `<legend>` groups related controls like radios.",
    "syntax": "<fieldset>",
    "parametersOrValues": [
      "Accessible Labels, `<fieldset>` & `<legend>`"
    ],
    "exampleCode": {
      "html": "<fieldset>\n  <legend>Exam Track</legend>\n  <label><input type=\"radio\" name=\"track\" value=\"mid\" checked> Mid-Sem</label>\n  <label><input type=\"radio\" name=\"track\" value=\"end\"> End-Sem</label>\n</fieldset>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Screen readers cannot associate the span with the input and placeholders fail contrast rules."
    ],
    "relatedConcepts": [
      "html",
      "accessible"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l03"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-151",
    "category": "html",
    "name": "Text, Password, Email, URL, Search, Tel & Number Inputs",
    "definition": "Typed inputs (`text`, `password`, `email`, `number`, `tel`, `url`, `search`) adapt keyboard layout, masking, and built-in validation rules; combine `inputmode` and `autocomplete` for mobile polish.",
    "syntax": "<form style=\"display:grid;gap:8px;max-width:320px\">",
    "parametersOrValues": [
      "Text, Password, Email, URL, Search, Tel & Number Inputs"
    ],
    "exampleCode": {
      "html": "<form style=\"display:grid;gap:8px;max-width:320px\">\n  <label>Email <input type=\"email\" name=\"email\" autocomplete=\"email\" required></label>\n  <label>Password <input type=\"password\" name=\"pw\" autocomplete=\"current-password\" minlength=\"8\" required></label>\n  <label>Phone <input type=\"tel\" name=\"phone\" inputmode=\"tel\" pattern=\"[0-9]{10}\"></label>\n  <label>Credits <input type=\"number\" name=\"credits\" min=\"1\" max=\"24\" value=\"4\"></label>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Exposes typed passwords visibly on screen and misses password manager autofill cues."
    ],
    "relatedConcepts": [
      "html",
      "text,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l04"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-152",
    "category": "html",
    "name": "Checkboxes & Radio Buttons (`checked`, Grouping)",
    "definition": "Sharing the same `name` groups `<input type=\"radio\">` controls into one mutually exclusive selection, whereas `<input type=\"checkbox\">` toggles independent booleans.",
    "syntax": "<form>",
    "parametersOrValues": [
      "Checkboxes & Radio Buttons (`checked`, Grouping)"
    ],
    "exampleCode": {
      "html": "<form>\n  <label><input type=\"checkbox\" name=\"terms\" value=\"yes\" required> Agree to honour code</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"lab\" checked> Practical</label>\n  <label><input type=\"radio\" name=\"mode\" value=\"theory\"> Theory</label>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Mismatched `name` breaks mutual exclusivity."
    ],
    "relatedConcepts": [
      "html",
      "checkboxes"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l05"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-153",
    "category": "html",
    "name": "Date, Time, Color, Range (`<output>`) & Hidden Inputs",
    "definition": "`date`, `time`, `datetime-local` emit standardized ISO strings; `color` emits `#rrggbb`; `range` slides numbers (paired with `<output>`); `hidden` stores non-visible form values (never secrets or trusted prices).",
    "syntax": "<form oninput=\"scoreOut.value = score.value\">",
    "parametersOrValues": [
      "Date, Time, Color, Range (`<output>`) & Hidden Inputs"
    ],
    "exampleCode": {
      "html": "<form oninput=\"scoreOut.value = score.value\">\n  <label>Date <input type=\"date\" name=\"examDate\"></label>\n  <label>Accent <input type=\"color\" name=\"accent\" value=\"#2451e6\"></label>\n  <label>Target Score <input id=\"score\" name=\"score\" type=\"range\" min=\"0\" max=\"100\" value=\"80\"></label>\n  <output name=\"scoreOut\" for=\"score\">80</output>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Hidden inputs are trivially editable in DevTools."
    ],
    "relatedConcepts": [
      "html",
      "date,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l06"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-154",
    "category": "html",
    "name": "File Inputs (`<input type=\"file\">`) & Upload Security",
    "definition": "`<input type=\"file\" accept multiple>` selects client files; `accept` is merely a UI hint so servers must validate file size, magic bytes, randomized storage filenames, and non-executable paths.",
    "syntax": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">",
    "parametersOrValues": [
      "File Inputs (`<input type=\"file\">`) & Upload Security"
    ],
    "exampleCode": {
      "html": "<form action=\"/upload\" method=\"POST\" enctype=\"multipart/form-data\">\n  <label for=\"doc\">Assignment PDF</label>\n  <input id=\"doc\" name=\"doc\" type=\"file\" accept=\"application/pdf,.pdf\" required>\n  <button type=\"submit\">Upload</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Default `application/x-www-form-urlencoded` sends only the filename string, not file bytes."
    ],
    "relatedConcepts": [
      "html",
      "file"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l07"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-155",
    "category": "html",
    "name": "`<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`",
    "definition": "`<select>` creates a dropdown list (`<optgroup>` groups `<option>`s); `<datalist>` offers filterable suggestions attached via `list=\"id\"`; `<textarea>` handles multi-line prose.",
    "syntax": "<label>Language <select name=\"lang\">",
    "parametersOrValues": [
      "`<select>`, `<option>`, `<optgroup>`, `<datalist>` & `<textarea>`"
    ],
    "exampleCode": {
      "html": "<label>Language <select name=\"lang\">\n  <optgroup label=\"Core\"><option value=\"html\">HTML</option><option value=\"css\">CSS</option></optgroup>\n</select></label>\n<label>Notes <textarea name=\"notes\" rows=\"3\" maxlength=\"300\"></textarea></label>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "`<textarea>` is neither a void tag nor does it read initial text from `value`."
    ],
    "relatedConcepts": [
      "html",
      "`<select>`,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l08"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-156",
    "category": "html",
    "name": "Buttons: `submit`, `reset`, `button` & Disabled vs Readonly",
    "definition": "`<button type=\"submit|reset|button\">` sets action intent; `disabled` dims, blocks focus, and omits values from submission, while `readonly` preserves focus and transmits values.",
    "syntax": "<form>",
    "parametersOrValues": [
      "Buttons: `submit`, `reset`, `button` & Disabled vs Readonly"
    ],
    "exampleCode": {
      "html": "<form>\n  <input name=\"studentId\" value=\"24CSE01\" readonly>\n  <button type=\"button\" id=\"peek\">Show Info</button>\n  <button type=\"reset\">Clear</button>\n  <button type=\"submit\">Save</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "The first button defaults to `type=\"submit\"`, submitting instead of toggling preview."
    ],
    "relatedConcepts": [
      "html",
      "buttons:"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l09"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-157",
    "category": "html",
    "name": "Built-in Validation Attributes, `:user-invalid` & Constraints",
    "definition": "HTML5 validation rules prevent form submission on invalid fields and expose `:valid`, `:invalid`, and modern `:user-invalid` CSS pseudo-classes.",
    "syntax": "<form>",
    "parametersOrValues": [
      "Built-in Validation Attributes, `:user-invalid` & Constraints"
    ],
    "exampleCode": {
      "html": "<form>\n  <label>Course Code <input name=\"code\" required pattern=\"[A-Z]{3}[0-9]{3}\" title=\"Three uppercase letters then 3 digits\"></label>\n  <button type=\"submit\">Check</button>\n</form>",
      "css": "input:user-invalid { border: 2px solid #b91c1c; background: #fef2f2; } input:user-valid { border: 2px solid #15803d; }",
      "js": ""
    },
    "commonMistakes": [
      "Users receive cryptic 'Please match the requested format' errors with zero explanation."
    ],
    "relatedConcepts": [
      "html",
      "built-in"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l10"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-158",
    "category": "html",
    "name": "FormData API & Constraint Validation API",
    "definition": "`new FormData(form)` extracts name/value pairs of enabled successful controls; `checkValidity()`, `reportValidity()`, and `setCustomValidity(msg)` coordinate custom rules.",
    "syntax": "const form = document.querySelector('#f');",
    "parametersOrValues": [
      "FormData API & Constraint Validation API"
    ],
    "exampleCode": {
      "html": "<form id=\"f\"><input name=\"topic\" value=\"Forms\" required> <button>Inspect FormData</button></form><p id=\"out\"></p>",
      "css": "",
      "js": ""
    },
    "commonMistakes": [
      "Bypasses native validation checks and skips your `submit` event handler."
    ],
    "relatedConcepts": [
      "html",
      "formdata"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l11"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-159",
    "category": "html",
    "name": "Placeholder, `autocomplete` Tokens & Accessible Error Messages",
    "definition": "Standardized `autocomplete` tokens (`username`, `current-password`, `new-password`, `one-time-code`) satisfy WCAG 1.3.5; `aria-invalid=\"true\"` + `aria-describedby` announce errors cleanly.",
    "syntax": "<label for=\"pw\">Password</label>",
    "parametersOrValues": [
      "Placeholder, `autocomplete` Tokens & Accessible Error Messages"
    ],
    "exampleCode": {
      "html": "<label for=\"pw\">Password</label>\n<input id=\"pw\" name=\"pw\" type=\"password\" autocomplete=\"new-password\" aria-describedby=\"pw-help\" minlength=\"10\" required>\n<small id=\"pw-help\">Use at least 10 characters.</small>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Hint disappears while typing; no persistent label or accessible description exists."
    ],
    "relatedConcepts": [
      "html",
      "placeholder,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l12"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-160",
    "category": "html",
    "name": "Multipart Uploads, Rate Limits & Form Security",
    "definition": "Attackers using cURL or DevTools delete client attributes trivially; servers must re-validate all types, bounds, CSRF tokens, rate limits, and issue generic authentication errors.",
    "syntax": "<form action=\"/login\" method=\"POST\">",
    "parametersOrValues": [
      "Multipart Uploads, Rate Limits & Form Security"
    ],
    "exampleCode": {
      "html": "<form action=\"/login\" method=\"POST\">\n  <input type=\"hidden\" name=\"csrf_token\" value=\"server-issued-random-token\">\n  <label for=\"u\">Email <input id=\"u\" name=\"email\" type=\"email\" autocomplete=\"username\" required></label>\n  <label for=\"p\">Password <input id=\"p\" name=\"password\" type=\"password\" autocomplete=\"current-password\" required></label>\n  <button type=\"submit\">Sign in</button>\n</form>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Direct POST requests bypass HTML and JS entirely."
    ],
    "relatedConcepts": [
      "html",
      "multipart"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l13"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-161",
    "category": "html",
    "name": "Forms Capstone: Accessible Student Registration Form",
    "definition": "A complete production form combines accessible `<label>` pairing, `<fieldset>` grouping, typed inputs with `autocomplete`, `:user-invalid` feedback, and a `role=\"status\"` live confirmation message.",
    "syntax": "<form id=\"reg\">",
    "parametersOrValues": [
      "Forms Capstone: Accessible Student Registration Form"
    ],
    "exampleCode": {
      "html": "<form id=\"reg\">\n  <fieldset><legend>Student Registration</legend>\n    <label for=\"sn\">Name</label><input id=\"sn\" name=\"name\" required>\n    <label for=\"se\">SAU Email</label><input id=\"se\" name=\"email\" type=\"email\" required>\n    <button type=\"submit\">Register</button>\n  </fieldset>\n</form>\n<p id=\"msg\" role=\"status\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.getElementById('reg').addEventListener('submit', e => { e.preventDefault(); const fd = new FormData(e.currentTarget); document.getElementById('msg').textContent = 'Registered: ' + fd.get('name'); });"
    },
    "commonMistakes": [
      "Zero Enter-key submit support, no FormData, no native constraint validation."
    ],
    "relatedConcepts": [
      "html",
      "forms"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m05-l14"
    ],
    "bookRef": "Ch 7, pp. 52-60"
  },
  {
    "id": "ref-topic-162",
    "category": "html",
    "name": "Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)",
    "definition": "Landmark elements (`<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, `<search>`) expose structural regions automatically to assistive technology.",
    "syntax": "<a class=\"skip\" href=\"#main\">Skip to content</a>",
    "parametersOrValues": [
      "Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)"
    ],
    "exampleCode": {
      "html": "<a class=\"skip\" href=\"#main\">Skip to content</a>\n<header><nav aria-label=\"Primary\"><a href=\"#main\">Courses</a></nav></header>\n<main id=\"main\"><h1>Course Catalog</h1></main>\n<footer><p>&copy; 2026 WebCraft Academy</p></footer>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Generic divs provide zero landmark map for blind or keyboard-only users."
    ],
    "relatedConcepts": [
      "html",
      "document"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l01"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-163",
    "category": "html",
    "name": "`<article>` vs `<section>` vs `<aside>` vs `<div>`",
    "definition": "`<article>` represents self-contained syndicatable content (blog post, product card); `<section>` groups related thematic content with a heading; `<aside>` holds tangential sidebar context; `<div>` serves purely for styling hooks.",
    "syntax": "<main>",
    "parametersOrValues": [
      "`<article>` vs `<section>` vs `<aside>` vs `<div>`"
    ],
    "exampleCode": {
      "html": "<main>\n  <article>\n    <h2>CSS Specificity Explained</h2>\n    <section><h3>Calculator Rules</h3><p>ID > Class > Type</p></section>\n  </article>\n  <aside aria-label=\"Related\"><h3>Next Lesson</h3></aside>\n</main>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "A headingless styling wrapper belongs in `<div>`, not `<section>`."
    ],
    "relatedConcepts": [
      "html",
      "`<article>`"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l02"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-164",
    "category": "html",
    "name": "`<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`",
    "definition": "`<figure>`/`<figcaption>` pair illustrations or code blocks with captions; `<address>` gives contact info; `<progress>` tracks completion while `<meter>` measures scalar ranges (like disk quota or mastery).",
    "syntax": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>",
    "parametersOrValues": [
      "`<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`"
    ],
    "exampleCode": {
      "html": "<p>Module Progress: <progress value=\"7\" max=\"10\">70%</progress></p>\n<p>Quiz Mastery: <meter value=\"0.85\" low=\"0.4\" high=\"0.8\" optimum=\"1\">85%</meter></p>\n<address>Author: <a href=\"mailto:faculty@example.edu\">faculty@example.edu</a></address>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Inaccessible empty div exposes no value or range to assistive technology."
    ],
    "relatedConcepts": [
      "html",
      "`<figure>`,"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l03"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-165",
    "category": "html",
    "name": "Native Interactive Widgets: `<details>` & `<summary>`",
    "definition": "`<details>` creates an accessible expandable disclosure panel toggled via `<summary>`; sharing a `name` attribute links multiple `<details>` into a mutually exclusive accordion.",
    "syntax": "<details name=\"faq\" open>",
    "parametersOrValues": [
      "Native Interactive Widgets: `<details>` & `<summary>`"
    ],
    "exampleCode": {
      "html": "<details name=\"faq\" open>\n  <summary>What does DOCTYPE do?</summary>\n  <p>Enables HTML5 standards mode.</p>\n</details>\n<details name=\"faq\">\n  <summary>Why defer scripts?</summary>\n  <p>Prevents blocking HTML parsing.</p>\n</details>",
      "css": "details { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; margin-bottom: 6px; } summary { font-weight: 600; cursor: pointer; }",
      "js": ""
    },
    "commonMistakes": [
      "Divs aren't keyboard focusable and lack expanded/collapsed ARIA state."
    ],
    "relatedConcepts": [
      "html",
      "native"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l04"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-166",
    "category": "html",
    "name": "Native `<dialog>` Modals, `popover` & `<template>`",
    "definition": "`dialog.showModal()` places the modal in the browser's top layer above every `z-index`, traps focus, marks background `inert`, and closes on `Esc`; `popover` builds auto-dismissing menus/tooltips declaratively.",
    "syntax": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>",
    "parametersOrValues": [
      "Native `<dialog>` Modals, `popover` & `<template>`"
    ],
    "exampleCode": {
      "html": "<button type=\"button\" popovertarget=\"help-pop\">Show Quick Hint</button>\n<div id=\"help-pop\" popover>Press Esc or click outside to close automatically.</div>\n<template id=\"row-tpl\"><li>Item</li></template>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Tabbing escapes behind the modal into covered links, and `overflow:hidden` parents can clip it."
    ],
    "relatedConcepts": [
      "html",
      "native"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l05"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-167",
    "category": "html",
    "name": "WCAG 2.2 AA & The Four POUR Principles",
    "definition": "WCAG organizes accessibility under four principles: Perceivable (alt text, 4.5:1 contrast), Operable (keyboard support, visible focus), Understandable (`lang`, clear errors), and Robust (valid HTML/ARIA).",
    "syntax": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
    "parametersOrValues": [
      "WCAG 2.2 AA & The Four POUR Principles"
    ],
    "exampleCode": {
      "html": "<button type=\"button\" class=\"accessible-btn\">Submit Assignment</button>",
      "css": ".accessible-btn { padding: 10px 18px; background: #1e3a8a; color: #ffffff; border: 0; border-radius: 6px; font-weight: 600; }\n.accessible-btn:focus-visible { outline: 3px solid #2451e6; outline-offset: 3px; }",
      "js": ""
    },
    "commonMistakes": [
      "Leaves keyboard-only users completely blind as to which control is focused."
    ],
    "relatedConcepts": [
      "html",
      "wcag"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l06"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-168",
    "category": "html",
    "name": "Keyboard Navigation, Focus Management & `tabindex`",
    "definition": "Natural tab order matches DOM source order; `tabindex=\"0\"` inserts an element into tab flow, `tabindex=\"-1\"` permits script focus (e.g. skip-link targets), and positive `tabindex` should be avoided.",
    "syntax": "<a class=\"skip\" href=\"#target\">Jump to result</a>",
    "parametersOrValues": [
      "Keyboard Navigation, Focus Management & `tabindex`"
    ],
    "exampleCode": {
      "html": "<a class=\"skip\" href=\"#target\">Jump to result</a>\n<section id=\"target\" tabindex=\"-1\">\n  <h2>Focused Target</h2>\n</section>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Impossible to focus with `Tab` or trigger with `Enter`."
    ],
    "relatedConcepts": [
      "html",
      "keyboard"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l07"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-169",
    "category": "html",
    "name": "ARIA Fundamentals & First Rule of ARIA",
    "definition": "The First Rule of ARIA states: always prefer native HTML (`<button>`, `<details>`, `<dialog>`) before adding `role`, `aria-label`, `aria-expanded`, `aria-describedby`, or `aria-live`; wrong ARIA lies to screen readers.",
    "syntax": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>",
    "parametersOrValues": [
      "ARIA Fundamentals & First Rule of ARIA"
    ],
    "exampleCode": {
      "html": "<button type=\"button\" id=\"menuBtn\" aria-expanded=\"false\" aria-controls=\"nav-list\">Menu</button>\n<ul id=\"nav-list\" hidden><li><a href=\"#a\">Item A</a></li></ul>\n<p id=\"live\" role=\"status\" aria-live=\"polite\"></p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "const btn = document.getElementById('menuBtn'); const list = document.getElementById('nav-list'); btn.addEventListener('click', () => { const open = btn.getAttribute('aria-expanded') === 'true'; btn.setAttribute('aria-expanded', String(!open)); list.hidden = open; });"
    },
    "commonMistakes": [
      "Putting `aria-hidden=\"true\"` on a focusable element creates a silent trap for blind users."
    ],
    "relatedConcepts": [
      "html",
      "aria"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l08"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-170",
    "category": "html",
    "name": "HTML SEO, Open Graph & JSON-LD Structured Data",
    "definition": "Structured data embeds `application/ld+json` schemas (`Article`, `Course`, `FAQPage`) paired with unique `<title>`, `rel=\"canonical\"`, and `og:*` tags for rich search cards.",
    "syntax": "<script type=\"application/ld+json\">",
    "parametersOrValues": [
      "HTML SEO, Open Graph & JSON-LD Structured Data"
    ],
    "exampleCode": {
      "html": "<script type=\"application/ld+json\">\n{\n  \"@context\": \"https://schema.org\",\n  \"@type\": \"Course\",\n  \"name\": \"University Web Design\"\n}\n</script>\n<p>Structured JSON-LD Course schema embedded cleanly.</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "Hurts browser tab clarity, bookmarks, and search ranking."
    ],
    "relatedConcepts": [
      "html",
      "html"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l09"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-171",
    "category": "html",
    "name": "HTML Conformance & Accessibility Auditing Lab",
    "definition": "Verification combines W3C Nu HTML validation, Lighthouse/axe audits (which detect ~30–40% of issues), 400% browser zoom checks, and real keyboard-only walkthroughs.",
    "syntax": "<main aria-labelledby=\"audit-title\">",
    "parametersOrValues": [
      "HTML Conformance & Accessibility Auditing Lab"
    ],
    "exampleCode": {
      "html": "<main aria-labelledby=\"audit-title\">\n  <h1 id=\"audit-title\">Accessibility Ready Section</h1>\n  <img src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='24'%3E%3Crect width='60' height='24' fill='%2315803d'/%3E%3C/svg%3E\" alt=\"Green pass status indicator\" width=\"60\" height=\"24\">\n  <p><a href=\"#report\">Read accessibility audit summary</a></p>\n</main>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": ""
    },
    "commonMistakes": [
      "'Click here' makes no sense out of context in a screen reader's link directory."
    ],
    "relatedConcepts": [
      "html",
      "html"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l10"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  },
  {
    "id": "ref-topic-172",
    "category": "html",
    "name": "Accessible Interactive Widgets (Tabs & Status Live Regions)",
    "definition": "Accessible widgets connect controls and panels via `role=\"tablist\"`, `role=\"tab\"`, `aria-selected`, and `role=\"status\"` (`aria-live=\"polite\"`) for feedback.",
    "syntax": "<div role=\"tablist\" aria-label=\"Code tabs\">",
    "parametersOrValues": [
      "Accessible Interactive Widgets (Tabs & Status Live Regions)"
    ],
    "exampleCode": {
      "html": "<div role=\"tablist\" aria-label=\"Code tabs\">\n  <button role=\"tab\" aria-selected=\"true\" id=\"t1\">HTML</button>\n  <button role=\"tab\" aria-selected=\"false\" id=\"t2\">CSS</button>\n</div>\n<p id=\"panel-msg\" role=\"status\">Showing HTML panel</p>",
      "css": ".demo { font-family: system-ui; padding: 12px; border: 1px solid #d4d4d8; border-radius: 8px; }",
      "js": "document.querySelectorAll('[role=tab]').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('[role=tab]').forEach(t => t.setAttribute('aria-selected', String(t === tab))); document.getElementById('panel-msg').textContent = 'Showing ' + tab.textContent + ' panel'; }));"
    },
    "commonMistakes": [
      "Zero keyboard focusability or state announcements."
    ],
    "relatedConcepts": [
      "html",
      "accessible"
    ],
    "browserCompatibility": "Supported across modern evergreen browsers (WHATWG / W3C / ECMAScript).",
    "relatedLessonIds": [
      "m06-l11"
    ],
    "bookRef": "Ch 8, 35, pp. 61-67, 279-282"
  }
];
