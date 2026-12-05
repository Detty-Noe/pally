"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

type TxType = "credit" | "debit";
type Sheet = "none" | "fund" | "withdraw";

interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  type: TxType;
  date: string;
}

const TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    title: "Seat payment",
    subtitle: "Lekki → VI · Tunde A.",
    amount: 1500,
    type: "debit",
    date: "Today, 05:42",
  },
  {
    id: "2",
    title: "Wallet funding",
    subtitle: "Paystack · **** 4242",
    amount: 5000,
    type: "credit",
    date: "Today, 05:30",
  },
  {
    id: "3",
    title: "Ride earnings",
    subtitle: "Yaba → Ikeja · 2 seats",
    amount: 2400,
    type: "credit",
    date: "Yesterday, 18:15",
  },
  {
    id: "4",
    title: "Withdrawal",
    subtitle: "GTBank · 012***6789",
    amount: 10000,
    type: "debit",
    date: "Yesterday, 14:02",
  },
  {
    id: "5",
    title: "Seat payment",
    subtitle: "Surulere → Lekki · Amina K.",
    amount: 1800,
    type: "debit",
    date: "Mon, 06:08",
  },
  {
    id: "6",
    title: "Cancellation refund",
    subtitle: "Partial · within policy",
    amount: 1200,
    type: "credit",
    date: "Sun, 21:44",
  },
];

export default function WalletPage() {
  const [balance] = useState(12450);
  const [sheet, setSheet] = useState<Sheet>("none");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");

  const openSheet = (type: "fund" | "withdraw") => {
    setAmount("");
    setSheet(type);
  };

  const closeSheet = () => {
    setSheet("none");
    setAmount("");
  };

  const handleSubmit = async () => {
    const value = Number(amount);
    if (!value || value <= 0) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    closeSheet();

    setToast(
      sheet === "fund"
        ? `₦${value.toLocaleString()} funding initiated`
        : `₦${value.toLocaleString()} withdrawal initiated`
    );
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/rides" className="text-sm text-foreground/60">
              ← Back
            </Link>
            <span className="font-semibold">Wallet</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 pb-10">
        <div className="pt-5 pb-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-primary font-bold">
            N
          </div>
          <div>
            <p className="font-semibold text-sm">Noe</p>
            <p className="text-xs text-foreground/50">Personal wallet</p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground p-5 mb-4 shadow-lg shadow-primary/25">
          <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -right-2 bottom-0 w-20 h-20 rounded-full bg-white/5" />

          <p className="text-sm text-primary-foreground/80 mb-1">Available balance</p>
          <p className="text-3xl font-bold tracking-tight mb-5">
            ₦{balance.toLocaleString()}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => openSheet("fund")}
              className="flex-1 h-11 rounded-xl bg-white/20 backdrop-blur font-semibold text-sm hover:bg-white/25 transition"
            >
              Fund
            </button>
            <button
              onClick={() => openSheet("withdraw")}
              className="flex-1 h-11 rounded-xl bg-white/10 border border-white/20 font-semibold text-sm hover:bg-white/15 transition"
            >
              Withdraw
            </button>
          </div>
        </div>

        {toast && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-primary/10 border border-primary/25 text-sm text-primary font-medium text-center">
            {toast}
          </div>
        )}

        {sheet !== "none" && (
          <div className="mb-5 bg-card border border-border rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold">
                {sheet === "fund" ? "Fund wallet" : "Withdraw"}
              </p>
              <button
                onClick={closeSheet}
                className="text-xs text-foreground/50 hover:text-foreground"
              >
                Close
              </button>
            </div>

            <label className="block text-xs font-medium text-foreground/60 mb-1.5">
              Amount (₦)
            </label>
            <input
              type="number"
              inputMode="numeric"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              autoFocus
              className="w-full h-14 px-4 rounded-xl bg-muted border border-border text-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary/40 mb-4"
            />

            {sheet === "withdraw" && (
              <div className="mb-4 px-3 py-2.5 rounded-xl bg-muted text-xs text-foreground/60">
                To: GTBank · 012***6789
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || !amount || Number(amount) <= 0}
              className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 disabled:opacity-40 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Processing…
                </>
              ) : sheet === "fund" ? (
                "Make Payment"
              ) : (
                "Withdraw"
              )}
            </button>

            <p className="text-[11px] text-foreground/40 text-center mt-3">
              {sheet === "fund"
                ? "You'll be redirected to Paystack to complete payment."
                : "Withdrawals are processed to your linked bank account."}
            </p>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sm">Transaction history</h2>
          </div>

          <div className="space-y-1">
            {TRANSACTIONS.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center gap-3 py-3 border-b border-border/60 last:border-0"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    tx.type === "credit"
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-foreground/60"
                  }`}
                >
                  {tx.type === "credit" ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{tx.title}</p>
                  <p className="text-xs text-foreground/50 truncate">{tx.subtitle}</p>
                </div>

                <div className="text-right shrink-0">
                  <p
                    className={`text-sm font-semibold ${
                      tx.type === "credit" ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {tx.type === "credit" ? "+" : "−"}₦{tx.amount.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-foreground/40">{tx.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
