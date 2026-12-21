export function BrandMark() {
  return (
    <div className="inline-flex items-center gap-3" aria-label="MichiLog">
      <svg aria-hidden="true" viewBox="0 0 48 48" className="text-primary size-12" fill="none">
        <path
          d="M13 19.5 9.5 8.5c-.5-1.6 1.4-2.8 2.7-1.7l8 6.7M35 19.5l3.5-11c.5-1.6-1.4-2.8-2.7-1.7l-8 6.7"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 17c-8.4 0-15 6.7-15 14.2 0 5.4 4.2 9.3 9.1 8.1 2.2-.5 3.9-1.5 5.9-1.5s3.7 1 5.9 1.5c4.9 1.2 9.1-2.7 9.1-8.1C39 23.7 32.4 17 24 17Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-display text-3xl font-semibold tracking-tight">MichiLog</span>
    </div>
  );
}
