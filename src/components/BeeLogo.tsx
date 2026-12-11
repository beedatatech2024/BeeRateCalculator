export function BeeLogo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <ellipse cx="21" cy="21" rx="12" ry="6.5" transform="rotate(-28 21 21)" fill="#ffffff" opacity="0.9" />
      <ellipse cx="43" cy="21" rx="12" ry="6.5" transform="rotate(28 43 21)" fill="#dbeafe" opacity="0.9" />
      <ellipse cx="32" cy="40" rx="13" ry="16" fill="#fbbf24" />
      <clipPath id="bee-body">
        <ellipse cx="32" cy="40" rx="13" ry="16" />
      </clipPath>
      <g clipPath="url(#bee-body)">
        <rect x="17" y="34" width="30" height="5" fill="#0f172a" />
        <rect x="17" y="44" width="30" height="5" fill="#0f172a" />
      </g>
      <circle cx="32" cy="22" r="7" fill="#0f172a" />
      <path d="M32 56v4" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
