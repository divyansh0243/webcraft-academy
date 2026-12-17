import { Fragment } from "react";

/**
 * Safely renders inline backticked `code` spans and **bold** spans
 * as crisp styled React elements without using dangerouslySetInnerHTML.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  if (!text) return null;

  // Split by `code` spans first
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return (
            <code key={idx} className="wc-inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </span>
  );
}
