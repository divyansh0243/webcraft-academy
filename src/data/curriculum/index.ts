import type { LessonMeta, ModuleDefinition } from "../../types/curriculum";
export { LEARNING_TRACKS } from "./tracks";

export const ALL_MODULES: ModuleDefinition[] = [
  {
    "id": "m01",
    "number": 1,
    "title": "Web Fundamentals & Development Environment",
    "track": "track-a",
    "subject": "web",
    "bookChapters": [
      1,
      65
    ],
    "bookPages": "7-15",
    "summary": "Client-server architecture, URL anatomy, DNS, TCP/TLS, HTTP requests/responses, status codes, browser rendering pipeline, DevTools, caching, and project folder structure.",
    "estimatedHours": 4,
    "prerequisites": [],
    "lessons": [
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
        "labId": "lab-url-anatomy"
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m02",
    "number": 2,
    "title": "Complete HTML Fundamentals",
    "track": "track-a",
    "subject": "html",
    "bookChapters": [
      2,
      35
    ],
    "bookPages": "16-26, 279-282",
    "summary": "HTML5 document skeleton, DOCTYPE & standards mode, elements/attributes/booleans, void elements, nesting & content models, entities, head metadata, async vs defer, and W3C validation.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m01"
    ],
    "lessons": [
      {
        "id": "m02-l01",
        "moduleId": "m02",
        "order": 1,
        "title": "HTML Document Structure & DOCTYPE Modes",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "html"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-html-structure"
      },
      {
        "id": "m02-l02",
        "moduleId": "m02",
        "order": 2,
        "title": "Tags vs Elements, Opening & Closing Pairs",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l01"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "tags"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l03",
        "moduleId": "m02",
        "order": 3,
        "title": "Attributes, Quoted Values & Boolean Attributes",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l02"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "attributes,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l04",
        "moduleId": "m02",
        "order": 4,
        "title": "Global Attributes (id, class, data-*, hidden, inert)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l03"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "global"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l05",
        "moduleId": "m02",
        "order": 5,
        "title": "Void Elements (Self-Closing vs Div Mistakes)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l04"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "void"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l06",
        "moduleId": "m02",
        "order": 6,
        "title": "HTML Nesting Rules & Content Models (Ch 35)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l05"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "html"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l07",
        "moduleId": "m02",
        "order": 7,
        "title": "HTML Comments & Production Security Hygiene",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l06"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "html"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l08",
        "moduleId": "m02",
        "order": 8,
        "title": "HTML Entities & Output Encoding Foundations",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l07"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "html"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l09",
        "moduleId": "m02",
        "order": 9,
        "title": "Document Language (`lang`), Direction (`dir`) & Charset",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l08"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "document"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l10",
        "moduleId": "m02",
        "order": 10,
        "title": "Everything Inside `<head>`, Metadata, Title & Favicon",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l09"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "everything"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l11",
        "moduleId": "m02",
        "order": 11,
        "title": "Script Loading: Blocking, `async`, `defer` & `type=\"module\"`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l10"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "script"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m02-l12",
        "moduleId": "m02",
        "order": 12,
        "title": "Block vs Inline Elements, HTML Parsing & Error Recovery",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m02-l11"
        ],
        "bookRef": {
          "chapters": [
            2,
            35
          ],
          "pages": "16-26, 279-282"
        },
        "tags": [
          "html",
          "block"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m03",
    "number": 3,
    "title": "HTML Text, Links & Multimedia",
    "track": "track-a",
    "subject": "html",
    "bookChapters": [
      3,
      4,
      5
    ],
    "bookPages": "27-45",
    "summary": "Heading hierarchy, semantic text formatting, quotations, code/kbd, anchors, internal/external/fragment/download links, relative paths, responsive images, audio/video captions, iframes, and inline SVG.",
    "estimatedHours": 5.0,
    "prerequisites": [
      "m02"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m04",
    "number": 4,
    "title": "HTML Lists & Tables",
    "track": "track-a",
    "subject": "html",
    "bookChapters": [
      6
    ],
    "bookPages": "46-51",
    "summary": "Unordered, ordered & description lists, nested navigation trees, semantic data tables (`<caption>`, `<thead>`, `<tbody>`, `<tfoot>`), `colspan`/`rowspan`, `<colgroup>`, accessible `scope`, and responsive tables.",
    "estimatedHours": 4.0,
    "prerequisites": [
      "m03"
    ],
    "lessons": [
      {
        "id": "m04-l01",
        "moduleId": "m04",
        "order": 1,
        "title": "Unordered Lists (`<ul>` & `<li>`)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "unordered"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l02",
        "moduleId": "m04",
        "order": 2,
        "title": "Ordered Lists (`<ol>`, `start`, `type`, `reversed`)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l01"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "ordered"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l03",
        "moduleId": "m04",
        "order": 3,
        "title": "Description Lists (`<dl>`, `<dt>`, `<dd>`)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l02"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "description"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l04",
        "moduleId": "m04",
        "order": 4,
        "title": "Nested Lists & Multi-Level Navigation Menus",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l03"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "nested"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l05",
        "moduleId": "m04",
        "order": 5,
        "title": "Data Table Foundations (`<table>`, `<tr>`, `<th>`, `<td>`, `<caption>`)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l04"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "data"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l06",
        "moduleId": "m04",
        "order": 6,
        "title": "Row Groups (`<thead>`, `<tbody>`, `<tfoot>`) & `<colgroup>`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l05"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "row"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l07",
        "moduleId": "m04",
        "order": 7,
        "title": "Merging Cells with `colspan` & `rowspan` (University Timetable)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l06"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "merging"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-table-merger"
      },
      {
        "id": "m04-l08",
        "moduleId": "m04",
        "order": 8,
        "title": "Accessible Tables (`scope`, `headers`/`id`) & CSV Security",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l07"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "accessible"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l09",
        "moduleId": "m04",
        "order": 9,
        "title": "Responsive Data Tables on Mobile Viewports",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l08"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "responsive"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m04-l10",
        "moduleId": "m04",
        "order": 10,
        "title": "Lists & Tables Project: Academic Marksheet & Course Catalog",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m04-l09"
        ],
        "bookRef": {
          "chapters": [
            6
          ],
          "pages": "46-51"
        },
        "tags": [
          "html",
          "lists"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m05",
    "number": 5,
    "title": "Complete HTML Forms",
    "track": "track-a",
    "subject": "html",
    "bookChapters": [
      7
    ],
    "bookPages": "52-60",
    "summary": "Every aspect of HTML forms: `<form>` action/method/enctype, GET vs POST over the wire, `<label>`, `<fieldset>`/`<legend>`, all input types, `<select>`/`<optgroup>`/`<datalist>`/`<textarea>`, validation attributes, Constraint Validation API, `FormData`, file uploads, and form security.",
    "estimatedHours": 6.0,
    "prerequisites": [
      "m04"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m06",
    "number": 6,
    "title": "Semantic HTML & Accessibility",
    "track": "track-a",
    "subject": "html",
    "bookChapters": [
      8,
      35
    ],
    "bookPages": "61-67, 279-282",
    "summary": "Document landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), semantic vs generic `div`, native widgets (`details`, `dialog`, `popover`, `template`), ARIA principles, keyboard focus, WCAG POUR, and HTML SEO.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m05"
    ],
    "lessons": [
      {
        "id": "m06-l01",
        "moduleId": "m06",
        "order": 1,
        "title": "Document Landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "document"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-dom-tree"
      },
      {
        "id": "m06-l02",
        "moduleId": "m06",
        "order": 2,
        "title": "`<article>` vs `<section>` vs `<aside>` vs `<div>`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l01"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "`<article>`"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l03",
        "moduleId": "m06",
        "order": 3,
        "title": "`<figure>`, `<figcaption>`, `<address>`, `<progress>` & `<meter>`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l02"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "`<figure>`,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l04",
        "moduleId": "m06",
        "order": 4,
        "title": "Native Interactive Widgets: `<details>` & `<summary>`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l03"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "native"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l05",
        "moduleId": "m06",
        "order": 5,
        "title": "Native `<dialog>` Modals, `popover` & `<template>`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l04"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "native"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l06",
        "moduleId": "m06",
        "order": 6,
        "title": "WCAG 2.2 AA & The Four POUR Principles",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l05"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "wcag"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l07",
        "moduleId": "m06",
        "order": 7,
        "title": "Keyboard Navigation, Focus Management & `tabindex`",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l06"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "keyboard"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l08",
        "moduleId": "m06",
        "order": 8,
        "title": "ARIA Fundamentals & First Rule of ARIA",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l07"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "aria"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l09",
        "moduleId": "m06",
        "order": 9,
        "title": "HTML SEO, Open Graph & JSON-LD Structured Data",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l08"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "html"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l10",
        "moduleId": "m06",
        "order": 10,
        "title": "HTML Conformance & Accessibility Auditing Lab",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l09"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "html"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l11",
        "moduleId": "m06",
        "order": 11,
        "title": "Accessible Interactive Widgets (Tabs & Status Live Regions)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l10"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "accessible"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m06-l12",
        "moduleId": "m06",
        "order": 12,
        "title": "XML, XHTML & Strict Conformance Boundaries (Ch 35.3)",
        "subject": "html",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m06-l11"
        ],
        "bookRef": {
          "chapters": [
            8,
            35
          ],
          "pages": "61-67, 279-282"
        },
        "tags": [
          "html",
          "xml,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m07",
    "number": 7,
    "title": "Complete CSS Fundamentals",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      9
    ],
    "bookPages": "68-76",
    "summary": "CSS rule anatomy, inline/internal/external attachment, comments, inheritance, the Cascade & Specificity `(ID, Class, Type)`, `!important`, keyword resets (`initial`, `inherit`, `unset`, `revert`), CSS units (`px`, `%`, `em`, `rem`, `dvh`, `ch`), custom properties, `calc()`, `min()`, `max()`, and `clamp()`.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m02"
    ],
    "lessons": [
      {
        "id": "m07-l01",
        "moduleId": "m07",
        "order": 1,
        "title": "What Is CSS & Rule Syntax (`selector { property: value; }`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "what"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l02",
        "moduleId": "m07",
        "order": 2,
        "title": "Inline, Internal `<style>` & External `<link>` CSS",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l01"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "inline,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l03",
        "moduleId": "m07",
        "order": 3,
        "title": "The CSS Cascade Algorithm (Origin, Layer, Specificity, Order)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l02"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "the"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-specificity"
      },
      {
        "id": "m07-l04",
        "moduleId": "m07",
        "order": 4,
        "title": "Specificity Weighting `(ID, Class, Type)` & `:where()`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l03"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "specificity"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-specificity"
      },
      {
        "id": "m07-l05",
        "moduleId": "m07",
        "order": 5,
        "title": "Inheritance & Keyword Values (`inherit`, `initial`, `unset`, `revert`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l04"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "inheritance"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l06",
        "moduleId": "m07",
        "order": 6,
        "title": "CSS Units: `px`, `%`, `em`, `rem`, `ch`, `lh` & `dvh`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l05"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-css-units"
      },
      {
        "id": "m07-l07",
        "moduleId": "m07",
        "order": 7,
        "title": "CSS Custom Properties (Variables) & Dynamic Theming",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l06"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l08",
        "moduleId": "m07",
        "order": 8,
        "title": "CSS Math Functions: `calc()`, `min()`, `max()` & `clamp()`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l07"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l09",
        "moduleId": "m07",
        "order": 9,
        "title": "Shorthand Reset Traps & Cascade `@import`/`@supports` Rules",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l08"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "shorthand"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l10",
        "moduleId": "m07",
        "order": 10,
        "title": "Source Order & Computed Style Resolution Stages",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l09"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "source"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l11",
        "moduleId": "m07",
        "order": 11,
        "title": "Cascade Debugging Playbook & Valid CSS Comments",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l10"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "cascade"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m07-l12",
        "moduleId": "m07",
        "order": 12,
        "title": "CSS Specificity Simulator Capstone",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m07-l11"
        ],
        "bookRef": {
          "chapters": [
            9
          ],
          "pages": "68-76"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-cascade"
      }
    ]
  },
  {
    "id": "m08",
    "number": 8,
    "title": "Complete CSS Selectors",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      10
    ],
    "bookPages": "77-84",
    "summary": "Universal, element, class, ID, attribute (`^=`, `$=`, `*=`), grouping, descendant/child/sibling combinators, pseudo-classes (`:hover`, `:focus-visible`, `:checked`, `:nth-child`), pseudo-elements (`::before`, `::after`), `:not()`, `:is()`, `:where()`, and parent `:has()` selector.",
    "estimatedHours": 4.0,
    "prerequisites": [
      "m07"
    ],
    "lessons": [
      {
        "id": "m08-l01",
        "moduleId": "m08",
        "order": 1,
        "title": "Universal (`*`), Type, Class (`.x`), ID (`#x`) & Grouping",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "universal"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-selector-playground"
      },
      {
        "id": "m08-l02",
        "moduleId": "m08",
        "order": 2,
        "title": "Combinators (` `, `>`, `+`, `~`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l01"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "combinators"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-selector-playground"
      },
      {
        "id": "m08-l03",
        "moduleId": "m08",
        "order": 3,
        "title": "Attribute Selectors (`[attr]`, `^=`, `$=`, `*=`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l02"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "attribute"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l04",
        "moduleId": "m08",
        "order": 4,
        "title": "Interactive Pseudo-Classes (`:hover`, `:active`, `:focus-visible`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l03"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "interactive"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l05",
        "moduleId": "m08",
        "order": 5,
        "title": "Form State Pseudo-Classes (`:checked`, `:disabled`, `:valid`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l04"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "form"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l06",
        "moduleId": "m08",
        "order": 6,
        "title": "Structural Pseudo-Classes (`:first-child`, `:last-child`, `:nth-child`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l05"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "structural"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l07",
        "moduleId": "m08",
        "order": 7,
        "title": "Pseudo-Elements (`::before`, `::after`, `::marker`, `::selection`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l06"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "pseudo-elements"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l08",
        "moduleId": "m08",
        "order": 8,
        "title": "Logical Combinators: `:not()`, `:is()` & Zero-Specificity `:where()`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l07"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "logical"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l09",
        "moduleId": "m08",
        "order": 9,
        "title": "The Relational Parent Selector `:has()`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l08"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "the"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m08-l10",
        "moduleId": "m08",
        "order": 10,
        "title": "Native CSS Nesting & Selector Performance",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m08-l09"
        ],
        "bookRef": {
          "chapters": [
            10
          ],
          "pages": "77-84"
        },
        "tags": [
          "css",
          "native"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m09",
    "number": 9,
    "title": "CSS Box Model, Sizing & Spacing",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      11,
      36
    ],
    "bookPages": "85-92, 283-286",
    "summary": "Box model anatomy (`content`, `padding`, `border`, `margin`), `content-box` vs `border-box`, exam dimension math, margin collapsing, `overflow`, `outline` vs `border`, `border-radius`, `box-shadow`, `aspect-ratio`, intrinsic sizing (`min-content`, `max-content`, `fit-content`), and logical properties (`margin-inline`, `padding-block`).",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m08"
    ],
    "lessons": [
      {
        "id": "m09-l01",
        "moduleId": "m09",
        "order": 1,
        "title": "The Four Layers: Content, Padding, Border & Margin",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "the"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-box-model"
      },
      {
        "id": "m09-l02",
        "moduleId": "m09",
        "order": 2,
        "title": "`box-sizing: content-box` vs `border-box` & Dimension Math",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l01"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "`box-sizing:"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-box-model"
      },
      {
        "id": "m09-l03",
        "moduleId": "m09",
        "order": 3,
        "title": "Margin Collapsing & Negative Margins",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l02"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "margin"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-margin-collapse"
      },
      {
        "id": "m09-l04",
        "moduleId": "m09",
        "order": 4,
        "title": "Width, Height, `min-*`, `max-*` & Scrollbars (`overflow`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l03"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "width,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m09-l05",
        "moduleId": "m09",
        "order": 5,
        "title": "Intrinsic Sizing (`min-content`, `max-content`, `fit-content`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l04"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "intrinsic"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m09-l06",
        "moduleId": "m09",
        "order": 6,
        "title": "`outline`, `border-radius`, `box-shadow` & `aspect-ratio`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l05"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "`outline`,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m09-l07",
        "moduleId": "m09",
        "order": 7,
        "title": "Logical Properties (`margin-inline`, `padding-block`, `inset` · Ch 36)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l06"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "logical"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m09-l08",
        "moduleId": "m09",
        "order": 8,
        "title": "Shorthand Box Side Clockwise Order (TRouBLe)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l07"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "shorthand"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m09-l09",
        "moduleId": "m09",
        "order": 9,
        "title": "Block Formatting Contexts & Overflow Containment",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l08"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "block"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m09-l10",
        "moduleId": "m09",
        "order": 10,
        "title": "Box Dimension Numerical Practice & Debugging",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m09-l09"
        ],
        "bookRef": {
          "chapters": [
            11,
            36
          ],
          "pages": "85-92, 283-286"
        },
        "tags": [
          "css",
          "box"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m10",
    "number": 10,
    "title": "Colors, Typography & Visual Styling",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      12,
      13
    ],
    "bookPages": "93-107",
    "summary": "Named, HEX, RGB(A), HSL, OKLCH & `color-mix()`, WCAG 4.5:1 contrast, font families/weights/sizes, line height, tracking, web fonts & `font-display`, variable fonts, fluid typography, backgrounds, gradients, shadows, filters, masks & `clip-path`.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m09"
    ],
    "lessons": [
      {
        "id": "m10-l01",
        "moduleId": "m10",
        "order": 1,
        "title": "Color Formats: HEX, RGB, HSL, OKLCH & Alpha",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "color"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-color-contrast"
      },
      {
        "id": "m10-l02",
        "moduleId": "m10",
        "order": 2,
        "title": "Color Mixing (`color-mix()`) & `opacity` vs Alpha",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l01"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "color"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l03",
        "moduleId": "m10",
        "order": 3,
        "title": "WCAG Color Contrast & Accessible Palettes",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l02"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "wcag"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-color-contrast"
      },
      {
        "id": "m10-l04",
        "moduleId": "m10",
        "order": 4,
        "title": "Font Families, Font Stacks & Weights",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l03"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "font"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l05",
        "moduleId": "m10",
        "order": 5,
        "title": "Typography Rhythm: Line Height, Measure, Tracking & Wrap",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l04"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "typography"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-typography"
      },
      {
        "id": "m10-l06",
        "moduleId": "m10",
        "order": 6,
        "title": "Text Alignment, Decoration, Transform & Overflow Ellipsis",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l05"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "text"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l07",
        "moduleId": "m10",
        "order": 7,
        "title": "Web Fonts, Variable Fonts & `font-display: swap`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l06"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "web"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l08",
        "moduleId": "m10",
        "order": 8,
        "title": "Backgrounds, Layering & `object-fit`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l07"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "backgrounds,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l09",
        "moduleId": "m10",
        "order": 9,
        "title": "CSS Gradients (`linear`, `radial`, `conic`, Patterns)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l08"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l10",
        "moduleId": "m10",
        "order": 10,
        "title": "Shadows (`box-shadow`, `drop-shadow`) & Hairline Borders",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l09"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "shadows"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l11",
        "moduleId": "m10",
        "order": 11,
        "title": "CSS Filters, Backdrop Blur & Blend Modes",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l10"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m10-l12",
        "moduleId": "m10",
        "order": 12,
        "title": "Masks & `clip-path` Shapes",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m10-l11"
        ],
        "bookRef": {
          "chapters": [
            12,
            13
          ],
          "pages": "93-107"
        },
        "tags": [
          "css",
          "masks"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m11",
    "number": 11,
    "title": "CSS Display, Positioning & Stacking",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      14
    ],
    "bookPages": "108-114",
    "summary": "Display modes (`block`, `inline`, `inline-block`, `none`), visibility vs opacity vs inert, normal flow vs `position` (`static`, `relative`, `absolute`, `fixed`, `sticky`), `inset`, floats/clear, containing blocks, stacking contexts & `z-index`.",
    "estimatedHours": 4.0,
    "prerequisites": [
      "m09"
    ],
    "lessons": [
      {
        "id": "m11-l01",
        "moduleId": "m11",
        "order": 1,
        "title": "Normal Document Flow & `display: block | inline | inline-block | none`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "normal"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m11-l02",
        "moduleId": "m11",
        "order": 2,
        "title": "`display: none` vs `visibility: hidden` vs `opacity: 0`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l01"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "`display:"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m11-l03",
        "moduleId": "m11",
        "order": 3,
        "title": "`position: static` vs `position: relative`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l02"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "`position:"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-positioning"
      },
      {
        "id": "m11-l04",
        "moduleId": "m11",
        "order": 4,
        "title": "`position: absolute` & Containing Blocks",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l03"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "`position:"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-positioning"
      },
      {
        "id": "m11-l05",
        "moduleId": "m11",
        "order": 5,
        "title": "`position: fixed`, `position: sticky` & `inset` Shorthand",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l04"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "`position:"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m11-l06",
        "moduleId": "m11",
        "order": 6,
        "title": "`z-index` & Stacking Contexts Explained",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l05"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "`z-index`"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-stacking-context"
      },
      {
        "id": "m11-l07",
        "moduleId": "m11",
        "order": 7,
        "title": "Modern Top Layer (`<dialog>`, `popover`) & Anchor Positioning",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l06"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "modern"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m11-l08",
        "moduleId": "m11",
        "order": 8,
        "title": "Floats (`float`), `clear` & Modern Layout Role",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l07"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "floats"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m11-l09",
        "moduleId": "m11",
        "order": 9,
        "title": "Centering Techniques Comparison",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l08"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "centering"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m11-l10",
        "moduleId": "m11",
        "order": 10,
        "title": "Positioning Lab: Sticky Nav + Badge Card",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m11-l09"
        ],
        "bookRef": {
          "chapters": [
            14
          ],
          "pages": "108-114"
        },
        "tags": [
          "css",
          "positioning"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m12",
    "number": 12,
    "title": "Complete CSS Flexbox",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      15
    ],
    "bookPages": "115-122",
    "summary": "Flex containers & items, main vs cross axes, `flex-direction`, `justify-content`, `align-items`, `align-content`, `align-self`, `flex-wrap`, `flex-flow`, `gap`, `order`, `flex-grow`/`shrink`/`basis`, `flex` shorthand, `margin: auto` pushing, and nested Flexbox.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m11"
    ],
    "lessons": [
      {
        "id": "m12-l01",
        "moduleId": "m12",
        "order": 1,
        "title": "Flex Containers, Items & Main vs Cross Axes",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "flex"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-flexbox"
      },
      {
        "id": "m12-l02",
        "moduleId": "m12",
        "order": 2,
        "title": "`flex-direction`, `flex-wrap` & `flex-flow`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l01"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "`flex-direction`,"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-flexbox"
      },
      {
        "id": "m12-l03",
        "moduleId": "m12",
        "order": 3,
        "title": "Main-Axis Alignment (`justify-content` & `gap`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l02"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "main-axis"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-flexbox"
      },
      {
        "id": "m12-l04",
        "moduleId": "m12",
        "order": 4,
        "title": "Cross-Axis Alignment (`align-items`, `align-content`, `align-self`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l03"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "cross-axis"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m12-l05",
        "moduleId": "m12",
        "order": 5,
        "title": "`flex-grow`, `flex-shrink`, `flex-basis` & Sizing Math",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l04"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "`flex-grow`,"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-flexbox"
      },
      {
        "id": "m12-l06",
        "moduleId": "m12",
        "order": 6,
        "title": "The `flex` Shorthand (`flex: 1`, `auto`, `none`) & `min-width: 0`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l05"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "the"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m12-l07",
        "moduleId": "m12",
        "order": 7,
        "title": "Auto Margins in Flexbox (`margin-left: auto` Navbar Push)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l06"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "auto"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m12-l08",
        "moduleId": "m12",
        "order": 8,
        "title": "Visual `order` vs DOM Accessibility Order",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l07"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "visual"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m12-l09",
        "moduleId": "m12",
        "order": 9,
        "title": "Nested Flexbox & Sticky Footer Cards",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l08"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "nested"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m12-l10",
        "moduleId": "m12",
        "order": 10,
        "title": "Flexbox vs Grid Decisions & Challenges",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m12-l09"
        ],
        "bookRef": {
          "chapters": [
            15
          ],
          "pages": "115-122"
        },
        "tags": [
          "css",
          "flexbox"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m13",
    "number": 13,
    "title": "Complete CSS Grid",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      16
    ],
    "bookPages": "123-130",
    "summary": "2D Grid containers & tracks, `fr` units, `repeat()`, `minmax()`, `auto-fit` vs `auto-fill`, `grid-template-areas`, line placement (`1 / -1`), `grid-auto-flow: dense`, implicit vs explicit grids, alignment (`place-items`), `subgrid`, and nested grids.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m12"
    ],
    "lessons": [
      {
        "id": "m13-l01",
        "moduleId": "m13",
        "order": 1,
        "title": "Grid Containers, Tracks, Lines & Cells",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "grid"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-css-grid"
      },
      {
        "id": "m13-l02",
        "moduleId": "m13",
        "order": 2,
        "title": "Fractional Units (`fr`), `repeat()` & `minmax()`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l01"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "fractional"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-css-grid"
      },
      {
        "id": "m13-l03",
        "moduleId": "m13",
        "order": 3,
        "title": "Responsive Card Grids (`auto-fit` vs `auto-fill`) with Zero Media Queries",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l02"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "responsive"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-css-grid"
      },
      {
        "id": "m13-l04",
        "moduleId": "m13",
        "order": 4,
        "title": "Named `grid-template-areas` (ASCII-Art Page Shell)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l03"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "named"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m13-l05",
        "moduleId": "m13",
        "order": 5,
        "title": "Line-Based Placement (`grid-column`, `grid-row`, `span`, `-1`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l04"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "line-based"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m13-l06",
        "moduleId": "m13",
        "order": 6,
        "title": "Implicit Grid & `grid-auto-flow` (`row`, `column`, `dense`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l05"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "implicit"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m13-l07",
        "moduleId": "m13",
        "order": 7,
        "title": "Grid Alignment (`place-items`, `place-content`, `*-self`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l06"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "grid"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m13-l08",
        "moduleId": "m13",
        "order": 8,
        "title": "Nested Alignment with CSS `subgrid`",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l07"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "nested"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m13-l09",
        "moduleId": "m13",
        "order": 9,
        "title": "12-Column Grids & Full-Bleed Article Patterns",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l08"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "12-column"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m13-l10",
        "moduleId": "m13",
        "order": 10,
        "title": "Grid Layout Verification & Debugging (`columns` vs Masonry)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m13-l09"
        ],
        "bookRef": {
          "chapters": [
            16
          ],
          "pages": "123-130"
        },
        "tags": [
          "css",
          "grid"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m14",
    "number": 14,
    "title": "Responsive & Adaptive Web Design",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      17,
      36
    ],
    "bookPages": "131-136, 283-286",
    "summary": "Mobile-first vs desktop-first, `<meta viewport>`, breakpoints, modern `@media` range syntax, `@container` container queries, user-preference queries (`prefers-color-scheme`, `prefers-reduced-motion`, `hover`/`pointer`), fluid spacing/type, safe areas, touch targets, and print CSS.",
    "estimatedHours": 4.0,
    "prerequisites": [
      "m13"
    ],
    "lessons": [
      {
        "id": "m14-l01",
        "moduleId": "m14",
        "order": 1,
        "title": "Mobile-First Design & The `<meta name=\"viewport\">` Tag",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "mobile-first"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-responsive-viewport"
      },
      {
        "id": "m14-l02",
        "moduleId": "m14",
        "order": 2,
        "title": "Breakpoints, Content-Driven Media Queries & Range Syntax",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l01"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "breakpoints,"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-responsive-viewport"
      },
      {
        "id": "m14-l03",
        "moduleId": "m14",
        "order": 3,
        "title": "Container Queries (`container-type: inline-size` & `@container`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l02"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "container"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-container-query"
      },
      {
        "id": "m14-l04",
        "moduleId": "m14",
        "order": 4,
        "title": "Intrinsic Layouts, Fluid Type (`clamp()`) & Spacing",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l03"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "intrinsic"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m14-l05",
        "moduleId": "m14",
        "order": 5,
        "title": "Adaptive User Preferences (`prefers-color-scheme`, `reduced-motion`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l04"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "adaptive"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m14-l06",
        "moduleId": "m14",
        "order": 6,
        "title": "Responsive Navigation & Touch Target Sizing",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l05"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "responsive"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m14-l07",
        "moduleId": "m14",
        "order": 7,
        "title": "Dark Mode Implementation (`color-scheme`, `[data-theme]`)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l06"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "dark"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m14-l08",
        "moduleId": "m14",
        "order": 8,
        "title": "Print Stylesheets (`@media print` & Fragmentation · Ch 36.2)",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l07"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "print"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m14-l09",
        "moduleId": "m14",
        "order": 9,
        "title": "Scroll Snap, Overscroll Behavior & Responsive Media",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l08"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "scroll"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m14-l10",
        "moduleId": "m14",
        "order": 10,
        "title": "Responsive Verification & 400% Reflow Testing",
        "subject": "css",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m14-l09"
        ],
        "bookRef": {
          "chapters": [
            17,
            36
          ],
          "pages": "131-136, 283-286"
        },
        "tags": [
          "css",
          "responsive"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m15",
    "number": 15,
    "title": "CSS Transforms, Transitions & Animations",
    "track": "track-a",
    "subject": "css",
    "bookChapters": [
      18
    ],
    "bookPages": "137-143",
    "summary": "2D/3D transforms (`translate`, `rotate`, `scale`, `skew`, `transform-origin`, `perspective`), transitions (`duration`, `timing-function`, `delay`), `@keyframes`, animation properties/fill-mode/direction, `@starting-style`, scroll-driven animations, reduced motion, and compositor performance.",
    "estimatedHours": 3.5,
    "prerequisites": [
      "m14"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m16",
    "number": 16,
    "title": "Professional CSS Components & Architecture",
    "track": "track-b",
    "subject": "css",
    "bookChapters": [
      19,
      20,
      21,
      22,
      57
    ],
    "bookPages": "144-157, 362-364",
    "summary": "Reusable UI components (buttons, cards, navbars, tabs, accordions, modals, tooltips, toasts, breadcrumbs, pagination, skeletons), BEM architecture, CSS `@layer`, `@scope`, `@property` registration, and CSS supply-chain security.",
    "estimatedHours": 4.5,
    "prerequisites": [
      "m15"
    ],
    "lessons": [
      {
        "id": "m16-l01",
        "moduleId": "m16",
        "order": 1,
        "title": "Design Tokens First & Button State Architecture",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "design"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l02",
        "moduleId": "m16",
        "order": 2,
        "title": "Cards, Navbars, Sidebars, Breadcrumbs & Pagination",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l01"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "cards,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l03",
        "moduleId": "m16",
        "order": 3,
        "title": "Tabs, Accordions, Modals, Dropdowns, Tooltips & Toasts",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l02"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "tabs,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l04",
        "moduleId": "m16",
        "order": 4,
        "title": "Skeleton Loaders, Loading States, Tables & Dashboard Shells",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l03"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "skeleton"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l05",
        "moduleId": "m16",
        "order": 5,
        "title": "BEM Naming & CSS File Architecture",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l04"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "bem"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l06",
        "moduleId": "m16",
        "order": 6,
        "title": "Cascade Layers (`@layer`) for Clean Priority Control",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l05"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "cascade"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l07",
        "moduleId": "m16",
        "order": 7,
        "title": "Scoped CSS (`@scope`) with Lower Boundaries",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l06"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "scoped"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l08",
        "moduleId": "m16",
        "order": 8,
        "title": "Typed Variables (`@property`) & Animated Gradients",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l07"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "typed"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l09",
        "moduleId": "m16",
        "order": 9,
        "title": "Modern CSS (`light-dark()`, `field-sizing`, `interpolate-size`)",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l08"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "modern"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m16-l10",
        "moduleId": "m16",
        "order": 10,
        "title": "CSS Supply-Chain Security, Self-Hosting & Framework Trade-Offs (Ch 57)",
        "subject": "css",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m16-l09"
        ],
        "bookRef": {
          "chapters": [
            19,
            20,
            21,
            22,
            57
          ],
          "pages": "144-157, 362-364"
        },
        "tags": [
          "css",
          "css"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      }
    ]
  },
  {
    "id": "m17",
    "number": 17,
    "title": "Complete JavaScript Fundamentals",
    "track": "track-a",
    "subject": "javascript",
    "bookChapters": [
      37
    ],
    "bookPages": "288-291",
    "summary": "Connecting JS cleanly (`defer`, `type=\"module\"`), console debugging, statements vs expressions, `var`/`let`/`const` & TDZ, primitive vs reference values, `BigInt`/`Symbol`, type conversion vs coercion, all operators, strict equality `===`, truthy/falsy vs nullish (`??`), conditionals, `switch`, and loops (`for`, `while`, `do-while`, `for...of`, `break`/`continue`).",
    "estimatedHours": 5.0,
    "prerequisites": [
      "m12"
    ],
    "lessons": [
      {
        "id": "m17-l01",
        "moduleId": "m17",
        "order": 1,
        "title": "Connecting JavaScript (`defer` & `module`) and Console",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "connecting"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l02",
        "moduleId": "m17",
        "order": 2,
        "title": "Statements, Expressions & Comments",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l01"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "statements,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l03",
        "moduleId": "m17",
        "order": 3,
        "title": "Variables (`var`, `let`, `const`) & Temporal Dead Zone",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l02"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "variables"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-js-variables"
      },
      {
        "id": "m17-l04",
        "moduleId": "m17",
        "order": 4,
        "title": "Primitive vs Reference Values & The Seven Primitives",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l03"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "primitive"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-object-references"
      },
      {
        "id": "m17-l05",
        "moduleId": "m17",
        "order": 5,
        "title": "Strings, Numbers, Booleans, `null`, `undefined`, `BigInt` & `Symbol`",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l04"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "strings,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l06",
        "moduleId": "m17",
        "order": 6,
        "title": "Explicit Type Conversion vs Implicit Coercion",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l05"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "explicit"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l07",
        "moduleId": "m17",
        "order": 7,
        "title": "Operators (Arithmetic, Assignment, Comparison, Logical, Ternary, Bitwise) & Precedence",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l06"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "operators"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l08",
        "moduleId": "m17",
        "order": 8,
        "title": "Strict Equality (`===`), Truthy & Falsy Values",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l07"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "strict"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l09",
        "moduleId": "m17",
        "order": 9,
        "title": "Conditionals (`if / else`) & `switch` Statements",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l08"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "conditionals"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l10",
        "moduleId": "m17",
        "order": 10,
        "title": "`for`, `while`, `do-while`, `for...of`, `break` & `continue`",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l09"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "`for`,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l11",
        "moduleId": "m17",
        "order": 11,
        "title": "Output-Prediction & Edge-Case Tracing Drills",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l10"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "output-prediction"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m17-l12",
        "moduleId": "m17",
        "order": 12,
        "title": "Pure Helper Functions & Input Validation Starter",
        "subject": "javascript",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m17-l11"
        ],
        "bookRef": {
          "chapters": [
            37
          ],
          "pages": "288-291"
        },
        "tags": [
          "javascript",
          "pure"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m18",
    "number": 18,
    "title": "JavaScript Functions, Arrays & Objects",
    "track": "track-a",
    "subject": "javascript",
    "bookChapters": [
      38,
      39,
      40
    ],
    "bookPages": "292-302",
    "summary": "Function declarations/expressions/arrows, default & rest params, callbacks, lexical scope/hoisting/closures, recursion, array methods (`map`, `filter`, `reduce`, `find`, `some`, `every`, `toSorted`), strings, objects, destructuring, spread, optional chaining (`?.`), `Set`/`Map`, `WeakMap`/`WeakSet`, `JSON`, `Date`, `Math`.",
    "estimatedHours": 5.5,
    "prerequisites": [
      "m17"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m19",
    "number": 19,
    "title": "Advanced JavaScript & Execution Model",
    "track": "track-b",
    "subject": "javascript",
    "bookChapters": [
      39,
      40,
      41,
      42
    ],
    "bookPages": "296-309",
    "summary": "Execution contexts, call stack, lexical environments & scope chains, `this` / `call` / `apply` / `bind`, prototypes & ES classes (private `#fields`, inheritance, getters/setters), ES Modules, error handling (`try/catch/finally`, custom `Error`), RegExp, iterators & generators, functional patterns, and the Event Loop (tasks vs microtasks, Promises, `async`/`await`, combinators `all`/`allSettled`/`race`/`any`).",
    "estimatedHours": 5.5,
    "prerequisites": [
      "m18"
    ],
    "lessons": [
      {
        "id": "m19-l01",
        "moduleId": "m19",
        "order": 1,
        "title": "Execution Contexts, Call Stack & Lexical Environments",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "execution"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-event-loop"
      },
      {
        "id": "m19-l02",
        "moduleId": "m19",
        "order": 2,
        "title": "`this` Keyword Rules & Explicit Binding (`call`, `apply`, `bind`)",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l01"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "`this`"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l03",
        "moduleId": "m19",
        "order": 3,
        "title": "Prototypes, Prototype Chains, Classes & Private `#Fields`",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l02"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "prototypes,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l04",
        "moduleId": "m19",
        "order": 4,
        "title": "ES Modules (`import` / `export`) & Encapsulation",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l03"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "es"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l05",
        "moduleId": "m19",
        "order": 5,
        "title": "Error Handling (`try / catch / finally`) & Custom Errors",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l04"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "error"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l06",
        "moduleId": "m19",
        "order": 6,
        "title": "Regular Expressions (`RegExp`), Iterators & Generators",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l05"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "regular"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l07",
        "moduleId": "m19",
        "order": 7,
        "title": "Asynchronous Execution: Event Loop, Task Queue & Microtasks",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l06"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "asynchronous"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-event-loop"
      },
      {
        "id": "m19-l08",
        "moduleId": "m19",
        "order": 8,
        "title": "Promises & Chaining (Pending, Fulfilled, Rejected)",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l07"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "promises"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-promises"
      },
      {
        "id": "m19-l09",
        "moduleId": "m19",
        "order": 9,
        "title": "`async` / `await` & Sequential vs Parallel Pitfalls",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l08"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "`async`"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l10",
        "moduleId": "m19",
        "order": 10,
        "title": "Promise Combinators (`all`, `allSettled`, `race`, `any`)",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l09"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "promise"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-promises"
      },
      {
        "id": "m19-l11",
        "moduleId": "m19",
        "order": 11,
        "title": "Typed Arrays (`ArrayBuffer`, `Uint8Array`, `DataView`) & TextEncoder",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l10"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "typed"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m19-l12",
        "moduleId": "m19",
        "order": 12,
        "title": "Functional Purity & Side-Effect Isolation",
        "subject": "javascript",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m19-l11"
        ],
        "bookRef": {
          "chapters": [
            39,
            40,
            41,
            42
          ],
          "pages": "296-309"
        },
        "tags": [
          "javascript",
          "functional"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      }
    ]
  },
  {
    "id": "m20",
    "number": 20,
    "title": "DOM Manipulation & Safe Mutation",
    "track": "track-a",
    "subject": "browser",
    "bookChapters": [
      43
    ],
    "bookPages": "311-314",
    "summary": "DOM tree nodes vs elements, selection (`getElementById`, `getElementsByClassName`, `querySelector`, `querySelectorAll`, `closest`), `textContent` vs `innerText` vs `innerHTML` risks, creating/appending/removing/replacing nodes, traversal, attributes vs properties, `dataset`, `classList`, and style manipulation.",
    "estimatedHours": 4.0,
    "prerequisites": [
      "m18"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m21",
    "number": 21,
    "title": "JavaScript Events, Forms & Interaction",
    "track": "track-a",
    "subject": "browser",
    "bookChapters": [
      44,
      64
    ],
    "bookPages": "315-318",
    "summary": "`addEventListener` options, mouse/keyboard/input/change/submit events, `event.target` vs `currentTarget`, capturing vs bubbling phases, event delegation, `preventDefault()` vs `stopPropagation()`, custom events, form validation, accessible interaction, debouncing, and throttling.",
    "estimatedHours": 4.0,
    "prerequisites": [
      "m20"
    ],
    "lessons": [
      {
        "id": "m21-l01",
        "moduleId": "m21",
        "order": 1,
        "title": "`addEventListener`, Listener Options & Cleanup",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "`addeventlistener`,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m21-l02",
        "moduleId": "m21",
        "order": 2,
        "title": "Mouse, Keyboard, `input`, `change` & `submit` Events",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l01"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "mouse,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m21-l03",
        "moduleId": "m21",
        "order": 3,
        "title": "Event Bubbling, Capturing & `target` vs `currentTarget`",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l02"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "event"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-event-bubbling"
      },
      {
        "id": "m21-l04",
        "moduleId": "m21",
        "order": 4,
        "title": "Event Delegation with `closest()`",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l03"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "event"
        ],
        "modes": [
          "complete",
          "exam"
        ],
        "labId": "lab-event-bubbling"
      },
      {
        "id": "m21-l05",
        "moduleId": "m21",
        "order": 5,
        "title": "`preventDefault()`, `stopPropagation()` & Custom Events",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l04"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "`preventdefault()`,"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m21-l06",
        "moduleId": "m21",
        "order": 6,
        "title": "Dynamic Form Validation & Accessible Error UX",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l05"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "dynamic"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m21-l07",
        "moduleId": "m21",
        "order": 7,
        "title": "Accessible Interaction: Native Buttons vs Div Clicks",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l06"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "accessible"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m21-l08",
        "moduleId": "m21",
        "order": 8,
        "title": "Debouncing & Throttling High-Frequency Events",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l07"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "debouncing"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      },
      {
        "id": "m21-l09",
        "moduleId": "m21",
        "order": 9,
        "title": "Interactive Mini App: Password Toggle & Calculator",
        "subject": "browser",
        "track": "track-a",
        "estimatedMinutes": 12,
        "priority": "Core",
        "prerequisites": [
          "m21-l08"
        ],
        "bookRef": {
          "chapters": [
            44,
            64
          ],
          "pages": "315-318"
        },
        "tags": [
          "browser",
          "interactive"
        ],
        "modes": [
          "complete",
          "exam"
        ]
      }
    ]
  },
  {
    "id": "m22",
    "number": 22,
    "title": "Browser APIs & Modern Web Development",
    "track": "track-b",
    "subject": "browser",
    "bookChapters": [
      45,
      46,
      47,
      62
    ],
    "bookPages": "319-329",
    "summary": "Fetch API & REST error handling, `AbortController`, `localStorage`, `sessionStorage`, Cookies, IndexedDB, `URL`/`URLSearchParams`, `History`, Clipboard & Geolocation permissions, `IntersectionObserver`/`ResizeObserver`/`MutationObserver`, Web Workers, Service Workers & PWA, Canvas, SVG, WebSockets/SSE, and Core Web Vitals.",
    "estimatedHours": 5.5,
    "prerequisites": [
      "m21"
    ],
    "lessons": [
      {
        "id": "m22-l01",
        "moduleId": "m22",
        "order": 1,
        "title": "Fetch API Lifecycle & Checking `response.ok`",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "fetch"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-fetch-lifecycle"
      },
      {
        "id": "m22-l02",
        "moduleId": "m22",
        "order": 2,
        "title": "`AbortController`, Timeouts & Race-Condition Cleanup",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l01"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "`abortcontroller`,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l03",
        "moduleId": "m22",
        "order": 3,
        "title": "`localStorage`, `sessionStorage` & Cookies Trust Boundaries",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l02"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "`localstorage`,"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-browser-storage"
      },
      {
        "id": "m22-l04",
        "moduleId": "m22",
        "order": 4,
        "title": "IndexedDB & Cache API Fundamentals",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l03"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "indexeddb"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l05",
        "moduleId": "m22",
        "order": 5,
        "title": "`URL`, `URLSearchParams` & `History` API",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l04"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "`url`,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l06",
        "moduleId": "m22",
        "order": 6,
        "title": "Clipboard, Geolocation & Permission Boundaries",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l05"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "clipboard,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l07",
        "moduleId": "m22",
        "order": 7,
        "title": "`IntersectionObserver`, `ResizeObserver` & `MutationObserver`",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l06"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "`intersectionobserver`,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l08",
        "moduleId": "m22",
        "order": 8,
        "title": "Canvas 2D Graphics vs Vector SVG",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l07"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "canvas"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l09",
        "moduleId": "m22",
        "order": 9,
        "title": "Web Workers, Service Workers & PWA Fundamentals",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l08"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "web"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l10",
        "moduleId": "m22",
        "order": 10,
        "title": "Polling vs Server-Sent Events (SSE) vs WebSockets (Ch 47)",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l09"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "polling"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l11",
        "moduleId": "m22",
        "order": 11,
        "title": "Browser Performance & Core Web Vitals (LCP, INP, CLS)",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l10"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "browser"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m22-l12",
        "moduleId": "m22",
        "order": 12,
        "title": "Web Components (Custom Elements, `<template>`, `<slot>`, Shadow DOM)",
        "subject": "browser",
        "track": "track-b",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m22-l11"
        ],
        "bookRef": {
          "chapters": [
            45,
            46,
            47,
            62
          ],
          "pages": "319-329"
        },
        "tags": [
          "browser",
          "web"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      }
    ]
  },
  {
    "id": "m23",
    "number": 23,
    "title": "Backend & Full-Stack Extension (Track C)",
    "track": "track-c",
    "subject": "fullstack",
    "bookChapters": [
      48,
      49,
      50,
      51,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      59,
      63
    ],
    "bookPages": "331-371, 383-385",
    "summary": "Optional Track C extension covering Node.js (V8/libuv), NPM & `package.json`, ESM vs CommonJS, `fs`/paths/processes/events, Buffers/Streams/Backpressure, HTTP servers & Node `node:test`, Express 5 middleware & REST API contracts, PostgreSQL/SQL & transactions, Document DBs (MongoDB/Firestore), TypeScript, Tailwind/Sass/React intro, Authentication/JWT architecture, Docker & CI.",
    "estimatedHours": 7.5,
    "prerequisites": [
      "m22"
    ],
    "lessons": [
      {
        "id": "m23-l01",
        "moduleId": "m23",
        "order": 1,
        "title": "Node.js Runtime Architecture (V8, libuv & Non-Blocking I/O)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "node.js"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-fsd-request-trace"
      },
      {
        "id": "m23-l02",
        "moduleId": "m23",
        "order": 2,
        "title": "NPM, `package.json`, `package-lock.json` & Reproducible Builds",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l01"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "npm,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l03",
        "moduleId": "m23",
        "order": 3,
        "title": "ES Modules (`import`/`export`) vs CommonJS (`require`)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l02"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "es"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l04",
        "moduleId": "m23",
        "order": 4,
        "title": "Filesystem (`node:fs/promises`), Paths & Path-Traversal Prevention",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l03"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "filesystem"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l05",
        "moduleId": "m23",
        "order": 5,
        "title": "Processes, `EventEmitter` & Graceful Shutdown",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l04"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "processes,"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l06",
        "moduleId": "m23",
        "order": 6,
        "title": "Buffers, Streams, Backpressure & `pipeline()`",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l05"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "buffers,"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-node-streams"
      },
      {
        "id": "m23-l07",
        "moduleId": "m23",
        "order": 7,
        "title": "Native `node:http` Servers & Automated `node:test` Suites",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l06"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "native"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l08",
        "moduleId": "m23",
        "order": 8,
        "title": "Express.js 5 Routing, Ordered Middleware & Error Boundaries",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l07"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "express.js"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-express-middleware"
      },
      {
        "id": "m23-l09",
        "moduleId": "m23",
        "order": 9,
        "title": "REST Contracts, Pagination, HTTP Semantics & Status Codes",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l08"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "rest"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-rest-contract"
      },
      {
        "id": "m23-l10",
        "moduleId": "m23",
        "order": 10,
        "title": "SQL, Relational Design (PostgreSQL), Constraints & Transactions",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l09"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "sql,"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-sql-transactions"
      },
      {
        "id": "m23-l11",
        "moduleId": "m23",
        "order": 11,
        "title": "Document Databases (MongoDB & Cloud Firestore) & Repositories",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l10"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "document"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-nosql-modeling"
      },
      {
        "id": "m23-l12",
        "moduleId": "m23",
        "order": 12,
        "title": "TypeScript Types, Narrowing & Toolchain (Vite, ESLint, Prettier)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l11"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "typescript"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l13",
        "moduleId": "m23",
        "order": 13,
        "title": "React Component Architecture, State Immutability & Hooks (Ch 57.2)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l12"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "react"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m23-l14",
        "moduleId": "m23",
        "order": 14,
        "title": "Application Architecture, Sessions, JWT & Authorization (Ch 58)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l13"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "application"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-auth-jwt-session"
      },
      {
        "id": "m23-l15",
        "moduleId": "m23",
        "order": 15,
        "title": "Deployment, Docker Containers, CI Pipelines & Monitoring (Ch 59)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m23-l14"
        ],
        "bookRef": {
          "chapters": [
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "331-371, 383-385"
        },
        "tags": [
          "fullstack",
          "deployment,"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-docker-cicd"
      }
    ]
  },
  {
    "id": "m24",
    "number": 24,
    "title": "Optional Web Security (Track D)",
    "track": "track-d",
    "subject": "security",
    "bookChapters": [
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
    "bookPages": "179-274, 373-378",
    "summary": "Isolated optional security curriculum: Client trust boundary, CIA/STRIDE & OWASP Top 10 (2025), isolated Docker labs, passive/active recon, HTTP/CORS/SOP/cookies/JWT, Reflected/Stored/DOM XSS & 7-layer defenses, CSRF, Clickjacking, IDOR, SSRF, CSP nonces & headers, safe phishing analysis, secure templates, pentest reporting, Python page auditor, and defensive regression tests.",
    "estimatedHours": 8.0,
    "prerequisites": [
      "m21"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        "labId": "lab-csp-headers"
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  },
  {
    "id": "m25",
    "number": 25,
    "title": "Backend Databases, Caching & ORM Architecture",
    "track": "track-c",
    "subject": "fullstack",
    "bookChapters": [
      54,
      55,
      63
    ],
    "bookPages": "352-358, 383-385",
    "summary": "Relational normalization, PostgreSQL B-Tree/GIN indexing, EXPLAIN ANALYZE query tuning, zero-downtime schema migrations, connection pooling, Prisma/Drizzle ORMs vs raw parameterized SQL, N+1 query elimination, Redis cache-aside & TTL strategies, optimistic concurrency versioning, and multi-tenant data isolation.",
    "estimatedHours": 6.5,
    "prerequisites": [
      "m23"
    ],
    "lessons": [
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        "labId": "lab-rest-contract"
      }
    ]
  },
  {
    "id": "m26",
    "number": 26,
    "title": "Full-Stack Real-Time Systems, Queues, Testing & DevOps",
    "track": "track-c",
    "subject": "fullstack",
    "bookChapters": [
      56,
      57,
      58,
      59,
      63
    ],
    "bookPages": "359-372, 383-385",
    "summary": "Real-time communication models (HTTP Polling vs Server-Sent Events vs WebSockets), background job queues & dead-letter retries, rate limiting & brute-force defenses, structured JSON logging & OpenTelemetry correlation IDs, Full-Stack Integration Testing, CORS credential rules, Docker multi-stage hardening, healthchecks, and production checklists.",
    "estimatedHours": 6.5,
    "prerequisites": [
      "m25"
    ],
    "lessons": [
      {
        "id": "m26-l01",
        "moduleId": "m26",
        "order": 1,
        "title": "Real-Time Architecture: Short Polling, SSE & WebSockets",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "real-time"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m26-l02",
        "moduleId": "m26",
        "order": 2,
        "title": "Background Job Queues, Retries & Dead-Letter Queues",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l01"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "background"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-fsd-request-trace"
      },
      {
        "id": "m26-l03",
        "moduleId": "m26",
        "order": 3,
        "title": "Rate Limiting, Sliding Windows & Brute-Force Protection",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l02"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "rate"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-express-middleware"
      },
      {
        "id": "m26-l04",
        "moduleId": "m26",
        "order": 4,
        "title": "Structured JSON Logging, Request IDs & Redaction",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l03"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "structured"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      },
      {
        "id": "m26-l05",
        "moduleId": "m26",
        "order": 5,
        "title": "Full-Stack Contract Validation (Shared Schemas End-to-End)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l04"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "full-stack"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-rest-contract"
      },
      {
        "id": "m26-l06",
        "moduleId": "m26",
        "order": 6,
        "title": "Testing Pyramid: Unit, API Integration & Playwright E2E",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l05"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "testing"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-docker-cicd"
      },
      {
        "id": "m26-l07",
        "moduleId": "m26",
        "order": 7,
        "title": "Cross-Origin Frontend + Backend Architecture (CORS & BFF)",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l06"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "cross-origin"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-auth-jwt-session"
      },
      {
        "id": "m26-l08",
        "moduleId": "m26",
        "order": 8,
        "title": "Multi-Stage Docker Builds, Non-Root Users & Healthchecks",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l07"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "multi-stage"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-docker-cicd"
      },
      {
        "id": "m26-l09",
        "moduleId": "m26",
        "order": 9,
        "title": "Frontend–Backend State Sync, Optimistic UI & Offline Resilience",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l08"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "frontend–backend"
        ],
        "modes": [
          "complete",
          "advanced"
        ],
        "labId": "lab-fsd-request-trace"
      },
      {
        "id": "m26-l10",
        "moduleId": "m26",
        "order": 10,
        "title": "Full-Stack Developer Production Readiness Checklist",
        "subject": "fullstack",
        "track": "track-c",
        "estimatedMinutes": 12,
        "priority": "Enrichment",
        "prerequisites": [
          "m26-l09"
        ],
        "bookRef": {
          "chapters": [
            56,
            57,
            58,
            59,
            63
          ],
          "pages": "359-372, 383-385"
        },
        "tags": [
          "fullstack",
          "full-stack"
        ],
        "modes": [
          "complete",
          "advanced"
        ]
      }
    ]
  }
];

export const ALL_LESSON_METAS: LessonMeta[] = ALL_MODULES.flatMap((m) => m.lessons);

export function getModuleById(moduleId: string): ModuleDefinition | undefined {
  return ALL_MODULES.find((m) => m.id === moduleId);
}

export function getLessonMetaById(lessonId: string): LessonMeta | undefined {
  return ALL_LESSON_METAS.find((l) => l.id === lessonId);
}
