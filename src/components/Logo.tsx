"use client";

import { LOGO_ICON_DATA_URL, LOGO_WORDMARK_DATA_URL } from "./logoData";

/** Exact app icon from brand assets */
export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_ICON_DATA_URL}
      alt="Pally"
      width={size}
      height={size}
      className={`rounded-[22%] shadow-md shadow-green-900/25 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/** Exact wordmark from brand assets */
export function Wordmark({ className = "", height = 36 }: { className?: string; height?: number }) {
  const width = Math.round(height * 3.2);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_WORDMARK_DATA_URL}
      alt="Pally"
      width={width}
      height={height}
      className={className}
      style={{ height, width: "auto" }}
    />
  );
}
