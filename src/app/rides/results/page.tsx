"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

type SortKey = "closest" | "rating" | "price" | "earliest";

interface Ride {
  id: string;
  driver: string;
  rating: number;
  trips: number;
  from: string;
  to: string;
  time: string;
  seats: number;
  price: number;
  distanceKm: number;
  car: string;
}

const MOCK_RIDES: Ride[] = [
  { id: "1", driver: "Tunde A.", rating: 4.9, trips: 128, from: "Lekki Phase 1", to: "Victoria Island", time: "06:15", seats: 3, price: 1500, distanceKm: 0.8, car: "Toyota Corolla • White" },
  { id: "2", driver: "Amina K.", rating: 4.8, trips: 89, from: "Yaba", to: "Ikeja", time: "06:45", seats: 2, price: 1200, distanceKm: 1.4, car: "Honda Civic • Silver" },
  { id: "3", driver: "Chidi O.", rating: 4.7, trips: 210, from: "Surulere", to: "Lekki Phase 1", time: "05:50", seats: 3, price: 2000, distanceKm: 2.1, car: "Hyundai Elantra • Black" },
  { id: "4", driver: "Funke B.", rating: 5.0, trips: 56, from: "Ikoyi", to: "Ajah", time: "07:00", seats: 1, price: 1800, distanceKm: 0.5, car: "Toyota Camry • Grey" },
  { id: "5", driver: "Ibrahim M.", rating: 4.6, trips: 340, from: "Wuse 2", to: "Garki", time: "06:30", seats: 4, price: 1000, distanceKm: 1.2, car: "Kia Rio • Red" },
  { id: "6", driver: "Ngozi E.", rating: 4.9, trips: 77, from: "Gbagada", to: "Ikeja", time: "06:00", seats: 2, price: 1300, distanceKm: 1.9, car: "Toyota Corolla • Blue" },
  { id: "7", driver: "Emeka N.", rating: 4.5, trips: 45, from: "Maitama", to: "Airport Road", time: "05:40", seats: 3, price: 2500, distanceKm: 3.0, car: "Honda Accord • Black" },
  { id: "8", driver: "Halima S.", rating: 4.8, trips: 112, from: "Bodija", to: "UI Ibadan", time: "07:15", seats: 2, price: 800, distanceKm: 2.4, car: "Peugeot 301 • White" },
  { id: "9", driver: "Tobi D.", rating: 4.7, trips: 98, from: "Festac", to: "CMS", time: "06:20", seats: 3, price: 1400, distanceKm: 2.8, car: "Toyota Sienna • Grey" },
  { id: "10", driver: "Zainab A.", rating: 4.9, trips: 201, from: "Asokoro", to: "Jabi", time: "06:50", seats: 2, price: 1100, distanceKm: 1.1, car: "Hyundai Tucson • Silver" },
];

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "closest", label: "Closest" },
  { key: "rating", label: "Best Rated" },
  { key: "price", label: "Cheapest" },
  { key: "earliest", label: "Earliest" },
];

function ResultsInner() {
  const sp = useSearchParams();
  const fromQ = sp.get("from") || "";
  const toQ = sp.get("to") || "";
  const [sort, setSort] = useState<SortKey>("closest");
  // Demo: force empty when user types "nowhere"
  const forceEmpty = fromQ.toLowerCase().includes("nowhere") || toQ.toLowerCase().includes("nowhere");

  const rides = useMemo(() => {
    if (forceEmpty) return [];
    let list = [...MOCK_RIDES];
    if (fromQ) {
      const f = fromQ.toLowerCase();
      list = list.filter((r) => r.from.toLowerCase().includes(f) || f.includes(r.from.toLowerCase().split(" ")[0]));
    }
    if (toQ) {
      const t = toQ.toLowerCase();
      list = list.filter((r) => r.to.toLowerCase().includes(t) || t.includes(r.to.toLowerCase().split(" ")[0]));
    }
    if (list.length === 0 && !forceEmpty) list = [...MOCK_RIDES];
    switch (sort) {
      case "closest": return list.sort((a, b) => a.distanceKm - b.distanceKm);
      case "rating": return list.sort((a, b) => b.rating - a.rating);
      case "price": return list.sort((a, b) => a.price - b.price);
      case "earliest": return list.sort((a, b) => a.time.localeCompare(b.time));
      default: return list;
    }
  }, [sort, fromQ, toQ, forceEmpty]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/rides" className="text-sm text-foreground/60">← Edit search</Link>
            <span className="font-semibold text-sm">Matching rides</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 pb-24">
        <div className="pt-4 pb-3">
          <p className="text-sm font-medium">{fromQ || "Anywhere"} → {toQ || "Anywhere"}</p>
          <p className="text-xs text-foreground/50 mt-0.5">{rides.length} open carpool{rides.length !== 1 ? "s" : ""}</p>
        </div>

        {rides.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-3">
            {SORT_OPTIONS.map((opt) => (
              <button key={opt.key} onClick={() => setSort(opt.key)} className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                sort === opt.key ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "bg-muted text-foreground/70 border border-border"
              }`}>{opt.label}</button>
            ))}
          </div>
        )}

        {rides.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-card p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full" style={{ background: "rgba(13,92,46,0.1)" }}>
              <span className="text-2xl">🚗</span>
            </div>
            <h2 className="text-lg font-semibold mb-2" style={{ color: "#0c1a10" }}>No rides on this route yet</h2>
            <p className="text-sm mb-6 leading-relaxed" style={{ color: "#5a6b5e" }}>
              Nobody has posted a carpool for this route and time. Try a nearby area, a different time, or check back later.
            </p>
            <Link
              href="/rides"
              className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold"
              style={{ background: "#0d5c2e", color: "#f0fdf4" }}
            >
              Change search
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {rides.map((ride) => (
              <Link key={ride.id} href={`/rides/${ride.id}`} className="block bg-card border border-border rounded-2xl p-4 hover:border-primary/40 transition">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-primary font-bold">{ride.driver.charAt(0)}</div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-sm">{ride.driver}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-medium">KYC</span>
                      </div>
                      <div className="text-xs text-foreground/60 mt-0.5">★ {ride.rating} · {ride.trips} trips</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">₦{ride.price.toLocaleString()}</div>
                    <div className="text-[11px] text-foreground/50">per seat</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm mb-2">
                  <span className="font-medium">{ride.from}</span>
                  <span className="text-foreground/40">→</span>
                  <span className="font-medium">{ride.to}</span>
                </div>
                <div className="flex justify-between text-xs text-foreground/60">
                  <span>Today · {ride.time} · {ride.seats} seats</span>
                  <span>{ride.distanceKm} km</span>
                </div>
                <div className="mt-2 pt-2 border-t border-border/60 text-xs text-foreground/50">{ride.car}</div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sm text-foreground/50">Loading…</div>}>
      <ResultsInner />
    </Suspense>
  );
}
