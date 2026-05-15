"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface UserProfile { name: string; email: string; role: string; timezone: string; phone: string }

const ROLES = ["Founder / Co-founder", "Content Creator", "Exec / Senior Leader", "Freelancer / Solopreneur", "Other"];
const TIMEZONES = ["EST (UTC-5)", "CST (UTC-6)", "MST (UTC-7)", "PST (UTC-8)", "GMT (UTC+0)", "CET (UTC+1)", "WAT (UTC+1)", "EAT (UTC+3)", "IST (UTC+5:30)", "AEST (UTC+10)"];

export default function SettingsPage() {
  const [tab, setTab] = useState<"profile" | "reminders" | "privacy" | "account">("profile");
  const [profile, setProfile] = useState<UserProfile>({ name: "", email: "", role: "Founder / Co-founder", timezone: "EST (UTC-5)", phone: "" });
  const [saved, setSaved] = useState(false);

  const [reminders, setReminders] = useState({
    session24h: true,
    session30m: true,
    journalDaily: false,
    communityDigest: true,
    newResources: false,
    sessionSummary: true,
  });

  const [privacy, setPrivacy] = useState({
    shareProgressWithTherapist: true,
    anonymousInCommunity: true,
    dataForResearch: false,
    marketingEmails: false,
  });

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("pm_user") || "{}");
      if (u.name) setProfile((p) => ({ ...p, ...u }));
      const r = JSON.parse(localStorage.getItem("pm_reminders") || "null");
      if (r) setReminders(r);
      const pr = JSON.parse(localStorage.getItem("pm_privacy") || "null");
      if (pr) setPrivacy(pr);
    } catch {}
  }, []);

  function setP(k: keyof UserProfile, v: string) {
    setProfile((p) => ({ ...p, [k]: v }));
  }

  function saveProfile() {
    try { localStorage.setItem("pm_user", JSON.stringify(profile)); } catch {}
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function toggleReminder(k: keyof typeof reminders) {
    const updated = { ...reminders, [k]: !reminders[k] };
    setReminders(updated);
    try { localStorage.setItem("pm_reminders", JSON.stringify(updated)); } catch {}
  }

  function togglePrivacy(k: keyof typeof privacy) {
    const updated = { ...privacy, [k]: !privacy[k] };
    setPrivacy(updated);
    try { localStorage.setItem("pm_privacy", JSON.stringify(updated)); } catch {}
  }

  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "reminders", label: "Reminders" },
    { id: "privacy", label: "Privacy" },
    { id: "account", label: "Account" },
  ] as const;

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Settings</p>
        <h1 className="text-3xl font-bold">Your Settings</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#27272a] mb-8">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === t.id ? "border-[#f59e0b] text-[#fbbf24]" : "border-transparent text-[#71717a] hover:text-[#a1a1aa]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Profile */}
      {tab === "profile" && (
        <div className="space-y-5">
          {saved && (
            <div className="rounded-xl border border-[#16a34a44] bg-[#16a34a11] px-4 py-3 text-sm text-[#4ade80]">✓ Profile saved.</div>
          )}
          <div className="flex items-center gap-4 mb-2">
            <div className="h-16 w-16 rounded-2xl bg-[#f59e0b22] text-[#f59e0b] text-xl font-bold flex items-center justify-center">
              {profile.name ? profile.name.split(" ").map((n) => n[0]).join("").slice(0, 2) : "?"}
            </div>
            <div>
              <p className="text-sm font-semibold">{profile.name || "Your Name"}</p>
              <p className="text-xs text-[#71717a]">{profile.email || "your@email.com"}</p>
            </div>
          </div>

          {([
            { label: "Full name", key: "name", type: "text", placeholder: "Alex Johnson" },
            { label: "Email address", key: "email", type: "email", placeholder: "alex@company.com" },
            { label: "Phone (for SMS reminders)", key: "phone", type: "tel", placeholder: "+1 (555) 000-0000" },
          ] as const).map((f) => (
            <div key={f.key}>
              <label className="block text-xs text-[#71717a] mb-1.5">{f.label}</label>
              <input
                type={f.type}
                value={profile[f.key]}
                onChange={(e) => setP(f.key, e.target.value)}
                placeholder={f.placeholder}
                className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
              />
            </div>
          ))}

          <div>
            <label className="block text-xs text-[#71717a] mb-1.5">Role</label>
            <select
              value={profile.role}
              onChange={(e) => setP("role", e.target.value)}
              className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
            >
              {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-[#71717a] mb-1.5">Timezone</label>
            <select
              value={profile.timezone}
              onChange={(e) => setP("timezone", e.target.value)}
              className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors"
            >
              {TIMEZONES.map((z) => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>

          <button onClick={saveProfile} className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors">
            Save Profile
          </button>
        </div>
      )}

      {/* Reminders */}
      {tab === "reminders" && (
        <div className="space-y-3">
          <p className="text-xs text-[#71717a] mb-5">Control exactly when and how PeakMind contacts you.</p>

          {([
            { key: "session24h", label: "Session reminder — 24 hours before", sub: "Email + SMS" },
            { key: "session30m", label: "Session reminder — 30 minutes before", sub: "Email + SMS" },
            { key: "journalDaily", label: "Daily mood check-in prompt", sub: "9:00 AM in your timezone" },
            { key: "sessionSummary", label: "Post-session summary email", sub: "Sent after each completed session" },
            { key: "communityDigest", label: "Community digest", sub: "Weekly roundup of top posts" },
            { key: "newResources", label: "New articles & resources", sub: "When new guides are published" },
          ] as { key: keyof typeof reminders; label: string; sub: string }[]).map((r) => (
            <div key={r.key} className="flex items-center justify-between rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-4">
              <div>
                <p className="text-sm font-medium">{r.label}</p>
                <p className="text-xs text-[#71717a]">{r.sub}</p>
              </div>
              <button
                onClick={() => toggleReminder(r.key)}
                className={`relative w-11 h-6 rounded-full transition-colors ${reminders[r.key] ? "bg-[#f59e0b]" : "bg-[#27272a]"}`}
              >
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${reminders[r.key] ? "left-6" : "left-1"}`} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Privacy */}
      {tab === "privacy" && (
        <div className="space-y-3">
          <p className="text-xs text-[#71717a] mb-5">Your data belongs to you. Here's what you control.</p>

          {([
            { key: "shareProgressWithTherapist", label: "Share mood journal with therapist", sub: "Let your therapist see mood trends before sessions" },
            { key: "anonymousInCommunity", label: "Stay anonymous in community", sub: "Your name and photo are never shown to other members" },
            { key: "dataForResearch", label: "Contribute anonymised data for mental health research", sub: "Fully anonymised. No identifying information ever shared." },
            { key: "marketingEmails", label: "Marketing & promotional emails", sub: "News, offers, and platform updates" },
          ] as { key: keyof typeof privacy; label: string; sub: string }[]).map((p) => (
            <div key={p.key} className="flex items-center justify-between rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-4">
              <div className="flex-1 mr-4">
                <p className="text-sm font-medium">{p.label}</p>
                <p className="text-xs text-[#71717a]">{p.sub}</p>
              </div>
              <button
                onClick={() => togglePrivacy(p.key)}
                className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${privacy[p.key] ? "bg-[#f59e0b]" : "bg-[#27272a]"}`}
              >
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${privacy[p.key] ? "left-6" : "left-1"}`} />
              </button>
            </div>
          ))}

          <div className="rounded-xl border border-[#27272a] bg-[#18181b] p-4 mt-4">
            <p className="text-sm font-semibold mb-1">Download your data</p>
            <p className="text-xs text-[#71717a] mb-3">Export all your sessions, notes, and journal entries as a PDF.</p>
            <button className="rounded-xl border border-[#27272a] px-4 py-2 text-xs font-medium text-[#a1a1aa] hover:border-[#3f3f46] transition-colors">
              Request data export
            </button>
          </div>
        </div>
      )}

      {/* Account */}
      {tab === "account" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <p className="text-sm font-semibold mb-4">Password</p>
            <div className="space-y-3">
              <input type="password" placeholder="Current password" className="w-full rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors" />
              <input type="password" placeholder="New password" className="w-full rounded-xl border border-[#27272a] bg-[#0d0d0f] px-4 py-3 text-sm focus:border-[#f59e0b] focus:outline-none transition-colors" />
              <button className="rounded-xl bg-[#27272a] px-5 py-2.5 text-sm font-medium text-[#fafafa] hover:bg-[#3f3f46] transition-colors">
                Update password
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <p className="text-sm font-semibold mb-1">Billing & plan</p>
            <p className="text-xs text-[#71717a] mb-3">Starter Pack · 4 sessions · $320</p>
            <Link href="/billing" className="text-xs text-[#f59e0b] hover:text-[#fbbf24]">Manage billing →</Link>
          </div>

          <div className="rounded-2xl border border-[#7f1d1d33] bg-[#7f1d1d11] p-5">
            <p className="text-sm font-semibold text-[#f87171] mb-1">Danger zone</p>
            <p className="text-xs text-[#71717a] mb-4">These actions are permanent and cannot be undone.</p>
            <div className="flex flex-col gap-2">
              <button className="rounded-xl border border-[#7f1d1d44] text-[#f87171] px-4 py-2.5 text-xs font-medium hover:bg-[#7f1d1d22] transition-colors text-left">
                Pause my account
              </button>
              <button className="rounded-xl border border-[#7f1d1d44] text-[#f87171] px-4 py-2.5 text-xs font-medium hover:bg-[#7f1d1d22] transition-colors text-left">
                Delete my account and all data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
