type LogoProps = {
  compact?: boolean;
  className?: string;
};

/**
 * Cayo Coding Co. identity mark.
 * The open C carries the company's name; the blue signal bar gives it a
 * deliberate digital accent without relying on a generic code glyph.
 */
export function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="12" fill="#171717" />
        <path
          d="M25.7 11.55C24.2 10.36 22.33 9.76 20.1 9.76C15.52 9.76 12.24 13.1 12.24 20C12.24 26.9 15.52 30.24 20.1 30.24C22.33 30.24 24.2 29.64 25.7 28.45"
          stroke="white"
          strokeWidth="3.25"
          strokeLinecap="round"
        />
        <path d="M25.25 20H30.35" stroke="#67A4FF" strokeWidth="3.25" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="whitespace-nowrap text-base font-semibold tracking-tighter text-ink">
          Cayo Coding Co.
        </span>
      )}
    </div>
  );
}
