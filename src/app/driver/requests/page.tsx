"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

interface Request {
  id: string;
  rider: string;
  from: string;
  to: string;
  time: string;
  seats: number;
  price: number;
  note?: string;
  status: "pending" | "accepted" | "awaiting_payment" | "confirmed" | "declined";
}

const INITIAL_REQUESTS: Request[] = [
  {
    id: "r1",
    rider: "Chioma O.",
    from: "Lekki Phase 1",
    to: "Victoria Island",
    time: "06:15",
    seats: 1,
    price: 1500,
    note: "I'll be at the Chevron gate.",
    status: "pending",
  },
  {
    id: "r2",
    rider: "Emeka N.",
    from: "Lekki Phase 1",
    to: "Victoria Island",
    time: "06:15",
    seats: 1,
    price: 1500,
    status: "pending",
  },
];

export default function DriverRequestsPage() {
  const [requests, setRequests] = useState<Request[]>(INITIAL_REQUESTS);

  const updateStatus = (id: string, status: Request["status"]) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const pending = requests.filter((r) => r.status === "pending");
  const others = requests.filter((r) => r.status !== "pending");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-20 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/driver"
              className="text-sm text-foreground/60 hover:text-foreground"
            >
              ← Back
            </Link>
            <span className="font-semibold">Seat Requests</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6">
        {pending.length === 0 && others.length === 0 && (
          <div className="text-center py-16 text-foreground/50">
            <p className="font-medium">No requests yet</p>
            <p className="text-sm mt-1">When riders request seats, they'll appear here.</p>
          </div>
        )}

        {pending.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-medium text-foreground/60 mb-3">
              Waiting for your response ({pending.length})
            </h2>
            <div className="space-y-3">
              {pending.map((req) => (
                <div
                  key={req.id}
                  className="bg-card border border-border rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-primary font-bold">
                        {req.rider.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{req.rider}</p>
                        <p className="text-xs text-foreground/50">
                          {req.seats} seat · ₦{req.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/15 text-accent font-medium">
                      New
                    </span>
                  </div>

                  <p className="text-sm mb-1">
                    {req.from} → {req.to}
                  </p>
                  <p className="text-xs text-foreground/50 mb-3">Today · {req.time}</p>

                  {req.note && (
                    <p className="text-xs bg-muted rounded-lg px-3 py-2 mb-4 text-foreground/70">
                      "{req.note}"
                    </p>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(req.id, "declined")}
                      className="flex-1 h-10 rounded-xl border border-border text-sm font-medium hover:bg-muted transition"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => updateStatus(req.id, "awaiting_payment")}
                      className="flex-1 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-semibold shadow-md shadow-primary/20"
                    >
                      Accept
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {others.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-foreground/60 mb-3">Recent</h2>
            <div className="space-y-3">
              {others.map((req) => (
                <div
                  key={req.id}
                  className="bg-card border border-border rounded-2xl p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground/60 font-bold text-sm">
                        {req.rider.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{req.rider}</p>
                        <p className="text-xs text-foreground/50">
                          {req.from} → {req.to}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        req.status === "confirmed"
                          ? "bg-primary/15 text-primary"
                          : req.status === "awaiting_payment"
                          ? "bg-accent/15 text-accent"
                          : "bg-muted text-foreground/50"
                      }`}
                    >
                      {req.status === "confirmed"
                        ? "Confirmed"
                        : req.status === "awaiting_payment"
                        ? "Awaiting payment"
                        : "Declined"}
                    </span>
                  </div>

                  {req.status === "awaiting_payment" && (
                    <div className="mt-3">
                      <p className="text-xs text-foreground/50 mb-2">
                        Rider has 15–30 mins to pay and lock the seat.
                      </p>
                      <button
                        onClick={() => updateStatus(req.id, "confirmed")}
                        className="text-xs font-medium text-primary underline"
                      >
                        Simulate rider paid →
                      </button>
                    </div>
                  )}

                  {req.status === "confirmed" && (
                    <div className="mt-3 flex gap-2">
                      <Link
                        href={`/chat/${req.id}`}
                        className="flex-1 h-9 rounded-lg bg-primary/10 text-primary text-xs font-medium flex items-center justify-center"
                      >
                        Open Chat
                      </Link>
                      <Link
                        href={`/ride/${req.id}`}
                        className="flex-1 h-9 rounded-lg border border-border text-xs font-medium flex items-center justify-center"
                      >
                        Ride Status
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
