/** Small uppercase monospace kicker that sits above most headings. */
export default function Eyebrow({ children, className = '' }) {
  return (
    <div
      className={`font-mono text-xs uppercase tracking-[0.15em] text-accent ${className}`}
    >
      {children}
    </div>
  );
}
