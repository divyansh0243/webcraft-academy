import { useState } from "react";

export function PositioningLab() {
  const [pos, setPos] = useState<"static" | "relative" | "absolute" | "sticky">("relative");
  const [top, setTop] = useState(16);
  const [left, setLeft] = useState(24);
  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>position</span>
          <select value={pos} onChange={(e) => setPos(e.target.value as typeof pos)} className="lab-input">
            <option value="static">static (normal flow, ignores top/left)</option>
            <option value="relative">relative (keeps space, visual offset)</option>
            <option value="absolute">absolute (removed from flow relative to parent)</option>
            <option value="sticky">sticky (scroll-pinned at threshold)</option>
          </select>
        </label>
        <label className="lab-field"><span>top: {top}px</span><input type="range" min={0} max={80} value={top} onChange={(e) => setTop(Number(e.target.value))} /></label>
        <label className="lab-field"><span>left: {left}px</span><input type="range" min={0} max={120} value={left} onChange={(e) => setLeft(Number(e.target.value))} /></label>
      </div>
      <div className="card" style={{ position: "relative", minHeight: 170, overflow: "auto" }}>
        <div className="wf-box">Sibling Above</div>
        <div className="wf-box wf-accent" style={{ position: pos, top, left, width: 180 }}>
          Target (`{pos}`)
        </div>
        <div className="wf-box" style={{ marginTop: 8 }}>Sibling Below</div>
      </div>
    </div>
  );
}

export function StackingContextLab() {
  const [trapParent, setTrapParent] = useState(false);
  const [childZ, setChildZ] = useState(999);
  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-check"><input type="checkbox" checked={trapParent} onChange={(e) => setTrapParent(e.target.checked)} /> Parent A creates Stacking Context (<code>transform: translateZ(0); z-index: 1</code>)</label>
        <label className="lab-field"><span>Child A z-index: {childZ}</span><input type="range" min={1} max={999} value={childZ} onChange={(e) => setChildZ(Number(e.target.value))} /></label>
        <p className="muted-note">Parent B sits at `z-index: 2`. When Parent A forms an isolated stacking context at `z-index: 1`, Child A (`z-index: 999`) cannot escape above Parent B!</p>
      </div>
      <div className="card" style={{ position: "relative", height: 150 }}>
        <div style={{ position: "relative", zIndex: trapParent ? 1 : "auto", transform: trapParent ? "translateZ(0)" : "none", border: "1px dashed var(--border-strong)", padding: 8 }}>
          Parent A (z: {trapParent ? 1 : "auto"})
          <div style={{ position: "relative", zIndex: childZ, background: "var(--accent)", color: "#fff", padding: 8, marginTop: 6, borderRadius: 6 }}>
            Child A (z-index: {childZ})
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 2, marginTop: -24, marginLeft: 48, background: "var(--bg-surface)", border: "2px solid var(--text-primary)", padding: 8, borderRadius: 6 }}>
          Parent B (z-index: 2)
        </div>
      </div>
    </div>
  );
}

export function FlexboxLab() {
  const [direction, setDirection] = useState<"row" | "column">("row");
  const [justify, setJustify] = useState<"flex-start" | "center" | "space-between" | "space-evenly">("space-between");
  const [align, setAlign] = useState<"stretch" | "center" | "flex-start" | "flex-end">("center");
  const [gap, setGap] = useState(12);

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>flex-direction</span>
          <select value={direction} onChange={(e) => setDirection(e.target.value as typeof direction)} className="lab-input">
            <option value="row">row</option><option value="column">column</option>
          </select>
        </label>
        <label className="lab-field"><span>justify-content</span>
          <select value={justify} onChange={(e) => setJustify(e.target.value as typeof justify)} className="lab-input">
            <option value="flex-start">flex-start</option><option value="center">center</option><option value="space-between">space-between</option><option value="space-evenly">space-evenly</option>
          </select>
        </label>
        <label className="lab-field"><span>align-items</span>
          <select value={align} onChange={(e) => setAlign(e.target.value as typeof align)} className="lab-input">
            <option value="stretch">stretch</option><option value="center">center</option><option value="flex-start">flex-start</option><option value="flex-end">flex-end</option>
          </select>
        </label>
        <label className="lab-field"><span>gap: {gap}px</span><input type="range" min={0} max={28} value={gap} onChange={(e) => setGap(Number(e.target.value))} /></label>
      </div>
      <div className="card" style={{ display: "flex", flexDirection: direction, justifyContent: justify, alignItems: align, gap, minHeight: 190 }}>
        <div className="wf-box wf-accent">Item 1</div>
        <div className="wf-box">Item 2</div>
        <div className="wf-box">Item 3</div>
      </div>
    </div>
  );
}

