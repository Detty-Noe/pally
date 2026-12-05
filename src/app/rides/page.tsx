"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
  date: string;
  seats: number;
  price: number;
  distanceKm: number;
  car: string;
  verified: boolean;
}

const MOCK_RIDES: Ride[] = [
  {
    id: "1",
    driver: "Tunde A.",
    rating: 4.9,
    trips: 128,
    from: "Lekki Phase 1",
    to: "Victoria Island",
    time: "06:15",
    date: "Today",
    seats: 3,
    price: 1500,
    distanceKm: 0.8,
    car: "Toyota Corolla • White",
    verified: true,
  },
  {
    id: "2",
    driver: "Amina K.",
    rating: 4.8,
    trips: 89,
    from: "Yaba",
    to: "Ikeja",
    time: "06:45",
    date: "Today",
    seats: 2,
    price: 1200,
    distanceKm: 1.4,
    car: "Honda Civic • Silver",
    verified: true,
  },
  {
    id: "3",
    driver: "Chidi O.",
    rating: 4.7,
    trips: 210,
    from: "Surulere",
    to: "Lekki",
    time: "05:50",
    date: "Today",
    seats: 3,
    price: 2000,
    distanceKm: 2.1,
    car: "Hyundai Elantra • Black",
    verified: true,
  },
  {
    id: "4",
    driver: "Funke B.",
    rating: 5.0,
    trips: 56,
    from: "Ikoyi",
    to: "Ajah",
    time: "07:00",
    date: "Today",
    seats: 1,
    price: 1800,
    distanceKm: 0.5,
    car: "Toyota Camry • Grey",
    verified: true,
  },
  {
    id: "5",
    driver: "Ibrahim M.",
    rating: 4.6,
    trips: 340,
    from: "Maryland",
    to: "Victoria Island",
    time: "06:30",
    date: "Today",
    seats: 4,
    price: 1000,
    distanceKm: 3.2,
    car: "Kia Rio • Red",
    verified: true,
  },
  {
    id: "6",
    driver: "Ngozi E.",
    rating: 4.9,
    trips: 77,
    from: "Gbagada",
    to: "Ikeja",
    time: "06:00",
    date: "Today",
    seats: 2,
    price: 1300,
    distanceKm: 1.9,
    car: "Toyota Corolla • Blue",
    verified: true,
  },
];

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "closest", label: "Closest" },
  { key: "rating", label: "Best Rated" },
  { key: "price", label: "Cheapest" },
  { key: "earliest", label: "Earliest" },
];

export default function RidesPage() {
  const [sort, setSort] = useState<SortKey>("closest");
  const [fromFilter, setFromFilter] = useState("");
  const [toFilter, setToFilter] = useState("");

  const sortedRides = useMemo(() => {
    let list = [...MOCK_RIDES];

    if (fromFilter.trim()) {
      list = list.filter((r) =>
        r.from.toLowerCase().includes(fromFilter.toLowerCase())
      );
    }
    if (toFilter.trim()) {
      list = list.filter((r) =>
        r.to.toLowerCase().includes(toFilter.toLowerCase())
      );
    }

    switch (sort) {
      case "closest":
        return list.sort((a, b) => a.distanceKm - b.distanceKm);
      case "rating":
        return list.sort((a, b) => b.rating - a.rating);
      case "price":
        return list.sort((a, b) => a.price - b.price);
      case "earliest":
        return list.sort((a, b) => a.time.localeCompare(b.time));
      default:
        return list;
    }
  }, [sort, fromFilter, toFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">P</span>
              </div>
              <span className="font-semibold">Pally</span>
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/wallet"
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted border border-border hover:bg-muted/80 transition"
            >
              Wallet
            </Link>
            <ThemeToggle />
            <Link
              href="/driver"
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted border border-border hover:bg-muted/80 transition"
            >
              Drive
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 pb-24">
        <div className="pt-5 pb-4">
          <h1 className="text-xl font-bold mb-1">Find a ride</h1>
          <p className="text-sm text-foreground/60 mb-4">
            Set your route once, then browse open carpools.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-foreground/60 mb-1 block">
                From
              </label>
              <input
                value={fromFilter}
                onChange={(e) => setFromFilter(e.target.value)}
                placeholder="e.g. Lekki, Yaba, Surulere"
                className="w-full h-11 px-3 rounded-xl bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground/60 mb-1 block">
                To
              </label>
              <input
                value={toFilter}
                onChange={(e) => setToFilter(e.target.value)}
                placeholder="e.g. VI, Ikeja, Ajah"
                className="w-full h-11 px-3 rounded-xl bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 -mx-1 px-1">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              onClick={() => setSort(opt.key)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                sort === opt.key
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-muted text-foreground/70 hover:bg-muted/80 border border-border"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-foreground/50 mb-3">
          {sortedRides.length} open ride{sortedRides.length !== 1 ? "s" : ""}
        </p>

        <div className="space-y-3">
          {sortedRides.map((ride) => (
            <Link
              key={ride.id}
              href={`/rides/${ride.id}`}
              className="block bg-card border border-border rounded-2xl p-4 hover:border-primary/40 hover:shadow-md transition-all active:scale-[0.99]"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-primary font-bold">
                    {ride.driver.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-sm">{ride.driver}</span>
                      {ride.verified && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-medium">
                          KYC
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-foreground/60 mt-0.5">
                      <span className="text-accent">★</span>
                      <span>{ride.rating}</span>
                      <span>·</span>
                      <span>{ride.trips} trips</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary">
                    ₦{ride.price.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-foreground/50">per seat</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm mb-2">
                <span className="font-medium">{ride.from}</span>
                <span className="text-foreground/40">→</span>
                <span className="font-medium">{ride.to}</span>
              </div>

              <div className="flex items-center justify-between text-xs text-foreground/60">
                <div className="flex items-center gap-3">
                  <span>
                    {ride.date} · {ride.time}
                  </span>
                  <span>
                    {ride.seats} seat{ride.seats > 1 ? "s" : ""} left
                  </span>
                </div>
                <span className="text-foreground/50">{ride.distanceKm} km away</span>
              </div>

              <div className="mt-2.5 pt-2.5 border-t border-border/60 text-xs text-foreground/50">
                {ride.car}
              </div>
            </Link>
          ))}

          {sortedRides.length === 0 && (
            <div className="text-center py-16 text-foreground/50">
              <p className="font-medium mb-1">No rides match your filters</p>
              <p className="text-sm">Try different locations or clear the search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
