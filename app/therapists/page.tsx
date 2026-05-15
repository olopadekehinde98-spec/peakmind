"use client";

import { useState } from "react";
import Link from "next/link";

interface Therapist {
  id: string;
  name: string;
  title: string;
  photo: string;
  specialties: string[];
  formats: string[];
  rate: number;
  rating: number;
  reviews: number;
  available: boolean;
  bio: string;
  tags: string[];
}

const therapists: Therapist[] = [
  {
    id: "dr-amara-osei",
    name: "Dr. Amara Osei",
    title: "Licensed Psychologist",
    photo: "AO",
    specialties: ["Founder Burnout", "Anxiety", "High-Performance Identity"],
    formats: ["Video", "Text"],
    rate: 180,
    rating: 4.9,
    reviews: 84,
    available: true,
    bio: "Former startup operator turned therapist. I work with founders who feel their identity has collapsed into their company — and help them rebuild without losing momentum.",
    tags: ["Founder", "Burnout", "Anxiety"],
  },
  {
    id: "marcus-chen",
    name: "Marcus Chen, LMFT",
    title: "Licensed Marriage & Family Therapist",
    photo: "MC",
    specialties: ["Creator Anxiety", "Relationships", "Social Comparison"],
    formats: ["Video", "Phone"],
    rate: 150,
    rating: 4.8,
    reviews: 62,
    available: true,
    bio: "I work with creators navigating the psychological weight of public performance — parasocial pressure, audience dependency, and the gap between online persona and real self.",
    tags: ["Creator", "Anxiety", "Relationships"],
  },
  {
    id: "dr-priya-nair",
    name: "Dr. Priya Nair",
    title: "Clinical Psychologist",
    photo: "PN",
    specialties: ["Decision Fatigue", "Executive Stress", "Leadership"],
    formats: ["Video", "Text", "Phone"],
    rate: 200,
    rating: 5.0,
    reviews: 47,
    available: false,
    bio: "Board advisor and psychologist. I specialize in the unique stress profile of executives — high-stakes decisions, team dynamics, and the pressure of visible leadership.",
    tags: ["Executive", "Stress", "Leadership"],
  },
  {
    id: "jerome-okafor",
    name: "Jerome Okafor, LPC",
    title: "Licensed Professional Counselor",
    photo: "JO",
    specialties: ["Isolation", "Imposter Syndrome", "Motivation"],
    formats: ["Video", "Text"],
    rate: 130,
    rating: 4.7,
    reviews: 91,
    available: true,
    bio: "First-gen entrepreneur myself. I work with founders and operators who feel isolated at the top — and help them reconnect with purpose beyond the metrics.",
    tags: ["Founder", "Isolation", "Imposter"],
  },
  {
    id: "dr-saoirse-kelly",
    name: "Dr. Saoirse Kelly",
    title: "Licensed Psychologist",
    photo: "SK",
    specialties: ["Trauma", "High-Performance", "Body & Stress"],
    formats: ["Video"],
    rate: 165,
    rating: 4.9,
    reviews: 38,
    available: true,
    bio: "Somatic-informed therapist for high-performers. The body keeps the score — especially when you've been running on adrenaline for years.",
    tags: ["Burnout", "Trauma", "Somatic"],
  },
  {
    id: "taylor-brooks",
    name: "Taylor Brooks, LCSW",
    title: "Licensed Clinical Social Worker",
    photo: "TB",
    specialties: ["ADHD & Entrepreneurship", "Productivity", "Perfectionism"],
    formats: ["Video", "Text", "Phone"],
    rate: 120,
    rating: 4.8,
    reviews: 73,
    available: true,
    bio: "ADHD coach and therapist who works exclusively with entrepreneurs. If you've been told you're 'too much' — you might just need a therapist who can keep up.",
    tags: ["ADHD", "Productivity", "Perfectionism"],
  },
];

const allTags = ["All", "Founder", "Creator", "Executive", "Burnout", "Anxiety", "ADHD", "Relationships", "Isolation"];
const allFormats = ["All Formats", "Video", "Text", "Phone"];

