"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

type Step = "intro" | "selfie" | "id" | "review" | "success";

function KycFlow() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "rider";

  const [step, setStep] = useState<Step>("intro");
  const [idType, setIdType] = useState("nin");
  const [idNumber, setIdNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const next = () => {
    if (step === "intro") setStep("selfie");
    else if (step === "selfie") setStep("id");
    else if (step === "id") setStep("review");
    else if (step === "review") {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep("success");
      }, 1500);
    }
  };

  const back = () => {
    if (step === "selfie") setStep("intro");
    else if (step === "id") setStep("selfie");
    else if (step === "review") setStep("id");
  };

  const stepNum =
    step === "intro" ? 1 : step === "selfie" ? 2 : step === "id" ? 3 : step === "review" ? 4 : 4;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="px-4 py-3 flex items-center justify-between border-b border-border">
        <div className="flex items-center gap-3">
          <Link href="/auth" className="text-sm text-foreground/60">
            ← Back
          </Link>
          {step !== "success" && (
            <span className="text-xs text-foreground/50">Step {stepNum} of 4</span>
          )}
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 max-w-md mx-auto w-full px-4 py-8">
        {step === "intro" && (
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🪪</span>
            </div>
            <h1 className="text-2xl font-bold mb-3">Verify your identity</h1>
            <p className="text-foreground/65 mb-8 text-sm leading-relaxed">
              Every Pally user completes KYC. This keeps rides safe for riders and drivers.
            </p>
            <ul className="text-left space-y-3 mb-10 bg-card border border-border rounded-2xl p-5 text-sm">
              <li className="flex gap-3"><span className="text-primary font-bold">1</span><span>Quick selfie check</span></li>
              <li className="flex gap-3"><span className="text-primary font-bold">2</span><span>Government ID (NIN, passport, or driver’s licence)</span></li>
              <li className="flex gap-3"><span className="text-primary font-bold">3</span><span>Review & submit</span></li>
            </ul>
            <button onClick={next} className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20">
              Start KYC
            </button>
          </div>
        )}

        {step === "selfie" && (
          <div>
            <h1 className="text-xl font-bold mb-1">Take a selfie</h1>
            <p className="text-sm text-foreground/60 mb-6">Look straight at the camera. Good lighting helps.</p>
            <div className="aspect-square max-w-xs mx-auto bg-muted border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center mb-6">
              <span className="text-4xl mb-2">📷</span>
              <p className="text-sm text-foreground/50">Tap to capture (simulated)</p>
            </div>
            <button onClick={next} className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold">
              Continue
            </button>
            <button onClick={back} className="w-full mt-3 text-sm text-foreground/50">Back</button>
          </div>
        )}

        {step === "id" && (
          <div>
            <h1 className="text-xl font-bold mb-1">Government ID</h1>
            <p className="text-sm text-foreground/60 mb-6">Enter details exactly as on your ID.</p>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-medium text-foreground/60 mb-1.5">ID type</label>
                <select
                  value={idType}
                  onChange={(e) => setIdType(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <option value="nin">NIN</option>
                  <option value="passport">Passport</option>
                  <option value="licence">Driver’s licence</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground/60 mb-1.5">ID number</label>
                <input
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="Enter number"
                  className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
              <div className="aspect-[16/10] bg-muted border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center">
                <span className="text-2xl mb-1">📄</span>
                <p className="text-sm text-foreground/50">Upload ID photo (simulated)</p>
              </div>
            </div>
            <button
              onClick={next}
              disabled={!idNumber}
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold disabled:opacity-40"
            >
              Continue
            </button>
            <button onClick={back} className="w-full mt-3 text-sm text-foreground/50">Back</button>
          </div>
        )}

        {step === "review" && (
          <div>
            <h1 className="text-xl font-bold mb-1">Review & submit</h1>
            <p className="text-sm text-foreground/60 mb-6">Confirm your details look correct.</p>
            <div className="bg-card border border-border rounded-2xl p-4 space-y-3 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-foreground/50">Role</span>
                <span className="font-medium capitalize">{role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/50">ID type</span>
                <span className="font-medium uppercase">{idType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/50">ID number</span>
                <span className="font-medium">{idNumber || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/50">Selfie</span>
                <span className="text-primary font-medium">Added</span>
              </div>
            </div>
            <button
              onClick={next}
              disabled={loading}
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? "Submitting…" : "Submit for verification"}
            </button>
            <button onClick={back} className="w-full mt-3 text-sm text-foreground/50">Back</button>
          </div>
        )}

        {step === "success" && (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">✓</span>
            </div>
            <h1 className="text-2xl font-bold mb-3">You’re verified</h1>
            <p className="text-foreground/65 mb-8 text-sm">
              KYC complete. You can now {role === "driver" ? "create rides" : "browse and book seats"}.
            </p>
            <button
              onClick={() => router.push(role === "driver" ? "/driver" : "/rides")}
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20"
            >
              {role === "driver" ? "Go to driver home" : "Find a ride"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default function KycPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-foreground/50 text-sm">
          Loading…
        </div>
      }
    >
      <KycFlow />
    </Suspense>
  );
}
