export function BrandMark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" fill="none">
      <path
        d="M16 27.5c-6.8 0-11.5-4.4-11.5-10 4 0 7.5 1.3 9.9 3.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16 27.5c6.8 0 11.5-4.4 11.5-10-4 0-7.5 1.3-9.9 3.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M16 27.5V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M16 16.2c-2.8-2.3-3.5-6-1.5-9.2 2.4 1.8 3.5 4.7 1.5 9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
