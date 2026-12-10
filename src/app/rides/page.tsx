"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";
import LocationInput from "@/components/LocationInput";

export default function RidesSchedulePage() {
  const router = useRouter();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("today");
  const [time, setTime] = useState("06:30");
  const [seats, setSeats] = useState("1");
  const [note, setNote] = useState("");

  const canSearch = from.trim().length > 1 && to.trim().length > 1;

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSearch) return;
    const q = new URLSearchParams({
      from: from.trim(),
      to: to.trim(),
      date,
      time,
      seats,
    });
    router.push(`/rides/results?${q.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background motif-bg">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo-icon.svg" alt="Pally" width={32} height={32} className="rounded-lg" />
            <span className="font-semibold text-primary">Pally</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/wallet" className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted border border-border">Wallet</Link>
            <ThemeToggle />
            <Link href="/driver" className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted border border-border">Drive</Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 pb-10">
        <div className="relative mt-4 w-full aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-muted mb-5">
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-primary/15 border-2 border-primary/40 flex items-center justify-center mb-2">
              <span className="text-xl">📍</span>
            </div>
            <p className="text-xs text-foreground/50">Map preview</p>
            <p className="text-[10px] text-foreground/40 mt-0.5">Route appears after you set locations</p>
          </div>
        </div>

        <h1 className="text-xl font-bold mb-1">Schedule a ride</h1>
        <p className="text-sm text-foreground/60 mb-5">
          Tell us where you are going. We will show matching carpools next.
        </p>

        <form onSubmit={search} className="space-y-4">
          <LocationInput label="From" value={from} onChange={setFrom} placeholder="e.g. Lekki Phase 1, Wuse 2…" />
          <LocationInput label="To" value={to} onChange={setTo} placeholder="e.g. Victoria Island, Garki…" />

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-foreground/60 mb-1 block">When</label>
              <select value={date} onChange={(e) => setDate(e.target.value)} className="w-full h-12 px-2 rounded-xl bg-card border border-border text-sm">
                <option value="today">Today</option>
                <option value="tomorrow">Tomorrow</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground/60 mb-1 block">Time</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full h-12 px-2 rounded-xl bg-card border border-border text-sm" />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground/60 mb-1 block">Seats</label>
              <select value={seats} onChange={(e) => setSeats(e.target.value)} className="w-full h-12 px-2 rounded-xl bg-card border border-border text-sm">
                {[1, 2, 3, 4].map((n) => (<option key={n} value={String(n)}>{n}</option>))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-foreground/60 mb-1 block">Note (optional)</label>
            <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Pickup hint, bag size…" className="w-full h-12 px-3 rounded-xl bg-card border border-border text-sm" />
          </div>

          <button type="submit" disabled={!canSearch} className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg shadow-primary/20 disabled:opacity-40">
            Find carpools
          </button>
        </form>
      </main>
    </div>
  );
}
