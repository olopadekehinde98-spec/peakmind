"use client";

import { useState, useEffect } from "react";

const REFERRAL_CODE = "PEAK-" + Math.random().toString(36).slice(2, 7).toUpperCase();

const referralHistory = [
  { name: "Jordan M.", date: "May 8, 2026", status: "signed_up", reward: "$30 credit" },
  { name: "Aisha T.", date: "May 2, 2026", status: "booked", reward: "$30 credit" },
  { name: "Chris N.", date: "Apr 28, 2026", status: "pending", reward: "Pending" },
];

export default function ReferralPage() {
  const [code] = useState(REFERRAL_CODE);
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const referralLink = `https://peakmind.app/signup?ref=${code}`;
  const earnedCredits = referralHistory.filter((r) => r.status !== "pending").length * 30;

  function copyCode() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function copyLink() {
    navigator.clipboard.writeText(referralLink);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  }

  function sendInvite(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Referral Program</p>
        <h1 className="text-3xl font-bold mb-2">Give a session. Get a session.</h1>
        <p className="text-sm text-[#a1a1aa]">
          Refer a founder or creator you care about. When they book their first paid session, you both get a free session credit — no strings.
        </p>
      </div>

      {/* How it works */}
      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {[
          { step: "1", title: "Share your link", body: "Send your unique referral link to a founder or creator friend." },
          { step: "2", title: "They sign up & book", body: "They create an account and complete their first paid session." },
          { step: "3", title: "You both get credit", body: "You get $30 off your next session. They get $30 off theirs." },
        ].map((h) => (
          <div key={h.step} className="rounded-xl border border-[#27272a] bg-[#18181b] p-4 text-center">
            <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#f59e0b22] text-[#f59e0b] text-sm font-bold mb-3">{h.step}</span>
            <p className="text-sm font-semibold mb-1">{h.title}</p>
            <p className="text-xs text-[#71717a] leading-relaxed">{h.body}</p>
          </div>
        ))}
      </div>

      {/* Credits earned */}
      <div className="rounded-2xl border border-[#f59e0b44] bg-[#f59e0b08] p-5 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#f59e0b] font-semibold uppercase tracking-widest mb-1">Your credit balance</p>
            <p className="text-3xl font-bold">${earnedCredits}</p>
            <p className="text-xs text-[#71717a] mt-0.5">{referralHistory.filter((r) => r.status !== "pending").length} successful referrals</p>
          </div>
          <div className="text-4xl">🎁</div>
        </div>
      </div>

      {/* Referral code */}
      <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5 mb-5">
        <p className="text-xs font-semibold text-[#71717a] uppercase tracking-widest mb-4">Your referral code</p>
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 rounded-xl bg-[#0d0d0f] border border-[#27272a] px-4 py-3 font-mono text-lg font-bold text-[#f59e0b] text-center tracking-widest">
            {code}
          </div>
          <button
            onClick={copyCode}
            className="rounded-xl border border-[#27272a] bg-[#27272a] px-4 py-3 text-sm font-medium text-[#fafafa] hover:bg-[#3f3f46] transition-colors shrink-0"
          >
            {copied ? "✓ Copied" : "Copy code"}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <input
            readOnly
            value={referralLink}
            className="flex-1 rounded-xl bg-[#0d0d0f] border border-[#27272a] px-4 py-2.5 text-xs text-[#71717a] font-mono"
          />
          <button
            onClick={copyLink}
            className="rounded-xl border border-[#27272a] px-4 py-2.5 text-xs font-medium text-[#fafafa] hover:bg-[#27272a] transition-colors shrink-0"
          >
            {linkCopied ? "✓ Copied" : "Copy link"}
          </button>
        </div>
      </div>

      {/* Send via email */}
      <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5 mb-8">
        <p className="text-xs font-semibold text-[#71717a] uppercase tracking-widest mb-4">Invite by email</p>
        {sent ? (
          <div className="rounded-xl border border-[#16a34a44] bg-[#16a34a11] px-4 py-3 text-sm text-[#4ade80]">
            ✓ Invite sent!
          </div>
        ) : (
          <form onSubmit={sendInvite} className="flex gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="friend@company.com"
              className="flex-1 rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm text-[#fafafa] placeholder-[#52525b] focus:border-[#f59e0b] focus:outline-none transition-colors"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#f59e0b] px-5 py-3 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors shrink-0"
            >
              Send Invite
            </button>
          </form>
        )}
      </div>

      {/* History */}
      <div>
        <p className="text-sm font-semibold mb-4">Referral history</p>
        <div className="space-y-2">
          {referralHistory.map((r, i) => (
            <div key={i} className="flex items-center gap-4 rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3">
              <div className="h-8 w-8 rounded-full bg-[#27272a] text-[#71717a] text-xs font-bold flex items-center justify-center shrink-0">
                {r.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{r.name}</p>
                <p className="text-xs text-[#52525b]">{r.date}</p>
              </div>
              <div className="text-right">
                <span className={`text-xs rounded-full px-2 py-0.5 ${
                  r.status === "booked" ? "bg-[#16a34a22] text-[#4ade80]"
                  : r.status === "signed_up" ? "bg-[#f59e0b22] text-[#f59e0b]"
                  : "bg-[#27272a] text-[#71717a]"
                }`}>
                  {r.status === "booked" ? "✓ Session booked" : r.status === "signed_up" ? "Signed up" : "Pending"}
                </span>
                <p className="text-xs text-[#52525b] mt-0.5">{r.reward}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
