"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function DriverPage() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [time, setTime] = useState("06:15");
  const [seats, setSeats] = useState("3");
  const [price, setPrice] = useState("1500");
  const [posted, setPosted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPosted(true);
  };

  if (posted) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <header className="px-4 py-3 border-b border-border flex justify-between items-center">
          <span className="font-semibold">Create Ride</span>
          <ThemeToggle />
        </header>
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-sm">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-2xl">✓</div>
            <h1 className="text-xl font-bold mb-2">Ride posted</h1>
            <p className="text-sm text-foreground/60 mb-6">
              {from || "From"} → {to || "To"} at {time}
            </p>
            <Link href="/driver/requests" className="block w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold flex items-center justify-center mb-3">
              View seat requests
            </Link>
            <button onClick={() => setPosted(false)} className="text-sm text-foreground/50">
              Post another
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/rides" className="text-sm text-foreground/60">← Back</Link>
            <span className="font-semibold">Create Ride</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/driver/verify" className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted border border-border">Verify Car</Link>
            <Link href="/driver/requests" className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted border border-border">Requests</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6 pb-28">
        <p className="text-sm text-foreground/60 mb-6">
          Post a scheduled carpool. Riders going the same way can request a seat.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-foreground/60 mb-1.5">From</label>
            <input value={from} onChange={(e) => setFrom(e.target.value)} required placeholder="e.g. Lekki Phase 1" className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground/60 mb-1.5">To</label>
            <input value={to} onChange={(e) => setTo(e.target.value)} required placeholder="e.g. Victoria Island" className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">Time</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">Seats</label>
              <input type="number" min="1" max="6" value={seats} onChange={(e) => setSeats(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">Price ₦</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-muted border border-border text-sm" />
            </div>
          </div>
          <button type="submit" className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20">
            Post ride
          </button>
        </form>
      </main>
    </div>
  );
}
