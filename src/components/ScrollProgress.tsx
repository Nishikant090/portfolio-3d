/* Reading-progress bar. Driven entirely by CSS `animation-timeline: scroll()`
   — no JS, no rAF. Falls back to invisible where unsupported. */
export function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />;
}
