import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col motif-bg pattern-overlay">
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
            style={{ backgroundColor: "#0d5c2e" }}
          >
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="text-xl font-semibold tracking-tight" style={{ color: "#0d5c2e" }}>
            Pally
          </span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center max-w-3xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{ backgroundColor: "#e6f0e8", color: "#0c1a10", border: "1px solid #cfe0d3" }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#0d5c2e" }} />
          Connecting people across Nigeria
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
          style={{ color: "#0c1a10" }}
        >
          Share the ride.{" "}
          <span style={{ color: "#0d5c2e" }}>Trust the people.</span>
        </h1>

        <p
          className="text-lg sm:text-xl max-w-xl mb-10 leading-relaxed"
          style={{ color: "#3d4f42" }}
        >
          Verified drivers. KYC-checked riders. Scheduled carpools built on trust — from Lagos to
          Abuja and everywhere between.
        </p>

        <Link
          href="/auth"
          className="inline-flex items-center justify-center h-14 px-12 rounded-full font-semibold text-base shadow-lg transition-all active:scale-[0.98]"
          style={{ backgroundColor: "#0d5c2e", color: "#f0fdf4" }}
        >
          Get Started
        </Link>
      </main>

      <footer className="relative z-10 py-8 text-center">
        <div className="text-xs font-medium tracking-widest mb-1.5" style={{ color: "#d4a017" }}>
          • BUILT FOR NIGERIA •
        </div>
        <p className="text-xs" style={{ color: "#6b7c70" }}>
          Safer commutes. Stronger communities. Proudly Nigerian.
        </p>
      </footer>
    </div>
  );
}
