import { useEffect, useMemo, useRef, useState } from "react";
import { EditorView, keymap, lineNumbers, highlightActiveLineGutter } from "@codemirror/view";
import { EditorState, Compartment } from "@codemirror/state";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { foldGutter, bracketMatching, indentOnInput } from "@codemirror/language";
import { autocompletion } from "@codemirror/autocomplete";
import { searchKeymap } from "@codemirror/search";
import { html as htmlLang } from "@codemirror/lang-html";
import { css as cssLang } from "@codemirror/lang-css";
import { javascript as jsLang } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import JSZip from "jszip";
import {
  Play,
  RotateCcw,
  Download,
  Maximize2,
  Minimize2,
  FilePlus,
  FolderPlus,
  Trash2,
  Edit3,
  Terminal,
  CheckCircle2,
  Cloud,
  CloudOff,
  AlertTriangle,
  StepForward,
} from "lucide-react";
import { buildSandboxedSrcDoc } from "../../lib/engines/evaluator";
import type { GuidedStepAssertion } from "../../types/curriculum";
import type { SaveState } from "../../types/user";
import { useTheme } from "../../hooks/useTheme";

export type ExecutionMode = "auto" | "manual" | "step";

interface ConsoleEntry {
  id: number;
  level: "log" | "warn" | "error";
  text: string;
}

interface CodeStudioProps {
  title?: string;
  initialFiles: Record<string, string>;
  onFilesChange?: (files: Record<string, string>, activeFile: string) => void;
  assertions?: GuidedStepAssertion[];
  onAssertionResult?: (passed: boolean, details: { pass: boolean; msg: string }[]) => void;
  saveState?: SaveState;
  compact?: boolean;
}

