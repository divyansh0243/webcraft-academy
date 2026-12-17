import {
  HtmlStructureLab, RequestFlowLab, UrlAnatomyLab, FormBuilderLab, TableMergerLab, DomTreeLab,
} from "./WebHtmlLabs";
import {
  SelectorPlaygroundLab, SpecificityLab, CascadeLab, BoxModelLab, MarginCollapseLab, CssUnitsLab, TypographyLab, ColorContrastLab,
} from "./CssCoreLabs";
import {
  PositioningLab, StackingContextLab, FlexboxLab, CssGridLab, ContainerQueryLab, ResponsiveViewportLab, AnimationEasingLab,
} from "./CssLayoutLabs";
import {
  JsVariablesLab, FunctionExecutionLab, JsArraysLab, ObjectReferencesLab, ClosuresLab, EventLoopLab, PromisesLab,
} from "./JsEngineLabs";
import {
  EventBubblingLab, FetchLifecycleLab, BrowserStorageLab, DomMutationLab, XssContextsLab, CspHeadersLab,
} from "./BrowserSecurityLabs";

export interface LabMeta {
  id: string;
  title: string;
  category: "Web & HTML" | "CSS Core" | "CSS Layout & Motion" | "JS Engine" | "Browser & Security";
  summary: string;
  bookRef: string;
}

export const ALL_LABS: LabMeta[] = [
  { id: "lab-html-structure", title: "HTML5 Semantic Structure Builder", category: "Web & HTML", summary: "Toggle page landmarks and inspect live wireframe + generated markup.", bookRef: "Ch 2-3" },
  { id: "lab-request-flow", title: "Browser Request-Response Pipeline", category: "Web & HTML", summary: "Step through URL parse -> DNS -> TCP/TLS -> HTTP -> Critical Rendering Path.", bookRef: "Ch 1" },
  { id: "lab-url-anatomy", title: "URL Anatomy & Query Parser", category: "Web & HTML", summary: "Dissect live URLs into scheme, host, port, pathname, searchParams, and hash.", bookRef: "Ch 1 & 65" },
  { id: "lab-form-builder", title: "HTML5 Form & Constraint Validation", category: "Web & HTML", summary: "Test input types, required, minlength, and browser Constraint API state.", bookRef: "Ch 5" },
  { id: "lab-table-merger", title: "Accessible Table Cell Merger", category: "Web & HTML", summary: "Manipulate colspan, rowspan, and scope attributes live on a matrix table.", bookRef: "Ch 6" },
  { id: "lab-dom-tree", title: "Interactive DOM Tree Inspector", category: "Web & HTML", summary: "Inspect parentNode, children, node types, and landmark roles.", bookRef: "Ch 2 & 39" },

  { id: "lab-selector-playground", title: "CSS Selector Matching Playground", category: "CSS Core", summary: "Test classes, attributes, combinators, and :not() filters against sample DOM.", bookRef: "Ch 9 & 38" },
  { id: "lab-specificity", title: "CSS Specificity Weight Calculator", category: "CSS Core", summary: "Compare (ID, Class, Type) tuples and see why 11 classes never beat 1 ID.", bookRef: "Ch 10" },
  { id: "lab-cascade", title: "Cascade & @layer Priority Simulator", category: "CSS Core", summary: "Explore !important, @layer tiers, specificity, and source order resolution.", bookRef: "Ch 10 & 38" },
  { id: "lab-box-model", title: "Interactive CSS Box Model Lab", category: "CSS Core", summary: "Switch content-box vs border-box and adjust margin, border, padding, width.", bookRef: "Ch 11" },
  { id: "lab-margin-collapse", title: "Vertical Margin Collapsing Lab", category: "CSS Core", summary: "Observe max() margin collapse vs Flex/Grid non-collapsing behavior.", bookRef: "Ch 11" },
  { id: "lab-css-units", title: "CSS Units & clamp() Converter", category: "CSS Core", summary: "Convert rem, em, vw, and fluid clamp() dynamically across sizes.", bookRef: "Ch 16-17" },
  { id: "lab-typography", title: "Editorial Typography Measure Lab", category: "CSS Core", summary: "Tune font-size, unitless line-height, and ch measure readability.", bookRef: "Ch 17" },
  { id: "lab-color-contrast", title: "Color & WCAG AA/AAA Contrast Checker", category: "CSS Core", summary: "Compute relative luminance ratio live between foreground and surface colors.", bookRef: "Ch 7 & 17" },

  { id: "lab-positioning", title: "CSS Positioning Coordinate Lab", category: "CSS Layout & Motion", summary: "Compare static, relative, absolute, and sticky box flow and offsets.", bookRef: "Ch 13" },
  { id: "lab-stacking-context", title: "Stacking Context & z-index Trap Lab", category: "CSS Layout & Motion", summary: "See why transform/z-index on a parent isolates child z-index: 999.", bookRef: "Ch 13" },
  { id: "lab-flexbox", title: "Flexbox Alignment Playground", category: "CSS Layout & Motion", summary: "Adjust flex-direction, justify-content, align-items, and gap live.", bookRef: "Ch 14" },
  { id: "lab-css-grid", title: "CSS Grid Track & Span Designer", category: "CSS Layout & Motion", summary: "Configure fr columns, grid gaps, and multi-track spans.", bookRef: "Ch 15" },
  { id: "lab-container-query", title: "Container Query Component Resizer", category: "CSS Layout & Motion", summary: "Resize parent container to watch component adapt independently of viewport.", bookRef: "Ch 38" },
  { id: "lab-responsive-viewport", title: "Responsive Breakpoint Simulator", category: "CSS Layout & Motion", summary: "Switch 320px to 1280px breakpoints and inspect grid columns.", bookRef: "Ch 16" },
  { id: "lab-animation-easing", title: "Transitions & Cubic-Bezier Easing Lab", category: "CSS Layout & Motion", summary: "Compare linear, ease, ease-out, and custom bezier motion curves.", bookRef: "Ch 18" },

  { id: "lab-js-variables", title: "JS var vs let vs const & TDZ Lab", category: "JS Engine", summary: "Compare hoisting, block scope, Temporal Dead Zone, and reassignment rules.", bookRef: "Ch 19 & 36" },
  { id: "lab-function-execution", title: "Call Stack & Execution Frame Tracer", category: "JS Engine", summary: "Step through frame push, parameter binding, return value, and pop.", bookRef: "Ch 19 & 36" },
  { id: "lab-js-arrays", title: "Immutable Array Pipeline (.filter/.map/.reduce)", category: "JS Engine", summary: "Watch filter threshold, map grace adjustment, and reduce aggregate update.", bookRef: "Ch 20" },
  { id: "lab-object-references", title: "Object Alias vs Shallow vs structuredClone", category: "JS Engine", summary: "Compare reference aliasing, spread copies, and deep cloning.", bookRef: "Ch 20 & 36" },
  { id: "lab-closures", title: "Lexical Closure Environment Lab", category: "JS Engine", summary: "Operate independent counter closures retaining private state.", bookRef: "Ch 36" },
  { id: "lab-event-loop", title: "Animated JS Event Loop Visualizer", category: "JS Engine", summary: "Trace synchronous call stack, priority microtask queue, and timer macrotasks.", bookRef: "Ch 41" },
  { id: "lab-promises", title: "Promise.all vs allSettled vs race Lab", category: "JS Engine", summary: "Simulate fulfillment/rejection combinations across promise combinators.", bookRef: "Ch 42" },

  { id: "lab-event-bubbling", title: "DOM Event Capture & Bubbling Tracer", category: "Browser & Security", summary: "Trace capture, target, bubble, and stopPropagation() behavior.", bookRef: "Ch 40" },
  { id: "lab-fetch-lifecycle", title: "Fetch Response & AbortController Lab", category: "Browser & Security", summary: "Observe HTTP 404/500 resolution behavior and signal cancellation.", bookRef: "Ch 45" },
  { id: "lab-browser-storage", title: "localStorage vs sessionStorage vs HttpOnly Cookie", category: "Browser & Security", summary: "Compare lifetime, script exposure, and security rules across storage APIs.", bookRef: "Ch 29 & 46" },
  { id: "lab-dom-mutation", title: "Safe DOM Manipulation Node List", category: "Browser & Security", summary: "Append/remove textContent-safe nodes without parser injection.", bookRef: "Ch 39" },
  { id: "lab-xss-contexts", title: "XSS Sanitization & Sink Comparator", category: "Browser & Security", summary: "Inspect safely how textContent neutralizes markup vs innerHTML risks.", bookRef: "Ch 25 & 60" },
  { id: "lab-csp-headers", title: "Content-Security-Policy Audit Analyzer", category: "Browser & Security", summary: "Evaluate CSP header strings for unsafe-inline, wildcards, and clickjacking gaps.", bookRef: "Ch 27 & 60" },
];

