"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
}

function isLikelyLatex(expr: string): boolean {
  if (!expr || !expr.trim() || /[\r\n]/.test(expr)) return false;
  // Reject English/Chinese currency ranges like "$10 an hour. She expects $"
  if (/^\d+(?:[.,]\d+)?\s+[A-Za-z\u4e00-\u9fff]/.test(expr.trim())) return false;
  // Reject trailing/leading whitespace typical of currency fragments like "$20 $"
  if (/^\s|\s$/.test(expr)) return false;
  // Strip \text{...} before checking for long CJK prose
  const stripped = expr.replace(/\\text\{[^}]*\}/g, "");
  if (/[\u4e00-\u9fff]{3,}/.test(stripped)) return false;
  return true;
}

/**
 * Renders inline LaTeX expressions wrapped in `$...$` using KaTeX,
 * while keeping surrounding Traditional Chinese prose as safe React text nodes.
 */
export function MathText({ text, className }: MathTextProps) {
  const parts = useMemo(() => {
    const safeText = text ?? "";
    const tokens: Array<{ type: "text" | "math"; value: string }> = [];
    const regex = /\$([^$]+)\$/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(safeText)) !== null) {
      const inner = match[1];
      if (!isLikelyLatex(inner)) {
        // Keep the opening "$" and text up to before the closing "$" so a later valid "$...$" can still match
        tokens.push({ type: "text", value: safeText.slice(lastIndex, match.index + 1) });
        regex.lastIndex = match.index + 1;
        lastIndex = match.index + 1;
        continue;
      }
      if (match.index > lastIndex) {
        tokens.push({ type: "text", value: safeText.slice(lastIndex, match.index) });
      }
      tokens.push({ type: "math", value: inner });
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < safeText.length) {
      tokens.push({ type: "text", value: safeText.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === "text") {
          return <React.Fragment key={idx}>{part.value}</React.Fragment>;
        }
        const html = katex.renderToString(part.value, {
          throwOnError: false,
          strict: false,
          trust: false,
          maxExpand: 100,
          displayMode: false,
        });
        return (
          <span
            key={idx}
            className="katex-inline-wrap mx-0.5 inline-block align-middle"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
