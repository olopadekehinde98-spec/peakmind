"use client";

import { useState } from "react";

const articles = [
  {
    id: "founder-burnout-guide",
    category: "Burnout",
    tag: "Guide",
    title: "The Founder Burnout Guide: What It Actually Looks Like and How to Get Out",
    excerpt: "Burnout in founders doesn't look like crying in the shower. It looks like numbness, cynicism, and a creeping feeling that nothing matters. Here's how to recognize it before it ends your company — or you.",
    readTime: "12 min",
    emoji: "🔥",
    featured: true,
  },
  {
    id: "creator-anxiety",
    category: "Anxiety",
    tag: "Deep Dive",
    title: "Creator Anxiety Is Not Regular Anxiety — Here's Why",
    excerpt: "Building an audience means your self-worth lives on a dashboard. Algorithm changes feel personal. Parasocial relationships blur boundaries. This is the psychology of creating in public.",
    readTime: "9 min",
    emoji: "🎥",
    featured: true,
  },
  {
    id: "identity-and-company",
    category: "Identity",
    tag: "Essay",
    title: "When Your Company Is Your Identity: A Dangerous Equation",
    excerpt: "Founders who fully fuse their identity with their company don't just suffer more — they make worse decisions. Here's the psychology behind it and how to separate yourself without losing your drive.",
    readTime: "10 min",
    emoji: "🪞",
    featured: false,
  },
  {
    id: "decision-fatigue",
    category: "Performance",
    tag: "Practical",
    title: "Decision Fatigue Is Destroying Your Leadership. Here's the Fix.",
    excerpt: "By 3pm you're making worse decisions than you were at 9am. Neuroscience explains why — and there are concrete strategies that actually work for operator-level decision loads.",
    readTime: "7 min",
    emoji: "🧠",
    featured: false,
  },
  {
    id: "3am-spiral",
    category: "Anxiety",
    tag: "Practical",
    title: "How to Stop the 3AM Spiral (Without Meditating for 30 Minutes)",
    excerpt: "Every founder knows it. The waking up at 3am, running through every worst-case scenario until sunrise. This isn't about 'calming down' — it's about understanding what your brain is actually doing.",
    readTime: "6 min",
    emoji: "😴",
    featured: false,
  },
  {
    id: "imposter-success",
    category: "Imposter Syndrome",
    tag: "Essay",
    title: "Why Success Makes Imposter Syndrome Worse, Not Better",
    excerpt: "Most people assume achieving more will make the imposter feeling go away. It doesn't. Here's the counterintuitive psychology of imposter syndrome in high achievers.",
    readTime: "8 min",
    emoji: "🏆",
    featured: false,
  },
  {
    id: "adhd-superpower",
    category: "ADHD",
    tag: "Guide",
    title: "ADHD Is Overrepresented in Entrepreneurs. Here's Why — and What to Do With It.",
    excerpt: "The same traits that make ADHD hard in traditional careers — risk tolerance, hyperfocus, novelty-seeking — map almost perfectly onto what entrepreneurship rewards. But the crash is real too.",
    readTime: "11 min",
    emoji: "⚡",
    featured: false,
  },
  {
    id: "isolation-at-top",
    category: "Isolation",
    tag: "Essay",
    title: "The Loneliness of the Top: Why Founders Have No One to Talk To",
    excerpt: "You can't be fully honest with your co-founder, your investors, your team, or your friends. The result is a specific kind of loneliness that compounds the higher you go.",
    readTime: "9 min",
    emoji: "🏝️",
    featured: false,
  },
  {
    id: "therapy-for-achievers",
    category: "Therapy",
    tag: "Explainer",
    title: "Why High Achievers Resist Therapy (And Why That's Exactly the Problem)",
    excerpt: "Seeking help feels like weakness when you've built an identity around solving everything yourself. Here's why that framing is wrong — and how evidence-based therapy actually works.",
    readTime: "7 min",
    emoji: "🧩",
    featured: false,
  },
];

const categories = ["All", "Burnout", "Anxiety", "Identity", "Performance", "ADHD", "Imposter Syndrome", "Isolation", "Therapy"];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const featured = articles.filter((a) => a.featured);
  const filtered = articles.filter((a) => {
    if (activeCategory !== "All" && a.category !== activeCategory) return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) &&
        !a.excerpt.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">Knowledge Base</p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Resources</h1>
        <p className="text-sm text-[#71717a]">
          Guides, essays, and deep dives written specifically for the psychology of high performers.
        </p>
      </div>

      {/* Featured */}
      {!search && activeCategory === "All" && (
        <div className="grid md:grid-cols-2 gap-5 mb-12">
          {featured.map((a) => (
            <div key={a.id} className="rounded-2xl border border-[#f59e0b33] bg-gradient-to-br from-[#f59e0b08] to-transparent p-6 cursor-pointer hover:border-[#f59e0b66] transition-all">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{a.emoji}</span>
                <span className="text-[10px] rounded-full bg-[#f59e0b] text-black font-bold px-2 py-0.5">Featured</span>
                <span className="text-[10px] text-[#71717a]">{a.readTime} read</span>
              </div>
              <h2 className="text-lg font-bold mb-2 leading-snug">{a.title}</h2>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">{a.excerpt}</p>
              <p className="mt-4 text-sm text-[#f59e0b] font-medium">Read article →</p>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:max-w-sm rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-2.5 text-sm text-[#fafafa] placeholder-[#52525b] focus:border-[#f59e0b] focus:outline-none transition-colors"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeCategory === c
                  ? "bg-[#f59e0b] text-black"
                  : "border border-[#27272a] bg-[#18181b] text-[#a1a1aa] hover:border-[#3f3f46]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Article grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((a) => (
          <div key={a.id} className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5 flex flex-col cursor-pointer hover:border-[#3f3f46] transition-all group">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">{a.emoji}</span>
              <span className="text-[10px] border border-[#27272a] text-[#71717a] rounded-full px-2 py-0.5">{a.tag}</span>
              <span className="ml-auto text-[10px] text-[#52525b]">{a.readTime}</span>
            </div>
            <h3 className="text-sm font-semibold mb-2 leading-snug group-hover:text-[#fbbf24] transition-colors">{a.title}</h3>
            <p className="text-xs text-[#71717a] leading-relaxed flex-1">{a.excerpt}</p>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#27272a]">
              <span className="text-[10px] rounded-full border border-[#27272a] text-[#71717a] px-2 py-0.5">{a.category}</span>
              <span className="text-xs text-[#f59e0b] group-hover:text-[#fbbf24] transition-colors">Read →</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-[#71717a]">No articles match your search.</p>
          <button onClick={() => { setSearch(""); setActiveCategory("All"); }} className="mt-3 text-sm text-[#f59e0b]">
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