function TherapistCard({ t }: { t: Therapist }) {
  return (
    <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5 flex flex-col hover:border-[#3f3f46] transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="h-14 w-14 rounded-xl bg-[#f59e0b22] text-[#f59e0b] text-lg font-bold flex items-center justify-center shrink-0">
          {t.photo}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-[#fafafa]">{t.name}</h3>
            {t.available ? (
              <span className="text-[10px] rounded-full bg-[#16a34a22] text-[#4ade80] px-2 py-0.5">
                Available
              </span>
            ) : (
              <span className="text-[10px] rounded-full bg-[#27272a] text-[#71717a] px-2 py-0.5">
                Waitlist
              </span>
            )}
          </div>
          <p className="text-xs text-[#71717a] mt-0.5">{t.title}</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[#f59e0b] text-xs">★</span>
            <span className="text-xs font-medium">{t.rating}</span>
            <span className="text-xs text-[#52525b]">({t.reviews} reviews)</span>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#a1a1aa] leading-relaxed mb-4">{t.bio}</p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {t.specialties.map((s) => (
          <span key={s} className="text-[10px] rounded-md border border-[#27272a] bg-[#27272a] text-[#a1a1aa] px-2 py-0.5">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between">
        <div>
          <span className="text-sm font-semibold text-[#fafafa]">${t.rate}</span>
          <span className="text-xs text-[#71717a]">/session</span>
        </div>
        <div className="flex gap-2">
          {t.formats.map((f) => (
            <span key={f} className="text-[10px] text-[#71717a]">{f}</span>
          ))}
        </div>
      </div>

      <Link
        href={`/therapists/${t.id}`}
        className="mt-4 block w-full rounded-xl border border-[#f59e0b] bg-transparent text-[#f59e0b] py-2.5 text-sm font-semibold text-center hover:bg-[#f59e0b] hover:text-black transition-all"
      >
        {t.available ? "Book a Session" : "Join Waitlist"}
      </Link>
    </div>
  );
}

export default function TherapistsPage() {
  const [activeTag, setActiveTag] = useState("All");
  const [activeFormat, setActiveFormat] = useState("All Formats");
  const [search, setSearch] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const filtered = therapists.filter((t) => {
    if (availableOnly && !t.available) return false;
    if (activeFormat !== "All Formats" && !t.formats.includes(activeFormat)) return false;
    if (activeTag !== "All" && !t.tags.includes(activeTag)) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) &&
        !t.specialties.join(" ").toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-2">
          Therapist Directory
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">
          Find your therapist
        </h1>
        <p className="text-[#a1a1aa] text-sm">
          Every therapist on PeakMind specializes in high-performance psychology. Browse, filter, and book.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Search by name or specialty..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:max-w-sm rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-2.5 text-sm text-[#fafafa] placeholder-[#52525b] focus:border-[#f59e0b] focus:outline-none transition-colors"
        />

        <div className="flex flex-wrap gap-2 items-center">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeTag === tag
                  ? "bg-[#f59e0b] text-black"
                  : "border border-[#27272a] bg-[#18181b] text-[#a1a1aa] hover:border-[#3f3f46]"
              }`}
            >
              {tag}
            </button>
          ))}

          <div className="w-px h-4 bg-[#27272a] mx-1 hidden sm:block" />

          {allFormats.map((fmt) => (
            <button
              key={fmt}
              onClick={() => setActiveFormat(fmt)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                activeFormat === fmt
                  ? "bg-[#27272a] text-[#fafafa]"
                  : "border border-[#27272a] text-[#71717a] hover:border-[#3f3f46]"
              }`}
            >
              {fmt}
            </button>
          ))}

          <label className="flex items-center gap-2 text-xs text-[#a1a1aa] cursor-pointer ml-1">
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) => setAvailableOnly(e.target.checked)}
              className="accent-[#f59e0b]"
            />
            Available now
          </label>
        </div>
      </div>

      {/* Results */}
      <p className="text-xs text-[#71717a] mb-5">
        Showing {filtered.length} therapist{filtered.length !== 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[#71717a]">No therapists match your filters.</p>
          <button
            onClick={() => { setActiveTag("All"); setActiveFormat("All Formats"); setSearch(""); setAvailableOnly(false); }}
            className="mt-4 text-sm text-[#f59e0b] hover:text-[#fbbf24]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((t) => (
            <TherapistCard key={t.id} t={t} />
          ))}
        </div>
      )}
    </div>
  );
}
