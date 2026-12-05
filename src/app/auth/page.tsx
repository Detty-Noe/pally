"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "driver" ? "driver" : "rider";

  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"rider" | "driver">(initialRole);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push(`/kyc?role=${role}`);
  };

  return (
    <div className="min-h-screen flex flex-col pattern-overlay">
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">P</span>
          </div>
          <span className="font-semibold">Pally</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center px-6 pb-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">
              {mode === "signup" ? "Join Pally" : "Welcome back"}
            </h1>
            <p className="text-foreground/60 text-sm">
              {mode === "signup"
                ? "Safe carpools start with real people."
                : "Sign in to continue your rides."}
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-xl shadow-black/20">
            {mode === "signup" && (
              <div className="flex gap-2 p-1 bg-muted rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setRole("rider")}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    role === "rider"
                      ? "bg-primary text-primary-foreground shadow"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  I want to ride
                </button>
                <button
                  type="button"
                  onClick={() => setRole("driver")}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    role === "driver"
                      ? "bg-primary text-primary-foreground shadow"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  I want to drive
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-foreground/80">
                    Full name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Chinedu Okoro"
                    className="w-full h-11 px-4 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-1.5 text-foreground/80">
                  Phone number
                </label>
                <div className="flex gap-2">
                  <div className="h-11 px-3 rounded-xl bg-muted border border-border flex items-center text-sm text-foreground/70">
                    +234
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="801 234 5678"
                    className="flex-1 h-11 px-4 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 hover:bg-primary/90 transition disabled:opacity-60 active:scale-[0.98]"
              >
                {loading ? "Please wait..." : mode === "signup" ? "Continue" : "Sign in"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-foreground/50">
              {mode === "signup" ? (
                <>
                  Already have an account?{" "}
                  <button
                    onClick={() => setMode("login")}
                    className="text-primary font-medium hover:underline"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  New here?{" "}
                  <button
                    onClick={() => setMode("signup")}
                    className="text-primary font-medium hover:underline"
                  >
                    Create account
                  </button>
                </>
              )}
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-foreground/40 leading-relaxed">
            By continuing you agree that every user must complete identity
            verification (KYC) before creating or joining rides.
          </p>
        </div>
      </main>
    </div>
  );
}