export function CssGridLab() {
  const [cols, setCols] = useState(3);
  const [gap, setGap] = useState(12);
  const [spanFirst, setSpanFirst] = useState(false);

  return (
    <div className="lab-grid">
      <div className="card lab-stack">
        <label className="lab-field"><span>repeat({cols}, 1fr)</span><input type="range" min={1} max={4} value={cols} onChange={(e) => setCols(Number(e.target.value))} /></label>
        <label className="lab-field"><span>gap: {gap}px</span><input type="range" min={0} max={24} value={gap} onChange={(e) => setGap(Number(e.target.value))} /></label>
        <label className="lab-check"><input type="checkbox" checked={spanFirst} onChange={(e) => setSpanFirst(e.target.checked)} /> Card 1 uses <code>grid-column: span 2</code></label>
      </div>
      <div className="card" style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap }}>
        <div className="wf-box wf-accent" style={{ gridColumn: spanFirst && cols >= 2 ? "span 2" : "auto" }}>Cell 1</div>
        <div className="wf-box">Cell 2</div>
        <div className="wf-box">Cell 3</div>
        <div className="wf-box">Cell 4</div>
      </div>
    </div>
  );
}

export function ContainerQueryLab() {
  const [panelWidth, setPanelWidth] = useState(460);
  const isWide = panelWidth >= 380;
  return (
    <div className="lab-stack">
      <label className="card lab-field"><span>Parent Container Width: {panelWidth}px (breakpoint @container 380px)</span>
        <input type="range" min={220} max={640} value={panelWidth} onChange={(e) => setPanelWidth(Number(e.target.value))} />
      </label>
      <div className="card" style={{ width: panelWidth, maxWidth: "100%", transition: "width 120ms ease" }}>
        <div style={{ display: "flex", flexDirection: isWide ? "row" : "column", gap: 12, alignItems: isWide ? "center" : "stretch" }}>
          <div className="wf-box wf-accent" style={{ minWidth: 90 }}>Thumbnail</div>
          <div>
            <strong>{isWide ? "Horizontal Row Layout (>= 380px)" : "Stacked Mobile Card (< 380px)"}</strong>
            <p className="muted-note">Container queries respond to parent wrapper size, making components portable across sidebars or grids.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ResponsiveViewportLab() {
  const [vp, setVp] = useState(768);
  const cols = vp >= 1024 ? 3 : vp >= 640 ? 2 : 1;
  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        {[320, 390, 768, 1024, 1280].map((w) => (
          <button key={w} type="button" className={`btn-chip ${vp === w ? "active" : ""}`} onClick={() => setVp(w)}>{w}px</button>
        ))}
      </div>
      <div className="card">
        <div style={{ marginBottom: 8 }}>Simulated Viewport: <strong>{vp}px</strong> &rarr; Active Grid Columns: <strong>{cols}</strong></div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: 8 }}>
          <div className="wf-box wf-accent">Module 1</div>
          <div className="wf-box">Module 2</div>
          <div className="wf-box">Module 3</div>
        </div>
      </div>
    </div>
  );
}

export function AnimationEasingLab() {
  const [easing, setEasing] = useState("cubic-bezier(0.22, 1, 0.36, 1)");
  const [shifted, setShifted] = useState(false);
  return (
    <div className="lab-stack">
      <div className="lab-toolbar">
        <select value={easing} onChange={(e) => setEasing(e.target.value)} className="lab-input" style={{ maxWidth: 320 }}>
          <option value="linear">linear</option>
          <option value="ease">ease</option>
          <option value="ease-out">ease-out</option>
          <option value="cubic-bezier(0.22, 1, 0.36, 1)">easeOutQuint cubic-bezier</option>
        </select>
        <button type="button" className="btn-primary" onClick={() => setShifted((s) => !s)}>Play Transition</button>
      </div>
      <div className="card" style={{ padding: 20 }}>
        <div style={{ width: 48, height: 36, borderRadius: 6, background: "var(--accent)", color: "#fff", display: "grid", placeItems: "center", transform: `translateX(${shifted ? 200 : 0}px)`, transition: `transform 650ms ${easing}` }}>Box</div>
      </div>
    </div>
  );
}