export function CodeStudio({
  title = "Workspace",
  initialFiles,
  onFilesChange,
  assertions,
  onAssertionResult,
  saveState = "saved",
  compact = false,
}: CodeStudioProps) {
  const { isDark } = useTheme();
  const [files, setFiles] = useState<Record<string, string>>(initialFiles);
  const fileNames = useMemo(() => Object.keys(files).sort(), [files]);
  const [activeFile, setActiveFile] = useState<string>(() =>
    initialFiles["index.html"] ? "index.html" : Object.keys(initialFiles)[0] ?? "index.html"
  );
  const [execMode, setExecMode] = useState<ExecutionMode>("auto");
  const [fullScreen, setFullScreen] = useState(false);
  const [showExplorer, setShowExplorer] = useState(!compact);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);
  const [srcDoc, setSrcDoc] = useState<string>("");
  const [stepIndex, setStepIndex] = useState(0);
  const [newFileName, setNewFileName] = useState("");
  const [creatingFile, setCreatingFile] = useState<"file" | "folder" | null>(null);

  const editorHostRef = useRef<HTMLDivElement | null>(null);
  const editorViewRef = useRef<EditorView | null>(null);
  const langCompartment = useRef(new Compartment()).current;
  const themeCompartment = useRef(new Compartment()).current;
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const runIdRef = useRef<string>("");
  const filesRef = useRef(files);
  filesRef.current = files;
  const onFilesChangeRef = useRef(onFilesChange);
  onFilesChangeRef.current = onFilesChange;
  const themeRef = useRef(isDark);
  themeRef.current = isDark;

  // Sync when caller switches lesson/project
  useEffect(() => {
    setFiles(initialFiles);
    const first = initialFiles["index.html"] ? "index.html" : Object.keys(initialFiles)[0] ?? "index.html";
    setActiveFile(first);
    setConsoleLogs([]);
    setRuntimeError(null);
  }, [initialFiles]);

  const langExtension = (fname: string) => {
    if (fname.endsWith(".css")) return cssLang();
    if (fname.endsWith(".js") || fname.endsWith(".mjs") || fname.endsWith(".ts")) return jsLang();
    return htmlLang();
  };

  const runPreview = useMemo(
    () =>
      (currentFiles: Record<string, string>, maxJsLines?: number) => {
        const htmlFile =
          currentFiles["index.html"] ??
          Object.entries(currentFiles).find(([k]) => k.endsWith(".html"))?.[1] ??
          "";
        const cssContent = Object.entries(currentFiles)
          .filter(([k]) => k.endsWith(".css"))
          .map(([, v]) => v)
          .join("\n");
        let jsContent = Object.entries(currentFiles)
          .filter(([k]) => k.endsWith(".js") || k.endsWith(".mjs"))
          .map(([, v]) => v)
          .join("\n");

        if (maxJsLines !== undefined) {
          jsContent = jsContent.split("\n").slice(0, maxJsLines).join("\n");
        }

        const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        runIdRef.current = runId;
        setConsoleLogs([]);
        setRuntimeError(null);
        setSrcDoc(
          buildSandboxedSrcDoc({
            runId,
            html: htmlFile,
            css: cssContent,
            js: jsContent,
            assertions,
          })
        );
      },
    [assertions]
  );

  // Strict postMessage verification from our sandboxed iframe only
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const d = event.data;
      if (!d || typeof d !== "object" || d.source !== "wc-sandbox" || d.runId !== runIdRef.current) return;

      if (d.type === "console" && d.payload && typeof d.payload.text === "string") {
        const lvl = d.payload.level === "warn" || d.payload.level === "error" ? d.payload.level : "log";
        setConsoleLogs((prev) => [...prev.slice(-80), { id: prev.length + 1, level: lvl, text: d.payload.text }]);
      } else if (d.type === "result" && d.payload) {
        if (typeof d.payload.runtimeError === "string" && d.payload.runtimeError) {
          setRuntimeError(d.payload.runtimeError);
        }
        if (onAssertionResult && Array.isArray(d.payload.details)) {
          onAssertionResult(Boolean(d.payload.passed), d.payload.details);
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onAssertionResult]);

  const runPreviewRef = useRef(runPreview);
  runPreviewRef.current = runPreview;

  // Initialize CodeMirror instance per activeFile
  useEffect(() => {
    if (!editorHostRef.current) return;

    const updateListener = EditorView.updateListener.of((update) => {
      if (!update.docChanged) return;
      const nextText = update.state.doc.toString();
      const updated = { ...filesRef.current, [activeFile]: nextText };
      filesRef.current = updated;
      setFiles(updated);
      onFilesChangeRef.current?.(updated, activeFile);
    });

    const runShortcut = keymap.of([
      {
        key: "Mod-Enter",
        run: () => {
          runPreviewRef.current(filesRef.current);
          return true;
        },
      },
    ]);

    const state = EditorState.create({
      doc: filesRef.current[activeFile] ?? "",
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        history(),
        foldGutter(),
        indentOnInput(),
        bracketMatching(),
        autocompletion(),
        EditorView.lineWrapping,
        keymap.of([...defaultKeymap, ...historyKeymap, ...searchKeymap]),
        runShortcut,
        langCompartment.of(langExtension(activeFile)),
        themeCompartment.of(themeRef.current ? oneDark : []),
        updateListener,
      ],
    });

    const view = new EditorView({ state, parent: editorHostRef.current });
    editorViewRef.current = view;

    return () => {
      view.destroy();
      editorViewRef.current = null;
    };
  }, [activeFile, langCompartment, themeCompartment]);

  // Sync theme changes live
  useEffect(() => {
    editorViewRef.current?.dispatch({
      effects: themeCompartment.reconfigure(isDark ? oneDark : []),
    });
  }, [isDark, themeCompartment]);

  // Trigger auto preview cleanly with debounce
  useEffect(() => {
    if (execMode === "auto") {
      const id = window.setTimeout(() => runPreview(files), 350);
      return () => window.clearTimeout(id);
    }
  }, [execMode, files, runPreview]);

  const handleReset = () => {
    setFiles(initialFiles);
    onFilesChange?.(initialFiles, activeFile);
    if (editorViewRef.current) {
      const text = initialFiles[activeFile] ?? "";
      editorViewRef.current.dispatch({
        changes: { from: 0, to: editorViewRef.current.state.doc.length, insert: text },
      });
    }
    runPreview(initialFiles);
  };

  const handleCreateEntry = () => {
    const raw = newFileName.trim().replace(/^\/+|\/+$/g, "");
    if (!raw || raw.includes("..")) return;
    const path = creatingFile === "folder" ? `${raw}/index.html` : raw;
    if (!files[path]) {
      const next = { ...files, [path]: path.endsWith(".css") ? "/* styles */\n" : path.endsWith(".js") ? "// script\n" : "<!-- markup -->\n" };
      setFiles(next);
      setActiveFile(path);
      onFilesChange?.(next, path);
    }
    setNewFileName("");
    setCreatingFile(null);
  };

  const handleRenameFile = (oldName: string) => {
    const nextName = window.prompt("Rename file:", oldName)?.trim();
    if (!nextName || nextName === oldName || nextName.includes("..")) return;
    const copy = { ...files };
    copy[nextName] = copy[oldName];
    delete copy[oldName];
    setFiles(copy);
    if (activeFile === oldName) setActiveFile(nextName);
    onFilesChange?.(copy, nextName);
  };

  const handleDeleteFile = (name: string) => {
    if (fileNames.length <= 1) return;
    const copy = { ...files };
    delete copy[name];
    const nextActive = Object.keys(copy)[0];
    setFiles(copy);
    if (activeFile === name) setActiveFile(nextActive);
    onFilesChange?.(copy, nextActive);
  };

  const handleDownloadZip = async () => {
    const zip = new JSZip();
    Object.entries(files).forEach(([path, content]) => {
      zip.file(path, content);
    });
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const jsLinesTotal = useMemo(() => {
    return Object.entries(files)
      .filter(([k]) => k.endsWith(".js"))
      .map(([, v]) => v)
      .join("\n")
      .split("\n").length;
  }, [files]);

  const handleStepRun = () => {
    const nextStep = stepIndex >= jsLinesTotal ? 1 : stepIndex + 1;
    setStepIndex(nextStep);
    runPreview(files, nextStep);
  };

  return (
    <section
      aria-label={`${title} coding studio`}
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: fullScreen ? "100dvh" : undefined,
        height: fullScreen ? "100dvh" : "auto",
        position: fullScreen ? "fixed" : "relative",
        inset: fullScreen ? 0 : undefined,
        zIndex: fullScreen ? 900 : 1,
        border: "1px solid var(--border-subtle)",
        borderRadius: fullScreen ? 0 : "var(--radius-md)",
        background: "var(--bg-surface)",
        overflow: fullScreen ? "auto" : "visible",
        minWidth: 0,
      }}
    >
      {/* Studio Toolbar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          padding: "8px 12px",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--bg-subtle)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            className="wc-btn wc-btn--sm"
            onClick={() => setShowExplorer((v) => !v)}
            title="Toggle File Explorer"
          >
            Files ({fileNames.length})
          </button>
          <div style={{ display: "flex", gap: "4px", overflowX: "auto" }}>
            {fileNames.map((fname) => (
              <button
                key={fname}
                type="button"
                onClick={() => setActiveFile(fname)}
                className={`wc-btn wc-btn--sm ${activeFile === fname ? "wc-btn--primary" : ""}`}
              >
                <span className="mono">{fname}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          {/* Honest Save Status */}
          <span className="wc-badge" title="Cloud & draft save status">
            {saveState === "saved" && (
              <>
                <CheckCircle2 size={12} color="var(--status-success)" /> Saved
              </>
            )}
            {saveState === "saving" && (
              <>
                <Cloud size={12} color="var(--accent-primary)" /> Saving...
              </>
            )}
            {saveState === "unsaved" && <>Unsaved changes</>}
            {saveState === "offline" && (
              <>
                <CloudOff size={12} color="var(--status-warning)" /> Offline draft
              </>
            )}
            {saveState === "error" && (
              <>
                <AlertTriangle size={12} color="var(--status-danger)" /> Save failed
              </>
            )}
          </span>

          <select
            aria-label="Execution mode"
            className="wc-select"
            style={{ width: "auto", minHeight: "30px", padding: "2px 8px", fontSize: "0.75rem" }}
            value={execMode}
            onChange={(e) => setExecMode(e.target.value as ExecutionMode)}
          >
            <option value="auto">Auto Preview</option>
            <option value="manual">Manual Run</option>
            <option value="step">Step-by-Step</option>
          </select>

          {execMode === "step" ? (
            <button type="button" className="wc-btn wc-btn--primary wc-btn--sm" onClick={handleStepRun}>
              <StepForward size={14} /> Step ({stepIndex}/{jsLinesTotal})
            </button>
          ) : (
            <button type="button" className="wc-btn wc-btn--primary wc-btn--sm" onClick={() => runPreview(files)}>
              <Play size={14} /> Run
            </button>
          )}

          <button type="button" className="wc-btn wc-btn--sm" onClick={handleReset} title="Reset starter files">
            <RotateCcw size={14} /> Reset
          </button>
          <button type="button" className="wc-btn wc-btn--sm" onClick={() => void handleDownloadZip()} title="Download ZIP">
            <Download size={14} /> ZIP
          </button>
          <button
            type="button"
            className="wc-btn wc-btn--sm"
            onClick={() => setFullScreen((f) => !f)}
            aria-label={fullScreen ? "Exit fullscreen" : "Fullscreen coding mode"}
          >
            {fullScreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div
        className={`studio-split-grid ${compact ? "studio-split-grid--compact" : ""} ${showExplorer ? "has-explorer" : ""}`}
      >
        {showExplorer && (
          <aside
            aria-label="Project files"
            style={{
              borderRight: "1px solid var(--border-subtle)",
              background: "var(--bg-subtle)",
              padding: "8px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <div style={{ display: "flex", gap: "4px" }}>
              <button
                type="button"
                className="wc-btn wc-btn--sm"
                style={{ flex: 1 }}
                onClick={() => setCreatingFile("file")}
                title="New file"
              >
                <FilePlus size={13} /> File
              </button>
              <button
                type="button"
                className="wc-btn wc-btn--sm"
                style={{ flex: 1 }}
                onClick={() => setCreatingFile("folder")}
                title="New folder"
              >
                <FolderPlus size={13} /> Dir
              </button>
            </div>
            {creatingFile && (
              <div style={{ display: "flex", gap: "4px" }}>
                <input
                  className="wc-input"
                  style={{ minHeight: "28px", fontSize: "0.75rem" }}
                  placeholder={creatingFile === "folder" ? "css/ or js/" : "about.html"}
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateEntry()}
                />
                <button type="button" className="wc-btn wc-btn--primary wc-btn--sm" onClick={handleCreateEntry}>
                  Add
                </button>
              </div>
            )}
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "2px" }}>
              {fileNames.map((fname) => (
                <li
                  key={fname}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "4px 6px",
                    borderRadius: "4px",
                    background: activeFile === fname ? "var(--accent-soft)" : "transparent",
                    fontSize: "0.78rem",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFile(fname)}
                    className="mono"
                    style={{
                      background: "transparent",
                      border: 0,
                      textAlign: "left",
                      flex: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      color: activeFile === fname ? "var(--accent-primary)" : "var(--text-primary)",
                      fontWeight: activeFile === fname ? 600 : 400,
                    }}
                  >
                    {fname}
                  </button>
                  <button
                    type="button"
                    aria-label={`Rename ${fname}`}
                    onClick={() => handleRenameFile(fname)}
                    style={{ background: "transparent", border: 0, padding: "2px", color: "var(--text-muted)" }}
                  >
                    <Edit3 size={11} />
                  </button>
                  {fileNames.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Delete ${fname}`}
                      onClick={() => handleDeleteFile(fname)}
                      style={{ background: "transparent", border: 0, padding: "2px", color: "var(--status-danger)" }}
                    >
                      <Trash2 size={11} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* CodeMirror Editor */}
        <div
          ref={editorHostRef}
          className="studio-pane-editor"
          aria-label={`Code editor for ${activeFile}`}
          style={{
            overflow: "auto",
            fontSize: "13px",
            minHeight: "220px",
            minWidth: 0,
          }}
        />

        {/* Isolated Preview + Console */}
        <div style={{ display: "flex", flexDirection: "column", minHeight: 0, minWidth: 0, background: "var(--bg-surface)" }}>
          <div
            style={{
              padding: "4px 10px",
              borderBottom: "1px solid var(--border-subtle)",
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              display: "flex",
              justifyContent: "space-between",
              background: "var(--bg-subtle)",
            }}
          >
            <span>Null-Origin Isolated Browser Preview</span>
            <span className="mono">sandbox=&quot;allow-scripts&quot;</span>
          </div>
          <iframe
            ref={iframeRef}
            title={`${title} sandboxed preview`}
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            style={{
              width: "100%",
              flex: 1,
              border: 0,
              background: "#ffffff",
              minHeight: compact ? "300px" : "420px",
            }}
          />

          {/* Console & Diagnostics */}
          <div
            aria-label="Sandbox console output"
            style={{
              height: "135px",
              borderTop: "1px solid var(--border-subtle)",
              background: "var(--bg-code)",
              overflowY: "auto",
              padding: "6px 10px",
              fontSize: "0.78rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", marginBottom: "4px" }}>
              <Terminal size={12} /> <strong>Console</strong>
              {runtimeError && (
                <span className="wc-badge wc-badge--danger" style={{ marginLeft: "auto" }}>
                  {runtimeError}
                </span>
              )}
            </div>
            {consoleLogs.length === 0 ? (
              <p className="mono" style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                No console output yet. Use console.log(...) or Ctrl/Cmd + Enter to run.
              </p>
            ) : (
              consoleLogs.map((entry) => (
                <div
                  key={entry.id}
                  className="mono"
                  style={{
                    color:
                      entry.level === "error"
                        ? "var(--status-danger)"
                        : entry.level === "warn"
                        ? "var(--status-warning)"
                        : "var(--text-primary)",
                    padding: "1px 0",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  &gt; {entry.text}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
