export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M32 6c4 9 16 14 16 30a16 16 0 0 1-32 0c0-8 5-11 7-17 1 6 3 8 6 9-1-9 1-16 3-22z" fill="var(--ember)" />
      <circle cx="32" cy="39" r="7" fill="var(--violet)" />
    </svg>
  );
}
