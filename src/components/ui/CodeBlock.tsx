import { useState, type ReactNode } from "react";
import { Check, Copy, Play } from "lucide-react";

type CodeLang = "html" | "css" | "javascript" | "http" | "sql" | "bash";

function highlightLine(line: string, lang: CodeLang): ReactNode {
  if (!line.trim()) return line || " ";

  if (lang === "html") {
    // Highlight HTML comments, tags, attributes, and quoted values safely via React tokens
    const trimmed = line.trim();
    if (trimmed.startsWith("<!--")) {
      return <span className="tok-comment">{line}</span>;
    }
    const parts = line.split(/(<\/?[A-Za-z0-9-]+|\/?>|"[^"]*"|'[^']*'|\s[a-zA-Z0-9:-]+(?==))/g);
    return parts.map((p, i) => {
      if (!p) return null;
      if (p.startsWith("<") || p === ">" || p === "/>") return <span key={i} className="tok-tag">{p}</span>;
      if ((p.startsWith('"') && p.endsWith('"')) || (p.startsWith("'") && p.endsWith("'"))) {
        return <span key={i} className="tok-str">{p}</span>;
      }
      if (/^\s[a-zA-Z0-9:-]+$/.test(p)) return <span key={i} className="tok-attr">{p}</span>;
      return <span key={i}>{p}</span>;
    });
  }

  if (lang === "css") {
    const trimmed = line.trim();
    if (trimmed.startsWith("/*") || trimmed.startsWith("*")) {
      return <span className="tok-comment">{line}</span>;
    }
    const parts = line.split(/(\/\*.*?\*\/|@[a-z-]+|[a-z-]+(?=\s*:)|"[^"]*"|'[^']*'|\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|fr|%|ms|s)?\b|#[0-9a-fA-F]{3,8})/g);
    return parts.map((p, i) => {
      if (!p) return null;
      if (p.startsWith("/*")) return <span key={i} className="tok-comment">{p}</span>;
      if (p.startsWith("@")) return <span key={i} className="tok-kw">{p}</span>;
      if (p.startsWith('"') || p.startsWith("'")) return <span key={i} className="tok-str">{p}</span>;
      if (p.startsWith("#") && /^#[0-9a-fA-F]{3,8}$/.test(p)) return <span key={i} className="tok-num">{p}</span>;
      if (/^\d/.test(p)) return <span key={i} className="tok-num">{p}</span>;
      if (/^[a-z-]+$/.test(p) && line.includes(`${p}:`)) return <span key={i} className="tok-prop">{p}</span>;
      return <span key={i}>{p}</span>;
    });
  }

  // JS / SQL / Bash / HTTP
  const trimmed = line.trim();
  if (trimmed.startsWith("//") || trimmed.startsWith("# ") || trimmed.startsWith("--")) {
    return <span className="tok-comment">{line}</span>;
  }

  const parts = line.split(
    /(\/\/.*$|"[^"]*"|'[^']*'|`[^`]*`|\b(?:const|let|var|function|return|async|await|if|else|for|while|try|catch|throw|new|import|export|from|type|interface|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|CREATE|TABLE|BEGIN|COMMIT|GET|POST|PUT|DELETE|HTTP\/[0-9.]+)\b|\b\d+(?:\.\d+)?\b)/g
  );
  return parts.map((p, i) => {
    if (!p) return null;
    if (p.startsWith("//")) return <span key={i} className="tok-comment">{p}</span>;
    if (p.startsWith('"') || p.startsWith("'") || p.startsWith("`")) return <span key={i} className="tok-str">{p}</span>;
    if (/^\d/.test(p)) return <span key={i} className="tok-num">{p}</span>;
    if (/^(const|let|var|function|return|async|await|if|else|for|while|try|catch|throw|new|import|export|from|type|interface|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|CREATE|TABLE|BEGIN|COMMIT|GET|POST|PUT|DELETE|HTTP\/[0-9.]+)$/.test(p)) {
      return <span key={i} className="tok-kw">{p}</span>;
    }
    return <span key={i}>{p}</span>;
  });
}

const LANG_LABEL: Record<CodeLang, string> = {
  html: "HTML5",
  css: "CSS3",
  javascript: "JavaScript",
  http: "HTTP",
  sql: "SQL",
  bash: "Shell",
};

export function CodeBlock({
  code,
  language = "javascript",
  title,
  onTryInStudio,
}: {
  code: string;
  language?: CodeLang;
  title?: string;
  onTryInStudio?: (code: string, language: CodeLang) => void;
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\r?\n$/, "").split("\n");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard fallback ignored
    }
  };

  return (
    <div className="wc-codeblock">
      <div className="wc-codeblock__header">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span className="wc-codeblock__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={`wc-lang-pill wc-lang-pill--${language}`}>{LANG_LABEL[language] ?? language.toUpperCase()}</span>
          {title && <span className="wc-codeblock__title">{title}</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
          {onTryInStudio && (
            <button type="button" className="wc-btn wc-btn--sm wc-btn--ghost" onClick={() => onTryInStudio(code, language)}>
              <Play size={12} /> Try in Studio
            </button>
          )}
          <button type="button" className="wc-btn wc-btn--sm wc-btn--ghost" onClick={() => void copyCode()} aria-label="Copy code">
            {copied ? <><Check size={12} style={{ color: "var(--status-success)" }} /> Copied</> : <><Copy size={12} /> Copy</>}
          </button>
        </div>
      </div>

      <div className="wc-codeblock__body">
        <pre className="wc-codeblock__pre">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="wc-code-line">
                <span className="wc-line-num" aria-hidden="true">{idx + 1}</span>
                <span className="wc-line-src">{highlightLine(line, language)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
