// Petites icônes SVG internes (pas de dépendance externe).
// Style commun : trait épais arrondi, couleur = currentColor.

function IconBase({ className = "h-6 w-6", viewBox = "0 0 24 24", children }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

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

// Accueil
export function HomeIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h3.5V15h3v5.5H17a1.5 1.5 0 0 0 1.5-1.5V9.5" />
    </IconBase>
  );
}

// Numéros / catalogue (magazine ouvert)
export function BookIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5" />
      <path d="M12 6.5C14 5 17 4.5 20.5 5v13c-3.5-.5-6.5 0-8.5 1.5" />
      <path d="M12 6.5v13" />
    </IconBase>
  );
}

// Compte utilisateur
export function UserIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </IconBase>
  );
}

// Flèche retour
export function ArrowLeftIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </IconBase>
  );
}

// Correspondance nom -> icône (utilisée par la navigation, cf. lib/routes.js)
export const NAV_ICONS = {
  home: HomeIcon,
  book: BookIcon,
  user: UserIcon,
};
