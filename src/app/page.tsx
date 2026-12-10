import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col pattern-overlay motif-bg overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="absolute right-[-40px] bottom-24 w-56 h-56 opacity-[0.09] pointer-events-none" aria-hidden>
        <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" stroke="#d4a017" strokeWidth="1.4">
          <path d="M100 15 L118 72 L178 72 L130 108 L148 165 L100 130 L52 165 L70 108 L22 72 L82 72 Z" />
          <circle cx="100" cy="100" r="48" />
          <path d="M55 155 Q100 125 145 155" />
        </svg>
      </div>

      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2.5">
          <Image src="/logo-icon.svg" alt="Pally" width={40} height={40} className="rounded-xl shadow-md shadow-primary/20" />
          <span className="text-xl font-semibold tracking-tight text-primary">Pally</span>
        </div>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/70 border border-border text-xs font-medium text-foreground/80 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Connecting people across Nigeria
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
          Share the ride.{" "}
          <span className="text-primary">Trust the people.</span>
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 max-w-xl mb-10 leading-relaxed">
          Verified drivers. KYC-checked riders. Scheduled carpools built on trust — from Lagos to Abuja and everywhere between.
        </p>

        <Link
          href="/auth"
          className="inline-flex items-center justify-center h-14 px-12 rounded-full bg-primary text-primary-foreground font-semibold text-base shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-[0.98]"
        >
          Get Started
        </Link>
      </main>

      <footer className="relative z-10 py-8 text-center">
        <div className="text-xs font-medium tracking-widest text-accent mb-1.5">
          • BUILT FOR NIGERIA •
        </div>
        <p className="text-xs text-foreground/50">
          Safer commutes. Stronger communities. Proudly Nigerian.
        </p>
      </footer>
    </div>
  );
}
