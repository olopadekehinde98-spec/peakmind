"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Booking { id: string; therapistName: string; therapistPhoto: string; date: string; time: string; format: string; status: string; isFree: boolean }
interface JournalEntry { id: string; date: string; mood: number; note: string }

const MOOD_EMOJI: Record<number, string> = { 1: "😔", 2: "😕", 3: "😐", 4: "🙂", 5: "😄" };
const MOOD_LABEL: Record<number, string> = { 1: "Rough", 2: "Low", 3: "Okay", 4: "Good", 5: "Great" };
const MOOD_COLOR: Record<number, string> = { 1: "#f87171", 2: "#fb923c", 3: "#facc15", 4: "#a3e635", 5: "#4ade80" };

const SEED_BOOKINGS: Booking[] = [
  { id: "PM-INTRO1", therapistName: "Marcus Chen, LMFT", therapistPhoto: "MC", date: new Date(Date.now() - 14 * 86400000).toISOString(), time: "2:00 PM", format: "Video", status: "completed", isFree: true },
  { id: "PM-SESS01", therapistName: "Marcus Chen, LMFT", therapistPhoto: "MC", date: new Date(Date.now() - 7 * 86400000).toISOString(), time: "2:00 PM", format: "Video", status: "completed", isFree: false },
];
const SEED_JOURNAL: JournalEntry[] = [
  { id: "s1", date: new Date(Date.now() - 6 * 86400000).toISOString(), mood: 2, note: "Rough investor call." },
  { id: "s2", date: new Date(Date.now() - 5 * 86400000).toISOString(), mood: 3, note: "Slightly clearer after therapy." },
  { id: "s3", date: new Date(Date.now() - 4 * 86400000).toISOString(), mood: 3, note: "Just getting through the day." },
  { id: "s4", date: new Date(Date.now() - 3 * 86400000).toISOString(), mood: 4, note: "Shipped a big feature." },
  { id: "s5", date: new Date(Date.now() - 2 * 86400000).toISOString(), mood: 4, note: "Good sleep for once." },
  { id: "s6", date: new Date(Date.now() - 1 * 86400000).toISOString(), mood: 5, note: "Big partnership win." },
];

