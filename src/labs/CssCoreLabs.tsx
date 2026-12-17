import { useMemo, useState } from "react";

const SAMPLE_ITEMS = [
  { id: "card-1", tag: "article.card.featured", label: "<article class=\"card featured\" data-tier=\"core\">" },
  { id: "card-2", tag: "article.card", label: "<article class=\"card\">" },
  { id: "btn-1", tag: "button.cta.primary", label: "<button class=\"cta primary\">Enroll</button>" },
  { id: "note-1", tag: "p.note", label: "<p class=\"note\">Prereq complete</p>" },
];

export function SelectorPlaygroundLab() {
  const [selector, setSelector] = useState(".card");
  const matches = useMemo(() => {
    const q = selector.trim();
    if (!q) return new Set<string>();
    return new Set(
      SAMPLE_ITEMS.filter((item) => {
        if (q === "*") return true;
        if (q.startsWith("#")) return item.id === q.slice(1);
        if (q === "article.card.featured") return item.id === "card-1";
        if (q === ".card") return item.tag.includes(".card");
        if (q === "article") return item.tag.startsWith("article");
        if (q === "button") return item.tag.startsWith("button");
        if (q === "[data-tier='core']" || q === "[data-tier]") return item.id === "card-1";
        if (q === "article.card:not(.featured)") return item.id === "card-2";
        return item.tag.includes(q.replace(".", "")) || item.label.includes(q);
      }).map((i) => i.id)
    );
  }, [selector]);

  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        {[".card", "article.card.featured", "article.card:not(.featured)", "[data-tier='core']", "button"].map((preset) => (
          <button key={preset} type="button" className="btn-chip" onClick={() => setSelector(preset)}><code>{preset}</code></button>
        ))}
      </div>
      <input type="text" value={selector} onChange={(e) => setSelector(e.target.value)} className="lab-input mono" placeholder="Try .card, article, [data-tier='core']" />
      <div className="lab-stack">
        {SAMPLE_ITEMS.map((item) => (
          <div key={item.id} className={`match-row ${matches.has(item.id) ? "matched" : ""}`}>
            <code>{item.label}</code>
            <span>{matches.has(item.id) ? "MATCHED" : "not matched"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function calcSpecificity(sel: string): [number, number, number] {
  const clean = sel.replace(/:where\([^)]*\)/g, "");
  const ids = (clean.match(/#[A-Za-z0-9_-]+/g) || []).length;
  const classes = (clean.match(/\.[A-Za-z0-9_-]+|\[[^\]]+\]|:(?!not\(|where\(|is\(|:)[A-Za-z0-9_-]+/g) || []).length;
  const types = (clean.replace(/#[A-Za-z0-9_-]+|\.[A-Za-z0-9_-]+|\[[^\]]+\]|:[A-Za-z0-9_-]+(\([^)]*\))?/g, " ").match(/\b[a-zA-Z][a-zA-Z0-9-]*\b/g) || []).length;
  return [ids, classes, types];
}

export function SpecificityLab() {
  const [selA, setSelA] = useState("#nav .item a:hover");
  const [selB, setSelB] = useState("header nav ul li a.active");
  const a = calcSpecificity(selA);
  const b = calcSpecificity(selB);
  const cmp = a[0] !== b[0] ? a[0] - b[0] : a[1] !== b[1] ? a[1] - b[1] : a[2] - b[2];

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>Selector A</span><input value={selA} onChange={(e) => setSelA(e.target.value)} className="lab-input mono" /></label>
        <div className="spec-tuple"><span>(ID: {a[0]}, Class/Attr/Pseudo: {a[1]}, Type: {a[2]})</span></div>
      </div>
      <div className="card lab-stack">
        <label className="lab-field"><span>Selector B</span><input value={selB} onChange={(e) => setSelB(e.target.value)} className="lab-input mono" /></label>
        <div className="spec-tuple"><span>(ID: {b[0]}, Class/Attr/Pseudo: {b[1]}, Type: {b[2]})</span></div>
      </div>
      <div className="badge-ok" style={{ gridColumn: "1 / -1" }}>
        Winner: {cmp > 0 ? `Selector A (${a.join(", ")})` : cmp < 0 ? `Selector B (${b.join(", ")})` : "Tie — later source order wins"}
      </div>
    </div>
  );
}

export function CascadeLab() {
  const [useLayer, setUseLayer] = useState(true);
  const [useImportant, setUseImportant] = useState(false);
  const [orderReversed, setOrderReversed] = useState(false);

  const winner = useImportant
    ? "Rule 1 (`!important` beats normal cascade regardless of layer)"
    : useLayer
      ? "Rule 2 (`@layer overrides` wins cleanly over `@layer base` even with lower selector specificity!)"
      : orderReversed
        ? "Rule 1 (equal specificity, came later in source)"
        : "Rule 2 (higher selector specificity `.card.featured`)";

  return (
    <div className="lab-stack">
      <div className="lab-controls card">
        <label className="lab-check"><input type="checkbox" checked={useLayer} onChange={(e) => setUseLayer(e.target.checked)} /> Group rules inside <code>@layer base, overrides;</code></label>
        <label className="lab-check"><input type="checkbox" checked={orderReversed} onChange={(e) => setOrderReversed(e.target.checked)} /> Swap source declaration order</label>
        <label className="lab-check"><input type="checkbox" checked={useImportant} onChange={(e) => setUseImportant(e.target.checked)} /> Add <code>!important</code> to Rule 1</label>
      </div>
      <div className="badge-ok">{winner}</div>
    </div>
  );
}

export function BoxModelLab() {
  const [sizing, setSizing] = useState<"border-box" | "content-box">("border-box");
  const [width, setWidth] = useState(240);
  const [padding, setPadding] = useState(20);
  const [border, setBorder] = useState(4);
  const [margin, setMargin] = useState(16);

  const renderedBoxWidth = sizing === "border-box" ? width : width + padding * 2 + border * 2;
  const contentWidth = sizing === "border-box" ? Math.max(0, width - padding * 2 - border * 2) : width;
  const totalOuter = renderedBoxWidth + margin * 2;

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>box-sizing</span>
          <select value={sizing} onChange={(e) => setSizing(e.target.value as typeof sizing)} className="lab-input">
            <option value="border-box">border-box</option>
            <option value="content-box">content-box</option>
          </select>
        </label>
        <label className="lab-field"><span>Declared width: {width}px</span><input type="range" min={120} max={320} value={width} onChange={(e) => setWidth(Number(e.target.value))} /></label>
        <label className="lab-field"><span>padding: {padding}px</span><input type="range" min={0} max={36} value={padding} onChange={(e) => setPadding(Number(e.target.value))} /></label>
        <label className="lab-field"><span>border: {border}px</span><input type="range" min={0} max={12} value={border} onChange={(e) => setBorder(Number(e.target.value))} /></label>
        <label className="lab-field"><span>margin: {margin}px</span><input type="range" min={0} max={32} value={margin} onChange={(e) => setMargin(Number(e.target.value))} /></label>
      </div>
      <div className="card lab-stack">
        <div className="box-margin" style={{ padding: margin }}>
          <span className="box-lbl">margin {margin}px</span>
          <div className="box-border" style={{ borderWidth: border, padding }}>
            <div className="box-content">content: {contentWidth}px</div>
          </div>
        </div>
        <div className="kv-grid">
          <div className="kv-item"><span>Rendered Border Box Width</span><strong>{renderedBoxWidth}px</strong></div>
          <div className="kv-item"><span>Total Occupied Flow Width</span><strong>{totalOuter}px</strong></div>
        </div>
      </div>
    </div>
  );
}

export function MarginCollapseLab() {
  const [mBottom, setMBottom] = useState(32);
  const [mTop, setMTop] = useState(20);
  const [isFlex, setIsFlex] = useState(false);

  const actualGap = isFlex ? mBottom + mTop : Math.max(mBottom, mTop);

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>Box A margin-bottom: {mBottom}px</span><input type="range" min={0} max={48} value={mBottom} onChange={(e) => setMBottom(Number(e.target.value))} /></label>
        <label className="lab-field"><span>Box B margin-top: {mTop}px</span><input type="range" min={0} max={48} value={mTop} onChange={(e) => setMTop(Number(e.target.value))} /></label>
        <label className="lab-check"><input type="checkbox" checked={isFlex} onChange={(e) => setIsFlex(e.target.checked)} /> Parent uses <code>display: flex; flex-direction: column</code> (disables collapse)</label>
      </div>
      <div className="card lab-stack">
        <div className="wf-box wf-accent">Paragraph / Box A (mb: {mBottom}px)</div>
        <div style={{ height: actualGap, borderLeft: "2px dashed var(--accent)", paddingLeft: 10, display: "flex", alignItems: "center", fontSize: 13 }}>
          Actual visual separation: <strong>&nbsp;{actualGap}px</strong>&nbsp;({isFlex ? "summed in Flex/Grid" : "max() collapsed in Block Flow"})
        </div>
        <div className="wf-box">Paragraph / Box B (mt: {mTop}px)</div>
      </div>
    </div>
  );
}

export function CssUnitsLab() {
  const [rootPx, setRootPx] = useState(16);
  const [parentPx, setParentPx] = useState(20);
  const [vwPx, setVwPx] = useState(1200);

  return (
    <div className="lab-stack">
      <div className="kv-grid">
        <label className="card lab-field"><span>Root `:root` font-size: {rootPx}px</span><input type="range" min={12} max={24} value={rootPx} onChange={(e) => setRootPx(Number(e.target.value))} /></label>
        <label className="card lab-field"><span>Parent font-size: {parentPx}px</span><input type="range" min={12} max={32} value={parentPx} onChange={(e) => setParentPx(Number(e.target.value))} /></label>
        <label className="card lab-field"><span>Viewport width: {vwPx}px</span><input type="range" min={320} max={1440} value={vwPx} onChange={(e) => setVwPx(Number(e.target.value))} /></label>
      </div>
      <div className="kv-grid">
        <div className="kv-item"><span>`1.5rem`</span><strong>{(1.5 * rootPx).toFixed(1)}px</strong></div>
        <div className="kv-item"><span>`1.5em` (in parent)</span><strong>{(1.5 * parentPx).toFixed(1)}px</strong></div>
        <div className="kv-item"><span>`2vw`</span><strong>{(0.02 * vwPx).toFixed(1)}px</strong></div>
        <div className="kv-item"><span>`clamp(16px, 2vw, 32px)`</span><strong>{Math.min(32, Math.max(16, 0.02 * vwPx)).toFixed(1)}px</strong></div>
      </div>
    </div>
  );
}

export function TypographyLab() {
  const [size, setSize] = useState(17);
  const [lineHeight, setLineHeight] = useState(1.65);
  const [measure, setMeasure] = useState(65);
  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>font-size: {size}px</span><input type="range" min={13} max={24} value={size} onChange={(e) => setSize(Number(e.target.value))} /></label>
        <label className="lab-field"><span>line-height: {lineHeight}</span><input type="range" min={1.0} max={2.2} step={0.05} value={lineHeight} onChange={(e) => setLineHeight(Number(e.target.value))} /></label>
        <label className="lab-field"><span>max-width: {measure}ch</span><input type="range" min={30} max={90} value={measure} onChange={(e) => setMeasure(Number(e.target.value))} /></label>
      </div>
      <div className="card">
        <p style={{ fontSize: size, lineHeight, maxWidth: `${measure}ch`, margin: 0 }}>
          Clean web typography targets 45ch to 75ch measure per line, unitless line-height between 1.5 and 1.75 for body prose, and clear typographic hierarchy without clipping zoomed browser text.
        </p>
      </div>
    </div>
  );
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return [0, 0, 0];
  return [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
}
function luminance([r, g, b]: [number, number, number]) {
  const lin = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function ColorContrastLab() {
  const [fg, setFg] = useState("#18181b");
  const [bg, setBg] = useState("#faf9f5");
  const ratio = useMemo(() => {
    const l1 = luminance(hexToRgb(fg));
    const l2 = luminance(hexToRgb(bg));
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }, [fg, bg]);

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>Foreground Text Color</span><input type="color" value={fg} onChange={(e) => setFg(e.target.value)} /></label>
        <label className="lab-field"><span>Background Surface Color</span><input type="color" value={bg} onChange={(e) => setBg(e.target.value)} /></label>
      </div>
      <div className="card lab-stack" style={{ background: bg, color: fg, borderColor: "var(--border-subtle)" }}>
        <strong style={{ fontSize: 18 }}>Sample Contrast Specimen</strong>
        <p style={{ margin: 0 }}>Contrast Ratio: <strong>{ratio.toFixed(2)} : 1</strong></p>
        <p style={{ margin: 0, fontSize: 13 }}>
          WCAG AA Normal Text (&ge; 4.5): <strong>{ratio >= 4.5 ? "PASS" : "FAIL"}</strong> | Large Text (&ge; 3.0): <strong>{ratio >= 3.0 ? "PASS" : "FAIL"}</strong> | AAA (&ge; 7.0): <strong>{ratio >= 7.0 ? "PASS" : "FAIL"}</strong>
        </p>
      </div>
    </div>
  );
}
