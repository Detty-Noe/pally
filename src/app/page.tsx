import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "linear-gradient(165deg, #f4faf5 0%, #eef6f0 40%, #f8f4e8 100%)" }}>
      <svg
        className="absolute -right-8 top-24 w-48 h-72 opacity-[0.14] pointer-events-none"
        viewBox="0 0 120 200"
        fill="none"
        stroke="#c9a227"
        strokeWidth="1.4"
        aria-hidden
      >
        <path d="M45 10 L60 8 L75 10 L78 55 L42 55 Z" />
        <path d="M48 55 L48 70 M72 55 L72 70" />
        <circle cx="60" cy="85" r="16" />
        <path d="M40 100 Q60 95 80 100 L90 180 Q60 190 30 180 Z" />
        <path d="M50 110 L55 170 M70 110 L65 170" />
        <path d="M95 70 L95 175" />
        <circle cx="95" cy="65" r="6" />
      </svg>

      <svg
        className="absolute -left-6 bottom-16 w-56 h-40 opacity-[0.12] pointer-events-none"
        viewBox="0 0 160 100"
        fill="none"
        stroke="#c9a227"
        strokeWidth="1.3"
        aria-hidden
      >
        <path d="M10 90 L30 50 L45 60 L70 25 L95 55 L120 20 L150 90 Z" />
        <path d="M45 60 L55 90 M70 25 L80 90 M95 55 L105 90" />
        <path d="M20 90 Q80 70 140 90" />
      </svg>

      <svg
        className="absolute left-6 top-20 w-20 h-24 opacity-[0.10] pointer-events-none"
        viewBox="0 0 60 70"
        fill="none"
        stroke="#c9a227"
        strokeWidth="1.2"
        aria-hidden
      >
        <ellipse cx="30" cy="35" rx="22" ry="28" />
        <circle cx="22" cy="30" r="4" />
        <circle cx="38" cy="30" r="4" />
        <path d="M26 42 Q30 48 34 42" />
        <path d="M18 20 L22 12 M42 20 L38 12" />
        <path d="M20 55 L15 65 M40 55 L45 65" />
      </svg>

      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[320px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(13,92,46,0.12) 0%, transparent 70%)" }}
      />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 max-w-lg mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <svg width="40" height="40" viewBox="0 0 128 128" className="rounded-xl shadow-md shadow-green-900/20">
            <rect width="128" height="128" rx="28" fill="#0d5c2e" />
            <path d="M16 48h24M12 64h28M16 80h24" stroke="#e8a317" strokeWidth="7" strokeLinecap="round" />
            <path d="M48 26h30c17 0 30 11 30 26s-13 26-30 26H66v28H48V26z" fill="#fff" />
            <path d="M66 42h12c9 0 15 5 15 10s-6 10-15 10H66V42z" fill="#0d5c2e" />
            <circle cx="74" cy="94" r="7" fill="#e8a317" />
            <path d="M74 99l-6 12h12l-6-12z" fill="#e8a317" />
          </svg>
          <div>
            <div className="text-lg font-bold tracking-tight" style={{ color: "#0d5c2e" }}>
              Pally
            </div>
            <div className="text-[10px] tracking-wide" style={{ color: "#c9a227" }}>
              BUILT FOR NIGERIA
            </div>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-16 pt-8 text-center max-w-lg mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-7"
          style={{ background: "rgba(13,92,46,0.08)", color: "#0d5c2e", border: "1px solid rgba(13,92,46,0.15)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-700 animate-pulse" />
          Connecting people across Nigeria
        </div>

        <h1 className="text-[2.15rem] sm:text-5xl font-bold tracking-tight leading-[1.15] mb-5" style={{ color: "#0c1a10" }}>
          Share the ride.
          <br />
          <span style={{ color: "#0d5c2e" }}>Trust the people.</span>
        </h1>

        <p className="text-base leading-relaxed mb-9 max-w-sm" style={{ color: "#4a5c50" }}>
          KYC-verified carpools. Drivers you can trust. Routes from Lekki to Wuse, Bodija to GRA — built on Nigerian community.
        </p>

        <Link
          href="/auth"
          className="w-full max-w-xs h-14 rounded-2xl flex items-center justify-center font-semibold text-base shadow-xl active:scale-[0.98] transition"
          style={{
            background: "linear-gradient(135deg, #0d5c2e 0%, #147a3c 100%)",
            color: "#f0fdf4",
            boxShadow: "0 12px 28px rgba(13,92,46,0.28)",
          }}
        >
          Get Started
        </Link>

        <div className="mt-12 flex items-center justify-center gap-5 opacity-40">
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c9a227" strokeWidth="1.2">
            <path d="M20 4 L24 16 L36 16 L26 24 L30 36 L20 28 L10 36 L14 24 L4 16 L16 16 Z" />
          </svg>
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c9a227" strokeWidth="1.2">
            <circle cx="20" cy="18" r="10" />
            <path d="M12 28 Q20 34 28 28" />
          </svg>
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none" stroke="#c9a227" strokeWidth="1.2">
            <path d="M6 32 L12 16 L20 24 L28 10 L34 32 Z" />
          </svg>
        </div>
      </main>

      <footer className="relative z-10 pb-8 text-center px-6">
        <div className="text-[11px] font-semibold tracking-[0.2em] mb-1" style={{ color: "#c9a227" }}>
          • BUILT FOR NIGERIA •
        </div>
        <p className="text-xs" style={{ color: "#7a8a7e" }}>
          Safer commutes · Stronger communities
        </p>
      </footer>
    </div>
  );
}
