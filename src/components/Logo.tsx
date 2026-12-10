export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" className="rounded-xl shadow-md shadow-green-900/15">
      <rect width="128" height="128" rx="28" fill="#0d5c2e" />
      <path d="M14 46h26M10 64h30M14 82h26" stroke="#e8a317" strokeWidth="7" strokeLinecap="round" />
      <path d="M50 24h32c18 0 32 12 32 28s-14 28-32 28H68v32H50V24z" fill="#ffffff" />
      <path d="M68 40h14c10 0 16 5 16 12s-6 12-16 12H68V40z" fill="#0d5c2e" />
      <circle cx="76" cy="96" r="8" fill="#e8a317" />
      <path d="M76 102l-7 14h14l-7-14z" fill="#e8a317" />
    </svg>
  );
}
