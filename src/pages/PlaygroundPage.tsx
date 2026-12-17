import { useEffect, useMemo, useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { CodeStudio } from "../components/studio/CodeStudio";
import { useAuth } from "../hooks/useAuth";
import { useStudentStore } from "../hooks/useStudentStore";
import { RichText } from "../components/ui/RichText";
import type { SaveState } from "../types/user";

const PRESETS: Record<string, { label: string; files: Record<string, string> }> = {
  starter: {
    label: "Semantic Page Starter",
    files: {
      "index.html": "<main class=\"card\">\n  <h1>WebCraft Playground</h1>\n  <p id=\"msg\">Edit HTML, CSS, or JS safely inside the null-origin sandbox.</p>\n  <button id=\"ping\" type=\"button\">Run Action</button>\n</main>",
      "styles.css": "body { font-family: system-ui; padding: 20px; }\n.card { max-width: 560px; margin: 0 auto; border: 1px solid #d4d4d8; padding: 18px; border-radius: 10px; }\nbutton { background: #2451e6; color: #fff; border: 0; padding: 8px 14px; border-radius: 6px; cursor: pointer; }",
      "app.js": "document.getElementById('ping')?.addEventListener('click', () => {\n  const out = document.getElementById('msg');\n  if (out) out.textContent = 'Interactive JS handler executed safely at ' + new Date().toLocaleTimeString();\n  console.log('Button clicked safely.');\n});",
    },
  },
  grid: {
    label: "Responsive CSS Grid Deck",
    files: {
      "index.html": "<section class=\"deck\">\n  <article class=\"tile\"><h3>Track A</h3><p>HTML5 + CSS3 + JS</p></article>\n  <article class=\"tile\"><h3>Track B</h3><p>Async & Architecture</p></article>\n  <article class=\"tile\"><h3>Track E</h3><p>Timed Mock Exams</p></article>\n</section>",
      "styles.css": ".deck { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; padding: 12px; }\n.tile { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #f8fafc; }",
      "app.js": "console.log('Grid tiles:', document.querySelectorAll('.tile').length);",
    },
  },
  xssSafe: {
    label: "Safe DOM textContent Lab",
    files: {
      "index.html": "<form id=\"comment-form\">\n  <label for=\"txt\">Comment (try typing &lt;img onerror=alert(1)&gt;)</label>\n  <input id=\"txt\" type=\"text\" value=\"<b>Literal HTML becomes plain text</b>\">\n  <button type=\"submit\">Post Safely</button>\n</form>\n<ul id=\"feed\"></ul>",
      "styles.css": "form { display: grid; gap: 8px; max-width: 440px; }\ninput { padding: 6px 8px; }",
      "app.js": "document.getElementById('comment-form')?.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const li = document.createElement('li');\n  li.textContent = document.getElementById('txt').value;\n  document.getElementById('feed').appendChild(li);\n});",
    },
  },
};

const DRAFT_STORAGE_KEY = "wc_playground_draft_v1";

export function PlaygroundPage() {
  const { user } = useAuth();
  const { workspaces, saveWorkspace } = useStudentStore();
  const [presetKey, setPresetKey] = useState("starter");
  const [workspaceName, setWorkspaceName] = useState("My WebCraft Sandbox");
  const [files, setFiles] = useState<Record<string, string>>(() => {
    try {
      const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (savedDraft) return JSON.parse(savedDraft) as Record<string, string>;
    } catch {
      // ignore invalid cache
    }
    return PRESETS.starter.files;
  });
  const [saveState, setSaveState] = useState<SaveState>("saved");
  const [instanceKey, setInstanceKey] = useState(0);
  const [activeFile, setActiveFile] = useState("index.html");

  const savedList = useMemo(() => Object.values(workspaces), [workspaces]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(files));
    } catch {
      // storage full
    }
  }, [files]);

  const handleSaveCloud = async () => {
    setSaveState("saving");
    try {
      const id = `ws-${workspaceName.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "sandbox"}`;
      await saveWorkspace({
        workspaceId: id,
        title: workspaceName,
        html: files["index.html"] ?? "",
        css: files["styles.css"] ?? "",
        js: files["app.js"] ?? "",
        files,
        activeTab: activeFile,
        updatedAt: Date.now(),
      });
      setSaveState("saved");
    } catch {
      setSaveState("error");
    }
  };

  const loadPreset = (key: string) => {
    setPresetKey(key);
    setFiles(PRESETS[key].files);
    setInstanceKey((k) => k + 1);
  };

  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <div className="wc-card" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-xl)" }}>Multi-File Coding Studio</h1>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>
            <RichText text={'Executes inside a null-origin iframe sandbox (`sandbox="allow-scripts"`) with loop protection & virtual console. Drafts auto-recover offline.'} />
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
          {Object.entries(PRESETS).map(([k, p]) => (
            <button key={k} type="button" className={`wc-btn wc-btn--sm ${presetKey === k ? "wc-btn--primary" : ""}`} onClick={() => loadPreset(k)}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="wc-card" style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center", flex: 1, minWidth: 0 }}>
          <input value={workspaceName} onChange={(e) => setWorkspaceName(e.target.value)} className="wc-input" style={{ flex: "1 1 200px", maxWidth: "280px" }} aria-label="Workspace title" />
          <button type="button" className="wc-btn wc-btn--sm wc-btn--primary" onClick={() => void handleSaveCloud()} disabled={!user} title={!user ? "Sign in at /auth to save workspaces to your account" : "Save workspace"}>
            <Save size={14} /> {user ? "Save Workspace" : "Sign in to Sync"}
          </button>
          <button type="button" className="wc-btn wc-btn--sm" onClick={() => loadPreset(presetKey)}>
            <RotateCcw size={14} /> Reset Preset
          </button>
        </div>

        {savedList.length > 0 && (
          <select
            className="wc-select"
            style={{ maxWidth: 240 }}
            defaultValue=""
            onChange={(e) => {
              const found = workspaces[e.target.value];
              if (found) {
                setWorkspaceName(found.title);
                setFiles(found.files ?? { "index.html": found.html, "styles.css": found.css, "app.js": found.js });
                setInstanceKey((k) => k + 1);
              }
            }}
          >
            <option value="" disabled>Load saved workspace ({savedList.length})...</option>
            {savedList.map((ws) => (
              <option key={ws.workspaceId} value={ws.workspaceId}>{ws.title}</option>
            ))}
          </select>
        )}
      </div>

      <CodeStudio
        key={instanceKey}
        title={workspaceName}
        initialFiles={files}
        onFilesChange={(nextFiles, tab) => {
          setFiles(nextFiles);
          setActiveFile(tab);
        }}
        saveState={saveState}
      />
    </div>
  );
}
