/* Dock and menu-bar art. Hand-drawn squircles, no external icon pack.
   Every colour comes from a token so `npm run check` stays honest. */

export function AppleGlyph({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="var(--apple-ink)"
        d="M12.152 6.907c-.982 0-2.202-1.117-3.618-1.078-1.86.027-3.58 1.082-4.54 2.752-1.936 3.348-.484 8.29 1.386 11.01.92 1.33 2.006 2.81 3.44 2.75 1.386-.055 1.906-.895 3.58-.895 1.66 0 2.14.895 3.58.87 1.48-.027 2.42-1.35 3.32-2.69 1.05-1.55 1.48-3.06 1.5-3.14-.03-.01-2.87-1.1-2.9-4.37-.02-2.73 2.23-4.04 2.33-4.1-1.28-1.87-3.24-2.08-3.94-2.12-1.79-.14-3.29.98-4.14.98zM15.05 3.29c.76-.92 1.27-2.2 1.13-3.29-1.09.04-2.41.72-3.19 1.64-.7.81-1.32 2.11-1.15 3.36 1.21.09 2.45-.62 3.21-1.71z"
      />
    </svg>
  );
}

export function FinderIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="finderL" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="var(--finder-1)" />
          <stop offset="1" stopColor="var(--finder-2)" />
        </linearGradient>
        <clipPath id="finderSq">
          <rect width="100" height="100" rx="23" />
        </clipPath>
      </defs>
      <g clipPath="url(#finderSq)">
        <rect width="100" height="100" fill="url(#finderL)" />
        <path d="M50 0 H77 Q100 0 100 23 V100 H50 Z" fill="var(--finder-3)" opacity="0.18" />
        <path d="M50 0 V100" stroke="var(--finder-face)" strokeWidth="2.2" opacity="0.55" />
        <path d="M30 34 V50" stroke="var(--finder-face)" strokeWidth="5.4" strokeLinecap="round" />
        <path d="M70 34 V50" stroke="var(--finder-face)" strokeWidth="5.4" strokeLinecap="round" />
        <path d="M34 68 Q50 82 66 68" fill="none" stroke="var(--finder-face)" strokeWidth="4" strokeLinecap="round" />
        <rect x="0.5" y="0.5" width="99" height="99" rx="22.5" fill="none" stroke="var(--finder-face)" strokeOpacity="0.22" />
      </g>
    </svg>
  );
}

export function TrashIcon({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="trashBody" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="var(--trash-1)" />
          <stop offset="1" stopColor="var(--trash-2)" />
        </linearGradient>
      </defs>
      <g>
        <rect x="24" y="14" width="52" height="7" rx="2.6" fill="var(--trash-3)" />
        <rect x="43" y="7" width="14" height="5" rx="2" fill="var(--trash-3)" />
        <path d="M30 22 H70 L66 88 Q65.6 93 61 93 H39 Q34.4 93 34 88 Z" fill="url(#trashBody)" stroke="var(--trash-3)" strokeWidth="1.6" />
        <path d="M42 34 V80" stroke="var(--trash-3)" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        <path d="M50 34 V80" stroke="var(--trash-3)" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        <path d="M58 34 V80" stroke="var(--trash-3)" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
      </g>
    </svg>
  );
}

export function WifiGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M2.6 8.6a14 14 0 0 1 18.8 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M5.9 12.2a9 9 0 0 1 12.2 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M9.2 15.7a4.2 4.2 0 0 1 5.6 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="19" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function BatteryGlyph({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.52} viewBox="0 0 25 13" aria-hidden="true" fill="none">
      <rect x="0.8" y="0.8" width="20.4" height="11.4" rx="3.4" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.2" />
      <rect x="2.6" y="2.6" width="13" height="7.8" rx="2" fill="currentColor" />
      <path d="M22.6 4.4v4.2c1.1-.2 1.6-.9 1.6-2.1s-.5-1.9-1.6-2.1z" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}

export function SearchGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <circle cx="10.6" cy="10.6" r="6.4" stroke="currentColor" strokeWidth="1.9" />
      <path d="M15.4 15.4 20 20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function ControlCenterGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <rect x="2.5" y="3.5" width="19" height="7.5" rx="3.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.6" cy="7.25" r="2.1" fill="currentColor" />
      <rect x="2.5" y="13" width="19" height="7.5" rx="3.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="16.75" r="2.1" fill="currentColor" />
    </svg>
  );
}

export function ChevronGlyph({ size = 11 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* The product mark as a menu-bar template glyph: white, 16px, no fill. */
export function TagGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <g transform="rotate(-12 12 12)">
        <rect x="4.6" y="7.4" width="14.8" height="9.6" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="8.4" cy="10.4" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function FolderGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <path d="M2.6 6.6c0-1 .8-1.8 1.8-1.8h4.3l2 2.2h8.9c1 0 1.8.8 1.8 1.8v8.6c0 1-.8 1.8-1.8 1.8H4.4c-1 0-1.8-.8-1.8-1.8z"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
