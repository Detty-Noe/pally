import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col pattern-overlay overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 blur-[100px] rounded-full pointer-events-none" />

      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="text-primary-foreground font-bold text-lg">P</span>
          </div>
          <span className="text-xl font-semibold tracking-tight">Pally</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/auth"
            className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            Sign in
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/60 border border-border text-xs font-medium text-foreground/80 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Safe carpools across Nigeria
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
          Share the ride.{" "}
          <span className="text-primary">Trust the people.</span>
        </h1>

        <p className="text-lg sm:text-xl text-foreground/70 max-w-xl mb-10 leading-relaxed">
          Verified drivers. KYC-checked riders. Every trip is safe, secure and
          built on trust.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/auth"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-semibold text-base shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all active:scale-[0.98]"
          >
            Get Started
          </Link>
          <Link
            href="/auth?role=driver"
            className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-border bg-card/50 font-medium text-base hover:bg-muted transition-all"
          >
            I want to drive
          </Link>
        </div>
      </main>

      <footer className="relative z-10 py-8 text-center">
        <div className="text-xs font-medium tracking-widest text-accent/80 mb-1.5">
          • BUILT FOR NIGERIA •
        </div>
        <p className="text-xs text-foreground/50">
          Safer commutes. Stronger communities. Proudly Nigerian.
        </p>
      </footer>
    </div>
  );
}
