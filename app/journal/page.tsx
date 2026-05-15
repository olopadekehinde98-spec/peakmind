"use client";

import { useState, useEffect } from "react";

interface Entry {
  id: string;
  date: string;
  mood: number;
  note: string;
  tags: string[];
}

const MOODS = [
  { val: 1, label: "Rough",     emoji: "😔", color: "#f87171" },
  { val: 2, label: "Low",       emoji: "😕", color: "#fb923c" },
  { val: 3, label: "Okay",      emoji: "😐", color: "#facc15" },
  { val: 4, label: "Good",      emoji: "🙂", color: "#a3e635" },
  { val: 5, label: "Great",     emoji: "😄", color: "#4ade80" },
];

const QUICK_TAGS = [
  "Burnout", "Anxiety", "Focused", "Overwhelmed",
  "Motivated", "Isolated", "Grateful", "Stressed",
  "Productive", "Rested",
];

const SEED_ENTRIES: Entry[] = [
  { id: "s1", date: new Date(Date.now() - 6 * 86400000).toISOString(), mood: 2, note: "Had a rough investor call. Feeling like everything is behind schedule.", tags: ["Anxiety", "Stressed"] },
  { id: "s2", date: new Date(Date.now() - 5 * 86400000).toISOString(), mood: 3, note: "Therapy session helped. Still tired but slightly clearer.", tags: ["Burnout"] },
  { id: "s3", date: new Date(Date.now() - 4 * 86400000).toISOString(), mood: 3, note: "Just getting through the day.", tags: ["Overwhelmed"] },
  { id: "s4", date: new Date(Date.now() - 3 * 86400000).toISOString(), mood: 4, note: "Shipped a big feature. Team morale is up. Actually smiled today.", tags: ["Motivated", "Productive"] },
  { id: "s5", date: new Date(Date.now() - 2 * 86400000).toISOString(), mood: 4, note: "Good sleep for once. Starting to feel like myself again.", tags: ["Rested", "Grateful"] },
  { id: "s6", date: new Date(Date.now() - 1 * 86400000).toISOString(), mood: 5, note: "Big win — partnership deal closed. Remembered why I started.", tags: ["Motivated", "Grateful"] },
];

function moodColor(val: number) {
  return MOODS.find((m) => m.val === val)?.color ?? "#71717a";
}
function moodEmoji(val: number) {
  return MOODS.find((m) => m.val === val)?.emoji ?? "•";
}
function moodLabel(val: number) {
  return MOODS.find((m) => m.val === val)?.label ?? "";
}

