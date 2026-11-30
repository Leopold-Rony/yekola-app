// Petites icônes SVG internes (pas de dépendance externe).

export function LockIcon({ className = "h-12 w-12" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="9" y="21" width="30" height="22" rx="6" />
      <path d="M16 21v-6a8 8 0 0 1 16 0v6" />
      <circle cx="24" cy="31" r="2.5" fill="currentColor" stroke="none" />
      <path d="M24 33v4" />
    </svg>
  );
}
