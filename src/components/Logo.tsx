"use client";

/** Exact app icon matching user brand: green tile, white P, orange speed lines + pin */
export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      className={`rounded-[22%] shadow-md shadow-green-900/25 ${className}`}
      aria-label="Pally"
    >
      <rect width="512" height="512" rx="108" fill="#0d5c2e" />
      <rect x="42" y="170" width="95" height="32" rx="16" fill="#f5a623" />
      <rect x="28" y="230" width="115" height="32" rx="16" fill="#f5a623" />
      <rect x="42" y="290" width="95" height="32" rx="16" fill="#f5a623" />
      <path
        fill="#ffffff"
        d="M175 115c0 0 40-12 115-12 85 0 145 50 145 125s-60 125-145 125h-50v75c0 12-8 22-22 22h-28c-12 0-20-10-20-22V145c0-18 5-30 5-30z"
      />
      <path
        fill="#0d5c2e"
        d="M250 175h40c45 0 75 22 75 65s-30 65-75 65h-40V175z"
      />
      <circle cx="330" cy="365" r="32" fill="#f5a623" />
      <path d="M330 392 L308 445 L352 445 Z" fill="#f5a623" />
    </svg>
  );
}

/** Wordmark matching user brand */
export function Wordmark({ className = "", height = 36 }: { className?: string; height?: number }) {
  const width = Math.round(height * 3.4);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 680 200"
      className={className}
      aria-label="Pally"
    >
      <rect x="0" y="58" width="78" height="18" rx="9" fill="#f5a623" />
      <rect x="-8" y="90" width="95" height="18" rx="9" fill="#f5a623" />
      <rect x="0" y="122" width="78" height="18" rx="9" fill="#f5a623" />
      <text
        x="100"
        y="138"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Arial Black, sans-serif"
        fontWeight="900"
        fontSize="118"
        fill="#0d5c2e"
        letterSpacing="-3"
      >
        Pally
      </text>
      <circle cx="575" cy="42" r="22" fill="#f5a623" />
      <path d="M575 60 L558 98 L592 98 Z" fill="#f5a623" />
      <path
        d="M105 162 Q340 195 590 158"
        fill="none"
        stroke="#f5a623"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}