export function LabRenderer({ labId }: { labId: string }) {
  switch (labId) {
    case "lab-html-structure": return <HtmlStructureLab />;
    case "lab-request-flow": return <RequestFlowLab />;
    case "lab-url-anatomy": return <UrlAnatomyLab />;
    case "lab-form-builder": return <FormBuilderLab />;
    case "lab-table-merger": return <TableMergerLab />;
    case "lab-dom-tree": return <DomTreeLab />;

    case "lab-selector-playground": return <SelectorPlaygroundLab />;
    case "lab-specificity": return <SpecificityLab />;
    case "lab-cascade": return <CascadeLab />;
    case "lab-box-model": return <BoxModelLab />;
    case "lab-margin-collapse": return <MarginCollapseLab />;
    case "lab-css-units": return <CssUnitsLab />;
    case "lab-typography": return <TypographyLab />;
    case "lab-color-contrast": return <ColorContrastLab />;

    case "lab-positioning": return <PositioningLab />;
    case "lab-stacking-context": return <StackingContextLab />;
    case "lab-flexbox": return <FlexboxLab />;
    case "lab-css-grid": return <CssGridLab />;
    case "lab-container-query": return <ContainerQueryLab />;
    case "lab-responsive-viewport": return <ResponsiveViewportLab />;
    case "lab-animation-easing": return <AnimationEasingLab />;

    case "lab-js-variables": return <JsVariablesLab />;
    case "lab-function-execution": return <FunctionExecutionLab />;
    case "lab-js-arrays": return <JsArraysLab />;
    case "lab-object-references": return <ObjectReferencesLab />;
    case "lab-closures": return <ClosuresLab />;
    case "lab-event-loop": return <EventLoopLab />;
    case "lab-promises": return <PromisesLab />;

    case "lab-event-bubbling": return <EventBubblingLab />;
    case "lab-fetch-lifecycle": return <FetchLifecycleLab />;
    case "lab-browser-storage": return <BrowserStorageLab />;
    case "lab-dom-mutation": return <DomMutationLab />;
    case "lab-xss-contexts": return <XssContextsLab />;
    case "lab-csp-headers": return <CspHeadersLab />;
    default: return <p className="muted-note">Unknown laboratory ID: {labId}</p>;
  }
}
