"use client";

import { useState } from "react";

const groups = [
  {
    id: "founders-vault",
    name: "The Founders Vault",
    description: "A private room for founders only. No pitching. No flexing. Just honest conversation about what's hard.",
    members: 312,
    active: true,
    emoji: "🔐",
    tags: ["Founders", "Burnout", "Fundraising"],
  },
  {
    id: "creator-room",
    name: "Creator Room",
    description: "For content creators navigating parasocial pressure, algorithm anxiety, and the weight of building in public.",
    members: 194,
    active: true,
    emoji: "🎥",
    tags: ["Creators", "Anxiety", "Audience"],
  },
  {
    id: "the-exit",
    name: "The Exit",
    description: "Post-exit founders and operators processing identity shifts after acquisitions, shutdowns, or stepping away.",
    members: 87,
    active: false,
    emoji: "🚪",
    tags: ["Post-exit", "Identity", "Transition"],
  },
  {
    id: "adhd-entrepreneurs",
    name: "ADHD Entrepreneurs",
    description: "Neurodivergent founders sharing systems, strategies, and solidarity. No shame, no hacks-that-don't-work.",
    members: 241,
    active: true,
    emoji: "⚡",
    tags: ["ADHD", "Productivity", "Neurodivergent"],
  },
  {
    id: "women-operators",
    name: "Women in Leadership",
    description: "A focused space for women founders and executives navigating leadership, imposter syndrome, and the double standard.",
    members: 178,
    active: true,
    emoji: "💎",
    tags: ["Women", "Leadership", "Imposter"],
  },
  {
    id: "first-gen",
    name: "First-Gen Builders",
    description: "For first-generation entrepreneurs and professionals carrying the weight of their family's expectations alongside their own.",
    members: 143,
    active: false,
    emoji: "🌱",
    tags: ["First-Gen", "Pressure", "Family"],
  },
];

const posts = [
  {
    id: 1,
    author: "A Founder",
    initials: "AF",
    group: "The Founders Vault",
    time: "2h ago",
    content:
      "We just closed our Series B. I should be celebrating. Instead I'm sitting in my car in the parking lot trying not to cry. Does anyone else feel like success just moves the goalposts?",
    reactions: { "💙": 47, "🙏": 23, "🤝": 31 },
    replies: 18,
  },
  {
    id: 2,
    author: "A Creator",
    initials: "AC",
    group: "Creator Room",
    time: "4h ago",
    content:
      "Lost 12k followers after I took a week off for my mental health. The algorithm punishes breaks. How do you all protect your rest without destroying months of momentum?",
    reactions: { "😤": 64, "💙": 29, "🔥": 14 },
    replies: 34,
  },
  {
    id: 3,
    author: "An Operator",
    initials: "AO",
    group: "First-Gen Builders",
    time: "6h ago",
    content:
      "My parents don't understand why I'm stressed — 'you own a business, that's success'. Trying to explain that money doesn't turn off the 3am spiral has gotten old.",
    reactions: { "💙": 88, "🙏": 45, "🤝": 39 },
    replies: 27,
  },
  {
    id: 4,
    author: "A Leader",
    initials: "AL",
    group: "Women in Leadership",
    time: "1d ago",
    content:
      "I got feedback that I'm 'too intense' in leadership reviews. My male counterpart who does the same things is 'decisive and driven'. Tired of this being my problem to manage.",
    reactions: { "😤": 92, "🔥": 57, "💙": 74 },
    replies: 61,
  },
];

const events = [
  {
    title: "Burnout Before It Burns You",
    host: "Dr. Amara Osei",
    date: "May 20, 2026",
    time: "6:00 PM EST",
    type: "Workshop",
    spots: 12,
  },
  {
    title: "Founder Roundtable: Fundraising & Mental Load",
    host: "PeakMind Facilitator",
    date: "May 22, 2026",
    time: "12:00 PM EST",
    type: "Roundtable",
    spots: 8,
  },
  {
    title: "ADHD Entrepreneurs: Weekly Systems Check-in",
    host: "Taylor Brooks, LCSW",
    date: "May 23, 2026",
    time: "3:00 PM EST",
    type: "Group Session",
    spots: 20,
  },
];

type Tab = "feed" | "groups" | "events";

