import React from "react";

/**
 * Renders **bold** markdown markers in plain-text content as <strong>,
 * so notes written with markdown do not show raw asterisks to users.
 * Everything else is rendered as plain text (no HTML injection).
 */
export function BoldText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

/** Converts **bold** markers inside trusted HTML content to <strong> tags. */
export function boldMarkersToHtml(html: string): string {
  return html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}
