"use client";

import { useState } from "react";
import Link from "next/link";

const packages = [
  {
    id: "single",
    name: "Single Session",
    price: 180,
    per: "one-time",
    sessions: 1,
    badge: null,
    features: ["1 x 50-min session", "Choose any therapist", "Video, phone, or text", "Session notes & recordings"],
  },
  {
    id: "starter",
    name: "Starter Pack",
    price: 320,
    per: "4 sessions",
    sessions: 4,
    badge: "Most Popular",
    savings: "Save $400",
    features: ["4 x 50-min sessions", "Same therapist guaranteed", "Priority scheduling", "Mood journal access", "Session notes & summaries"],
  },
  {
    id: "committed",
    name: "Committed",
    price: 560,
    per: "8 sessions",
    sessions: 8,
    badge: "Best Value",
    savings: "Save $880",
    features: ["8 x 50-min sessions", "Dedicated therapist", "24hr message access between sessions", "Monthly progress report", "All Starter features"],
  },
];

const CARDS = [
  { last4: "4242", brand: "Visa", exp: "12/27" },
];

export default function BillingPage() {
  const [selected, setSelected] = useState("starter");
  const [step, setStep] = useState<"pick" | "pay" | "done">("pick");
  const [cardForm, setCardForm] = useState({ number: "", name: "", exp: "", cvc: "" });
  const [useExisting, setUseExisting] = useState(true);
  const [error, setError] = useState("");

  const pkg = packages.find((p) => p.id === selected)!;

  function setCard(k: keyof typeof cardForm, v: string) {
    setCardForm((p) => ({ ...p, [k]: v }));
    setError("");
  }

  function pay() {
    if (!useExisting) {
      if (!cardForm.number || !cardForm.name || !cardForm.exp || !cardForm.cvc) {
        setError("Please fill in all card details.");
        return;
      }
    }
    setStep("done");
  }

  if (step === "done") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-[#16a34a22] text-4xl mb-6">✅</div>
          <h1 className="text-2xl font-bold mb-2">Payment confirmed!</h1>
          <p className="text-[#a1a1aa] text-sm mb-2">
            You've purchased the <strong className="text-[#fafafa]">{pkg.name}</strong> — {pkg.sessions} session{pkg.sessions > 1 ? "s" : ""} added to your account.
          </p>
          <p className="text-xs text-[#71717a] mb-8">Receipt sent to your email. Sessions never expire.</p>
          <div className="flex flex-col gap-3">
            <Link href="/therapists" className="rounded-xl bg-[#f59e0b] py-3 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors">
              Book Your Session →
            </Link>
            <Link href="/appointments" className="rounded-xl border border-[#27272a] bg-[#18181b] py-3 text-sm font-medium text-[#a1a1aa] hover:border-[#3f3f46] transition-colors">
              My Appointments
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Plans & Billing</p>
        <h1 className="text-3xl font-bold">Choose a package</h1>
        <p className="text-sm text-[#71717a] mt-1">First session is always free. No subscription — pay only for what you use.</p>
      </div>

      {step === "pick" && (
        <>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {packages.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelected(p.id)}
                className={`rounded-2xl border p-5 text-left transition-all relative ${
                  selected === p.id ? "border-[#f59e0b] bg-[#f59e0b08]" : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]"
                }`}
              >
                {p.badge && (
                  <span className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold rounded-full px-3 py-1 ${
                    p.badge === "Best Value" ? "bg-[#8b5cf6] text-white" : "bg-[#f59e0b] text-black"
                  }`}>
                    {p.badge}
                  </span>
                )}
                <p className="font-semibold mb-1">{p.name}</p>
                <p className="text-2xl font-bold text-[#fafafa] mb-0.5">
                  ${p.price}
                </p>
                <p className="text-xs text-[#71717a] mb-1">{p.per}</p>
                {p.savings && <p className="text-xs text-[#4ade80] mb-3">{p.savings}</p>}
                {!p.savings && <div className="mb-3" />}
                <ul className="space-y-1.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-[#a1a1aa]">
                      <span className="text-[#f59e0b] mt-0.5 shrink-0">✓</span> {f}
                    </li>
                  ))}
                </ul>
                {selected === p.id && (
                  <div className="mt-4 h-0.5 w-full bg-[#f59e0b] rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep("pay")}
              className="rounded-xl bg-[#f59e0b] px-8 py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors"
            >
              Continue to Payment →
            </button>
          </div>
        </>
      )}

      {step === "pay" && (
        <div className="grid md:grid-cols-2 gap-8">
          {/* Order summary */}
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-6 h-fit">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717a] mb-4">Order Summary</p>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#a1a1aa]">{pkg.name}</span>
                <span>${pkg.price}</span>
              </div>
              <div className="flex justify-between text-[#71717a]">
                <span>Sessions included</span>
                <span>{pkg.sessions}</span>
              </div>
              {"savings" in pkg && pkg.savings && (
                <div className="flex justify-between text-[#4ade80]">
                  <span>Savings</span>
                  <span>{pkg.savings}</span>
                </div>
              )}
              <div className="border-t border-[#27272a] pt-3 flex justify-between font-semibold">
                <span>Total today</span>
                <span>${pkg.price}</span>
              </div>
            </div>
            <button onClick={() => setStep("pick")} className="mt-4 text-xs text-[#71717a] hover:text-[#a1a1aa]">
              ← Change package
            </button>
          </div>

          {/* Payment */}
          <div className="space-y-5">
            <p className="text-sm font-semibold">Payment method</p>

            {CARDS.length > 0 && (
              <div
                onClick={() => setUseExisting(true)}
                className={`flex items-center gap-4 rounded-xl border p-4 cursor-pointer transition-all ${
                  useExisting ? "border-[#f59e0b] bg-[#f59e0b08]" : "border-[#27272a] bg-[#18181b]"
                }`}
              >
                <div className="h-9 w-14 rounded-lg bg-[#27272a] flex items-center justify-center text-xs font-bold text-[#a1a1aa]">
                  VISA
                </div>
                <div>
                  <p className="text-sm font-medium">•••• {CARDS[0].last4}</p>
                  <p className="text-xs text-[#71717a]">Expires {CARDS[0].exp}</p>
                </div>
                {useExisting && <span className="ml-auto text-[#f59e0b]">✓</span>}
              </div>
            )}

            <button
              onClick={() => setUseExisting(false)}
              className={`w-full rounded-xl border p-4 text-sm text-left transition-all ${
                !useExisting ? "border-[#f59e0b] bg-[#f59e0b08]" : "border-[#27272a] bg-[#18181b]"
              }`}
            >
              + Add new card
            </button>

            {!useExisting && (
              <div className="space-y-3">
                <input
                  placeholder="Card number"
                  value={cardForm.number}
                  onChange={(e) => setCard("number", e.target.value)}
                  className="w-full rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
                />
                <input
                  placeholder="Cardholder name"
                  value={cardForm.name}
                  onChange={(e) => setCard("name", e.target.value)}
                  className="w-full rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="MM / YY"
                    value={cardForm.exp}
                    onChange={(e) => setCard("exp", e.target.value)}
                    className="rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
                  />
                  <input
                    placeholder="CVC"
                    value={cardForm.cvc}
                    onChange={(e) => setCard("cvc", e.target.value)}
                    className="rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            )}

            {error && <p className="text-xs text-[#f87171]">{error}</p>}

            <button
              onClick={pay}
              className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors"
            >
              Pay ${pkg.price} →
            </button>

            <p className="text-center text-xs text-[#52525b]">
              🔒 Secured by 256-bit SSL. Sessions never expire. Cancel anytime.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
