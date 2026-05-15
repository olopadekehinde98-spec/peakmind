"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function set(key: keyof typeof form, val: string) {
    setForm((p) => ({ ...p, [key]: val }));
    setError("");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    try {
      const user = JSON.parse(localStorage.getItem("pm_user") || "null");
      if (!user || user.email !== form.email) {
        setError("No account found with that email.");
        return;
      }
    } catch {}
    router.push("/appointments");
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Peak<span className="text-[#f59e0b]">Mind</span>
          </Link>
          <h1 className="text-2xl font-bold mt-6 mb-1">Welcome back</h1>
          <p className="text-sm text-[#71717a]">Your sessions and progress are waiting.</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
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
            <div className="flex justify-between mb-1.5">
              <label className="text-xs text-[#71717a]">Password</label>
              <a href="#" className="text-xs text-[#f59e0b] hover:text-[#fbbf24]">Forgot password?</a>
            </div>
            <input
              type="password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              placeholder="Your password"
              className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
            />
          </div>

          {error && <p className="text-xs text-[#f87171]">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors"
          >
            Log In →
          </button>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-[#27272a]" />
            <span className="text-xs text-[#3f3f46]">or</span>
            <div className="flex-1 h-px bg-[#27272a]" />
          </div>

          <Link
            href="/signup"
            className="block w-full rounded-xl border border-[#27272a] bg-[#18181b] py-3.5 text-sm font-semibold text-center text-[#fafafa] hover:border-[#3f3f46] transition-colors"
          >
            Create a new account
          </Link>
        </form>
      </div>
    </div>
  );
}
