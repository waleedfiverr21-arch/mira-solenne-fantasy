export function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m16 2 3.6 10.4L30 16l-10.4 3.6L16 30l-3.6-10.4L2 16l10.4-3.6L16 2Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M16 8v16M8 16h16" stroke="currentColor" strokeWidth=".8" />
    </svg>
  );
}
export function CompassRose({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="89" stroke="currentColor" strokeWidth=".6" />
      <circle
        cx="100"
        cy="100"
        r="73"
        stroke="currentColor"
        strokeWidth=".5"
        strokeDasharray="1 8"
      />
      <circle cx="100" cy="100" r="47" stroke="currentColor" strokeWidth=".6" />
      <path
        d="m100 11 12 76 77 13-77 12-12 77-12-77-77-12 76-13 13-76Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="m100 35 9 56 56 9-56 9-9 56-9-56-56-9 56-9 9-56Z"
        fill="currentColor"
        opacity=".13"
      />
      <path
        d="m39 39 61 42 61-42-42 61 42 61-61-42-61 42 42-61-42-61Z"
        stroke="currentColor"
        strokeWidth=".6"
      />
      <circle cx="100" cy="100" r="7" fill="currentColor" />
    </svg>
  );
}
export function BookSymbol() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <path
        d="M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2V4Zm9 2v15"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function CloseSymbol() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
