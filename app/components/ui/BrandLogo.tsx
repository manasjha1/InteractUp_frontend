export function BrandLogo({
  size = 48,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="InteractUp"
      className={className}
    >
      <defs>
        <filter id="brand-light-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.22" />
        </filter>
        <filter id="brand-orange-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#ff5230" floodOpacity="0.28" />
        </filter>
      </defs>

      <g filter="url(#brand-light-shadow)">
        {/* Left head */}
        <circle cx="43" cy="34" r="13.5" fill="#F8FAFC" />

        {/* Back/inner shadow fold of the ribbon */}
        <path
          d="M34 62C34 55 41 51 47 56C54 62 58 72 68 72C79 72 86 62 86 62C86 62 84 82 65 86C48 89 34 76 34 62Z"
          fill="#CBD5E1"
        />

        {/* Main flowing white ribbon body */}
        <path
          d="M39 94C35 95 31 92 29 87C22 72 24 53 38 49C48 46 54 55 58 63C63 72 68 74 74 71C79 68 81 60 85 55C90 49 99 51 102 60C106 72 100 88 85 95C69 102 49 97 39 94Z"
          fill="#FFFFFF"
        />
      </g>

      {/* Right orange teardrop / flame head */}
      <g filter="url(#brand-orange-shadow)">
        <path
          d="M77 48C69 44 67 33 73 25C79 18 91 18 97 26C103 34 101 48 96 57C95 59 93 58 91 56C87 52 82 50 77 48Z"
          fill="#FF5E1A"
        />
      </g>
    </svg>
  );
}
