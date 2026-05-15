"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const roles = [
  { value: "founder", label: "Founder / Co-founder", emoji: "🚀" },
  { value: "creator", label: "Content Creator", emoji: "🎥" },
  { value: "executive", label: "Exec / Senior Leader", emoji: "💼" },
  { value: "freelancer", label: "Freelancer / Solopreneur", emoji: "⚡" },
];

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<"account" | "profile">("account");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });
  const [error, setError] = useState("");

  function set(key: keyof typeof form, val: string) {
    setForm((p) => ({ ...p, [key]: val }));
    setError("");
  }

  function submitAccount(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setStep("profile");
  }

  function submitProfile() {
    if (!form.role) { setError("Please select your role."); return; }
    try {
      localStorage.setItem("pm_user", JSON.stringify({ name: form.name, email: form.email, role: form.role }));
    } catch {}
    router.push("/onboarding");
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Peak<span className="text-[#f59e0b]">Mind</span>
          </Link>
          <h1 className="text-2xl font-bold mt-6 mb-1">Create your account</h1>
          <p className="text-sm text-[#71717a]">Private by design. No one in your network will know.</p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {["account", "profile"].map((s, i) => (
            <div key={s} className={`flex-1 h-1 rounded-full transition-colors ${step === s || (s === "account") ? "bg-[#f59e0b]" : "bg-[#27272a]"} ${s === "profile" && step === "account" ? "bg-[#27272a]" : ""}`} />
          ))}
        </div>

        {step === "account" && (
          <form onSubmit={submitAccount} className="space-y-4">
            <div>
              <label className="block text-xs text-[#71717a] mb-1.5">Full name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Alex Johnson"
                className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-[#71717a] mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-[#71717a] mb-1.5">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                placeholder="Min. 8 characters"
                className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
              />
            </div>

            {error && <p className="text-xs text-[#f87171]">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors"
            >
              Continue →
            </button>

            <p className="text-center text-xs text-[#52525b]">
              Already have an account?{" "}
              <Link href="/login" className="text-[#f59e0b] hover:text-[#fbbf24]">Log in</Link>
            </p>
          </form>
        )}

        {step === "profile" && (
          <div className="space-y-4">
            <p className="text-sm font-semibold mb-4">What best describes you?</p>
            <div className="space-y-2">
              {roles.map((r) => (
                <button
                  key={r.value}
                  onClick={() => set("role", r.value)}
                  className={`w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                    form.role === r.value
                      ? "border-[#f59e0b] bg-[#f59e0b12]"
                      : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]"
                  }`}
                >
                  <span className="text-xl">{r.emoji}</span>
                  <span className={`text-sm font-medium ${form.role === r.value ? "text-[#fbbf24]" : ""}`}>
                    {r.label}
                  </span>
                  {form.role === r.value && <span className="ml-auto text-[#f59e0b]">✓</span>}
                </button>
              ))}
            </div>

            {error && <p className="text-xs text-[#f87171]">{error}</p>}

            <button
              onClick={submitProfile}
              className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors"
            >
              Create Account & Get Matched →
            </button>

            <button onClick={() => setStep("account")} className="w-full text-xs text-[#71717a] hover:text-[#a1a1aa]">
              ← Back
            </button>
          </div>
        )}

        <p className="text-center text-xs text-[#3f3f46] mt-8">
          By signing up you agree to our{" "}
          <a href="#" className="text-[#52525b] hover:text-[#71717a]">Terms</a> &{" "}
          <a href="#" className="text-[#52525b] hover:text-[#71717a]">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
