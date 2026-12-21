"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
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
      if (match.index > lastIndex) {
        tokens.push({ type: "text", value: safeText.slice(lastIndex, match.index) });
      }
      tokens.push({ type: "math", value: match[1] });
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