export default function CommunityPage() {
  const [tab, setTab] = useState<Tab>("feed");
  const [joined, setJoined] = useState<Set<string>>(new Set());
  const [reacted, setReacted] = useState<Set<string>>(new Set());

  function toggleJoin(id: string) {
    setJoined((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function toggleReact(key: string) {
    setReacted((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">
          Peer Support
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Community</h1>
        <p className="text-sm text-[#a1a1aa]">
          Anonymous, private, and filled with people who actually get it.
        </p>
      </div>

      {/* Privacy notice */}
      <div className="rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 flex items-center gap-3 mb-8">
        <span className="text-base">🔒</span>
        <p className="text-xs text-[#a1a1aa]">
          All posts are anonymous. Your name and profile are never shown to other members.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#27272a] mb-8">
        {(["feed", "groups", "events"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              tab === t
                ? "border-[#f59e0b] text-[#fbbf24]"
                : "border-transparent text-[#71717a] hover:text-[#a1a1aa]"
            }`}
          >
            {t === "feed" ? "Community Feed" : t === "groups" ? "Groups" : "Events"}
          </button>
        ))}
      </div>

      {/* Feed */}
      {tab === "feed" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-4">
            <textarea
              placeholder="Share something anonymously with the community..."
              rows={3}
              className="w-full bg-transparent text-sm text-[#fafafa] placeholder-[#52525b] resize-none focus:outline-none"
            />
            <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#27272a]">
              <p className="text-xs text-[#52525b]">Posted anonymously · only you know it's you</p>
              <button className="rounded-lg bg-[#f59e0b] px-4 py-1.5 text-xs font-semibold text-black hover:bg-[#fbbf24] transition-colors">
                Post
              </button>
            </div>
          </div>

          {posts.map((p) => (
            <div key={p.id} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-8 w-8 rounded-full bg-[#27272a] text-[#71717a] text-xs font-bold flex items-center justify-center">
                  {p.initials}
                </div>
                <div>
                  <p className="text-xs font-medium text-[#fafafa]">{p.author}</p>
                  <p className="text-[10px] text-[#52525b]">
                    {p.group} · {p.time}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#d4d4d8] leading-relaxed">{p.content}</p>

              <div className="flex items-center gap-3 mt-4">
                {Object.entries(p.reactions).map(([emoji, count]) => {
                  const key = `${p.id}-${emoji}`;
                  const active = reacted.has(key);
                  return (
                    <button
                      key={emoji}
                      onClick={() => toggleReact(key)}
                      className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-all ${
                        active
                          ? "bg-[#f59e0b22] border border-[#f59e0b44] text-[#fbbf24]"
                          : "bg-[#27272a] text-[#a1a1aa] hover:bg-[#3f3f46]"
                      }`}
                    >
                      {emoji} {active ? count + 1 : count}
                    </button>
                  );
                })}
                <button className="ml-auto text-xs text-[#52525b] hover:text-[#a1a1aa]">
                  {p.replies} replies →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Groups */}
      {tab === "groups" && (
        <div className="grid sm:grid-cols-2 gap-5">
          {groups.map((g) => (
            <div key={g.id} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{g.emoji}</span>
                  <div>
                    <h3 className="font-semibold text-sm">{g.name}</h3>
                    <p className="text-xs text-[#71717a]">{g.members} members</p>
                  </div>
                </div>
                {g.active && (
                  <span className="text-[10px] rounded-full bg-[#16a34a22] text-[#4ade80] px-2 py-0.5">
                    Active
                  </span>
                )}
              </div>

              <p className="text-xs text-[#a1a1aa] leading-relaxed mb-4">{g.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {g.tags.map((tag) => (
                  <span key={tag} className="text-[10px] rounded-md border border-[#27272a] text-[#71717a] px-2 py-0.5">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => toggleJoin(g.id)}
                className={`w-full rounded-xl py-2 text-sm font-semibold transition-all ${
                  joined.has(g.id)
                    ? "border border-[#27272a] text-[#71717a]"
                    : "bg-[#f59e0b] text-black hover:bg-[#fbbf24]"
                }`}
              >
                {joined.has(g.id) ? "✓ Joined" : "Join Group"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Events */}
      {tab === "events" && (
        <div className="space-y-4">
          {events.map((e, i) => (
            <div key={i} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] rounded-full border border-[#f59e0b44] text-[#f59e0b] px-2 py-0.5">
                    {e.type}
                  </span>
                  <span className="text-xs text-[#52525b]">{e.spots} spots left</span>
                </div>
                <h3 className="font-semibold mb-1">{e.title}</h3>
                <p className="text-xs text-[#71717a]">
                  Hosted by {e.host} · {e.date} · {e.time}
                </p>
              </div>
              <button className="shrink-0 rounded-xl bg-[#f59e0b] px-5 py-2.5 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors">
                RSVP Free
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