function MiniBar({ entries }: { entries: JournalEntry[] }) {
  const last7 = [...SEED_JOURNAL, ...entries].slice(-7);
  return (
    <div className="h-10 flex items-end gap-1">
      {Array.from({ length: 7 }, (_, i) => {
        const e = last7[i];
        return (
          <div key={i} className="flex-1 rounded-t-sm" style={{
            height: e ? `${(e.mood / 5) * 100}%` : "10%",
            backgroundColor: e ? MOOD_COLOR[e.mood] : "#27272a",
            minHeight: 2,
          }} />
        );
      })}
    </div>
  );
}

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>(SEED_BOOKINGS);
  const [journal, setJournal] = useState<JournalEntry[]>(SEED_JOURNAL);
  const [sessionsLeft, setSessionsLeft] = useState(4);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("pm_user") || "null");
      if (u) setUser(u);
      const saved: Booking[] = JSON.parse(localStorage.getItem("pm_bookings") || "[]");
      setBookings([...saved, ...SEED_BOOKINGS]);
      const j: JournalEntry[] = JSON.parse(localStorage.getItem("pm_journal") || "[]");
      setJournal([...SEED_JOURNAL, ...j]);
    } catch {}
  }, []);

  const upcoming = bookings.filter((b) => b.status === "upcoming");
  const completedCount = bookings.filter((b) => b.status === "completed").length;
  const lastMood = journal.at(-1);
  const avgMood = journal.length ? (journal.reduce((s, e) => s + e.mood, 0) / journal.length).toFixed(1) : "—";

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Greeting */}
      <div className="mb-8">
        <p className="text-xs text-[#52525b] mb-1">{today}</p>
        <h1 className="text-3xl font-bold">
          Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋
        </h1>
        <p className="text-sm text-[#71717a] mt-1">Here's where things stand today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Sessions completed", val: completedCount.toString(), sub: "total", link: "/appointments" },
          { label: "Sessions remaining", val: sessionsLeft.toString(), sub: "in your plan", link: "/billing" },
          { label: "Journal entries", val: journal.length.toString(), sub: "all time", link: "/journal" },
          { label: "Avg mood (7d)", val: avgMood, sub: "out of 5", link: "/journal" },
        ].map((s) => (
          <Link key={s.label} href={s.link} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-4 hover:border-[#3f3f46] transition-colors">
            <p className="text-2xl font-bold text-[#f59e0b]">{s.val}</p>
            <p className="text-xs text-[#fafafa] mt-0.5 font-medium">{s.label}</p>
            <p className="text-[10px] text-[#52525b]">{s.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {/* Upcoming session */}
        <div className="md:col-span-2 space-y-5">
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold">Next session</p>
              <Link href="/appointments" className="text-xs text-[#f59e0b] hover:text-[#fbbf24]">View all →</Link>
            </div>
            {upcoming.length > 0 ? (
              upcoming.slice(0, 1).map((b) => (
                <div key={b.id} className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[#f59e0b22] text-[#f59e0b] font-bold text-sm flex items-center justify-center">
                    {b.therapistPhoto}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{b.therapistName}</p>
                    <p className="text-xs text-[#71717a]">
                      {new Date(b.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} · {b.time} · {b.format}
                    </p>
                  </div>
                  <Link href={`/therapists/${b.id}`} className="ml-auto rounded-xl bg-[#f59e0b] px-4 py-2 text-xs font-semibold text-black hover:bg-[#fbbf24]">
                    Join →
                  </Link>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-sm text-[#71717a] mb-3">No upcoming sessions</p>
                <Link href="/therapists" className="rounded-xl bg-[#f59e0b] px-5 py-2 text-xs font-semibold text-black hover:bg-[#fbbf24]">
                  Book a Session
                </Link>
              </div>
            )}
          </div>

          {/* Today's mood prompt */}
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold">Mood today</p>
              <Link href="/journal" className="text-xs text-[#f59e0b] hover:text-[#fbbf24]">Open journal →</Link>
            </div>
            <div className="flex justify-between gap-2 mb-4">
              {[1,2,3,4,5].map((m) => (
                <Link key={m} href="/journal" className="flex-1 flex flex-col items-center gap-1 rounded-xl border border-[#27272a] bg-[#0d0d0f] py-3 hover:border-[#f59e0b33] transition-colors">
                  <span className="text-xl">{MOOD_EMOJI[m]}</span>
                  <span className="text-[9px] text-[#52525b]">{MOOD_LABEL[m]}</span>
                </Link>
              ))}
            </div>
            <MiniBar entries={journal} />
            <p className="text-[10px] text-[#52525b] mt-2">Last 7 days</p>
          </div>

          {/* Recent journal */}
          {lastMood && (
            <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold">Latest journal entry</p>
                <Link href="/journal" className="text-xs text-[#f59e0b]">History →</Link>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{MOOD_EMOJI[lastMood.mood]}</span>
                <div>
                  <p className="text-xs text-[#71717a]">
                    {new Date(lastMood.date).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
                    {" · "}<span style={{ color: MOOD_COLOR[lastMood.mood] }}>{MOOD_LABEL[lastMood.mood]}</span>
                  </p>
                  {lastMood.note && <p className="text-sm text-[#d4d4d8] mt-1 leading-relaxed">{lastMood.note}</p>}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Quick actions */}
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <p className="text-sm font-semibold mb-4">Quick actions</p>
            <div className="space-y-2">
              {[
                { label: "📅 Book a session", href: "/therapists" },
                { label: "📓 Log my mood", href: "/journal" },
                { label: "💬 Message therapist", href: "/messages/marcus-chen" },
                { label: "👥 Community feed", href: "/community" },
                { label: "📚 Read an article", href: "/resources" },
                { label: "🎁 Refer a friend", href: "/referral" },
              ].map((a) => (
                <Link key={a.href} href={a.href} className="flex items-center gap-3 rounded-xl border border-[#27272a] bg-[#0d0d0f] px-3 py-2.5 text-xs text-[#a1a1aa] hover:border-[#3f3f46] hover:text-[#fafafa] transition-all">
                  {a.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Sessions remaining */}
          <div className="rounded-2xl border border-[#f59e0b33] bg-[#f59e0b08] p-5">
            <p className="text-xs font-semibold text-[#f59e0b] mb-1">Plan: Starter Pack</p>
            <div className="flex gap-1 my-3">
              {[1,2,3,4].map((i) => (
                <div key={i} className={`flex-1 h-2 rounded-full ${i <= sessionsLeft ? "bg-[#f59e0b]" : "bg-[#27272a]"}`} />
              ))}
            </div>
            <p className="text-xs text-[#a1a1aa]">{sessionsLeft} of 4 sessions remaining</p>
            <Link href="/billing" className="mt-3 block text-xs text-[#f59e0b] hover:text-[#fbbf24]">
              Buy more sessions →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