function MiniChart({ entries }: { entries: Entry[] }) {
  const last7 = [...entries].slice(-7);
  const max = 5;
  const barW = 100 / 7;

  return (
    <div className="h-20 flex items-end gap-1 px-1">
      {Array.from({ length: 7 }, (_, i) => {
        const entry = last7[i];
        const height = entry ? (entry.mood / max) * 100 : 0;
        const color = entry ? moodColor(entry.mood) : "#27272a";
        const d = entry
          ? new Date(entry.date).toLocaleDateString("en-US", { weekday: "short" })
          : ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i];
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="flex-1 flex items-end w-full">
              <div
                className="w-full rounded-t-md transition-all"
                style={{ height: `${height}%`, backgroundColor: color, minHeight: entry ? 4 : 0 }}
              />
            </div>
            <span className="text-[9px] text-[#52525b]">{d}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function JournalPage() {
  const [entries, setEntries] = useState<Entry[]>(SEED_ENTRIES);
  const [mood, setMood] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [view, setView] = useState<"log" | "history">("log");

  useEffect(() => {
    try {
      const stored: Entry[] = JSON.parse(localStorage.getItem("pm_journal") || "[]");
      if (stored.length) setEntries([...SEED_ENTRIES, ...stored]);
    } catch {}
  }, []);

  function toggleTag(t: string) {
    setTags((p) => p.includes(t) ? p.filter((x) => x !== t) : [...p, t]);
  }

  function saveEntry() {
    if (!mood) return;
    const entry: Entry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      mood,
      note: note.trim(),
      tags,
    };
    const updated = [...entries, entry];
    setEntries(updated);
    try {
      const stored: Entry[] = JSON.parse(localStorage.getItem("pm_journal") || "[]");
      localStorage.setItem("pm_journal", JSON.stringify([...stored, entry]));
    } catch {}
    setSaved(true);
    setMood(null); setNote(""); setTags([]);
    setTimeout(() => setSaved(false), 3000);
  }

  const avg = entries.length
    ? (entries.reduce((s, e) => s + e.mood, 0) / entries.length).toFixed(1)
    : "—";

  const todayLogged = entries.some(
    (e) => new Date(e.date).toDateString() === new Date().toDateString()
  );

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Private Journal</p>
        <h1 className="text-3xl font-bold">Mood & Progress</h1>
        <p className="text-sm text-[#71717a] mt-1">Only you can see this. Your therapist can see trends if you choose to share.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Entries", val: entries.length.toString() },
          { label: "7-day avg", val: avg },
          { label: "Streak", val: `${entries.length >= 3 ? "3" : entries.length}d` },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-[#27272a] bg-[#18181b] p-3 text-center">
            <p className="text-xl font-bold text-[#f59e0b]">{s.val}</p>
            <p className="text-xs text-[#71717a]">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Mini chart */}
      <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5 mb-6">
        <p className="text-xs font-semibold text-[#71717a] mb-3">Last 7 days</p>
        <MiniChart entries={entries} />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#27272a] mb-6">
        {(["log", "history"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setView(t)}
            className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              view === t ? "border-[#f59e0b] text-[#fbbf24]" : "border-transparent text-[#71717a] hover:text-[#a1a1aa]"
            }`}
          >
            {t === "log" ? "Log Today" : "History"}
          </button>
        ))}
      </div>

      {/* Log today */}
      {view === "log" && (
        <div className="space-y-6">
          {saved && (
            <div className="rounded-xl border border-[#16a34a44] bg-[#16a34a11] px-4 py-3 text-sm text-[#4ade80]">
              ✓ Entry saved for today.
            </div>
          )}
          {todayLogged && !saved && (
            <div className="rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-[#71717a]">
              You've already logged today. You can log again to update your mood.
            </div>
          )}

          <div>
            <p className="text-sm font-semibold mb-3">How are you feeling right now?</p>
            <div className="flex gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.val}
                  onClick={() => setMood(m.val)}
                  className={`flex-1 flex flex-col items-center gap-1 rounded-xl border py-3 transition-all ${
                    mood === m.val
                      ? "border-[#f59e0b] bg-[#f59e0b12]"
                      : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]"
                  }`}
                >
                  <span className="text-xl">{m.emoji}</span>
                  <span className={`text-[10px] ${mood === m.val ? "text-[#fbbf24]" : "text-[#71717a]"}`}>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">What's on your mind? <span className="text-[#52525b] font-normal">(optional)</span></p>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What happened today? What's weighing on you? What went well?"
              rows={4}
              className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-[#fafafa] placeholder-[#52525b] resize-none focus:border-[#f59e0b] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <p className="text-sm font-semibold mb-3">Tag what's present <span className="text-[#52525b] font-normal">(optional)</span></p>
            <div className="flex flex-wrap gap-2">
              {QUICK_TAGS.map((t) => (
                <button
                  key={t}
                  onClick={() => toggleTag(t)}
                  className={`rounded-full px-3 py-1 text-xs transition-all ${
                    tags.includes(t)
                      ? "bg-[#f59e0b] text-black"
                      : "border border-[#27272a] bg-[#18181b] text-[#a1a1aa] hover:border-[#3f3f46]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={saveEntry}
            disabled={!mood}
            className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-black hover:bg-[#fbbf24] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Save Entry
          </button>
        </div>
      )}

      {/* History */}
      {view === "history" && (
        <div className="space-y-3">
          {[...entries].reverse().map((e) => (
            <div key={e.id} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">{moodEmoji(e.mood)}</span>
                <div>
                  <p className="text-sm font-semibold" style={{ color: moodColor(e.mood) }}>
                    {moodLabel(e.mood)}
                  </p>
                  <p className="text-xs text-[#52525b]">
                    {new Date(e.date).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
                  </p>
                </div>
                {e.tags.length > 0 && (
                  <div className="ml-auto flex flex-wrap gap-1 justify-end">
                    {e.tags.map((t) => (
                      <span key={t} className="text-[10px] border border-[#27272a] text-[#71717a] rounded-full px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                )}
              </div>
              {e.note && <p className="text-xs text-[#a1a1aa] leading-relaxed">{e.note}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
