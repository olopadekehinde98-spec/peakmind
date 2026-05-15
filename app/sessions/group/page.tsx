"use client";

import { useState } from "react";

const upcomingSessions = [
  {
    id: "gs-1",
    title: "Founder Roundtable: Navigating Burnout While Still Growing",
    host: "Dr. Amara Osei",
    hostPhoto: "AO",
    date: "Tue, May 20",
    time: "6:00 PM EST",
    duration: "75 min",
    capacity: 8,
    spotsLeft: 3,
    format: "Video",
    category: "Burnout",
    emoji: "🔥",
    description: "A facilitated small-group session for founders experiencing burnout. Not a lecture — a structured conversation where everyone speaks. Dr. Osei will provide frameworks; you'll provide honesty.",
    tags: ["Founders", "Burnout", "Facilitated"],
  },
  {
    id: "gs-2",
    title: "Creator Psychology: Audience, Identity & the Algorithm",
    host: "Marcus Chen, LMFT",
    hostPhoto: "MC",
    date: "Thu, May 22",
    time: "4:00 PM EST",
    duration: "60 min",
    capacity: 10,
    spotsLeft: 7,
    format: "Video",
    category: "Creator",
    emoji: "🎥",
    description: "A group session specifically for content creators. Topics: managing parasocial relationships, the psychological cost of building in public, and what to do when your audience becomes your identity.",
    tags: ["Creators", "Anxiety", "Identity"],
  },
  {
    id: "gs-3",
    title: "ADHD Entrepreneurs: Systems That Actually Work",
    host: "Taylor Brooks, LCSW",
    hostPhoto: "TB",
    date: "Fri, May 23",
    time: "3:00 PM EST",
    duration: "60 min",
    capacity: 12,
    spotsLeft: 8,
    format: "Video",
    category: "ADHD",
    emoji: "⚡",
    description: "Weekly group session for ADHD entrepreneurs. Each week covers one practical topic: task capture, time blindness, hyperfocus management, or emotional dysregulation. Peer sharing encouraged.",
    tags: ["ADHD", "Productivity", "Weekly"],
  },
  {
    id: "gs-4",
    title: "Post-Exit: Who Are You After the Company?",
    host: "Dr. Priya Nair",
    hostPhoto: "PN",
    date: "Mon, May 26",
    time: "5:00 PM EST",
    duration: "90 min",
    capacity: 6,
    spotsLeft: 2,
    format: "Video",
    category: "Identity",
    emoji: "🚪",
    description: "For founders post-acquisition, post-shutdown, or in transition. Processing identity loss, what comes next, and how to rebuild purpose outside of a company you no longer run.",
    tags: ["Post-exit", "Identity", "Transition"],
  },
  {
    id: "gs-5",
    title: "Women in Leadership: The Double Standard Is Not Your Problem to Manage",
    host: "Dr. Saoirse Kelly",
    hostPhoto: "SK",
    date: "Wed, May 28",
    time: "12:00 PM EST",
    duration: "75 min",
    capacity: 10,
    spotsLeft: 5,
    format: "Video",
    category: "Leadership",
    emoji: "💎",
    description: "A group session for women founders and executives. Facilitated discussion on navigating gender bias in leadership, imposter syndrome, and building authentic authority without performing.",
    tags: ["Women", "Leadership", "Imposter"],
  },
];

const categories = ["All", "Burnout", "Creator", "ADHD", "Identity", "Leadership"];

export default function GroupSessionsPage() {
  const [filter, setFilter] = useState("All");
  const [rsvpd, setRsvpd] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = upcomingSessions.filter((s) => filter === "All" || s.category === filter);

  function toggleRsvp(id: string) {
    setRsvpd((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Group Sessions</p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Group Therapy</h1>
        <p className="text-sm text-[#71717a] max-w-lg">
          Small, facilitated groups of 6–12. Led by licensed therapists. Anonymous to other participants.
          More affordable than 1:1 sessions — and often more powerful.
        </p>
      </div>

      {/* How it works */}
      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {[
          { icon: "👤", title: "Anonymous", body: "Other participants only see a first name. No last names, no profiles." },
          { icon: "🎓", title: "Therapist-led", body: "Every session is facilitated by a licensed therapist who keeps it structured and safe." },
          { icon: "💰", title: "1 session credit", body: "Group sessions use one session credit from your plan. Free intro available." },
        ].map((h) => (
          <div key={h.title} className="rounded-xl border border-[#27272a] bg-[#18181b] p-4">
            <span className="text-xl mb-2 block">{h.icon}</span>
            <p className="text-sm font-semibold mb-1">{h.title}</p>
            <p className="text-xs text-[#71717a] leading-relaxed">{h.body}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
              filter === c ? "bg-[#f59e0b] text-black" : "border border-[#27272a] bg-[#18181b] text-[#a1a1aa] hover:border-[#3f3f46]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Sessions */}
      <div className="space-y-4">
        {filtered.map((s) => {
          const isRsvpd = rsvpd.has(s.id);
          const isExpanded = expanded === s.id;
          const almostFull = s.spotsLeft <= 3;

          return (
            <div key={s.id} className={`rounded-2xl border bg-[#18181b] transition-all ${isRsvpd ? "border-[#f59e0b44]" : "border-[#27272a]"}`}>
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div className="text-2xl pt-0.5">{s.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] border border-[#27272a] text-[#71717a] rounded-full px-2 py-0.5">{s.category}</span>
                      {almostFull && (
                        <span className="text-[10px] rounded-full bg-[#f87171]/20 text-[#f87171] px-2 py-0.5">Only {s.spotsLeft} spots left</span>
                      )}
                      {isRsvpd && (
                        <span className="text-[10px] rounded-full bg-[#16a34a22] text-[#4ade80] px-2 py-0.5">✓ You're in</span>
                      )}
                    </div>
                    <h3 className="font-semibold text-sm leading-snug mb-1">{s.title}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#71717a]">
                      <span>📅 {s.date}</span>
                      <span>⏰ {s.time}</span>
                      <span>⏱ {s.duration}</span>
                      <span>👥 {s.capacity - s.spotsLeft}/{s.capacity} joined</span>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <div className="h-6 w-6 rounded-full bg-[#f59e0b22] text-[#f59e0b] text-[10px] font-bold flex items-center justify-center">
                        {s.hostPhoto}
                      </div>
                      <span className="text-xs text-[#a1a1aa]">{s.host}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => toggleRsvp(s.id)}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                        isRsvpd
                          ? "border border-[#27272a] text-[#71717a] hover:text-[#f87171]"
                          : "bg-[#f59e0b] text-black hover:bg-[#fbbf24]"
                      }`}
                    >
                      {isRsvpd ? "Cancel RSVP" : "RSVP Free"}
                    </button>
                    <button
                      onClick={() => setExpanded(isExpanded ? null : s.id)}
                      className="text-xs text-[#52525b] hover:text-[#71717a] text-center"
                    >
                      {isExpanded ? "Less ▲" : "Details ▼"}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[#27272a]">
                    <p className="text-sm text-[#a1a1aa] leading-relaxed mb-3">{s.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <span key={t} className="text-[10px] border border-[#27272a] text-[#71717a] rounded-full px-2 py-0.5">{t}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
