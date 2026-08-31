import type { ReactNode } from "react";

/* Turns a string with **bold** spans into React nodes. */
export function renderRich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, i) => {
    const match = chunk.match(/^\*\*([^*]+)\*\*$/);
    return match ? <strong key={i}>{match[1]}</strong> : <span key={i}>{chunk}</span>;
  });
}
