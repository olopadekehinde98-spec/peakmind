"use client";

import { useState } from "react";
import Link from "next/link";
import { use } from "react";

const therapistData: Record<string, {
  id: string; name: string; title: string; photo: string;
  specialties: string[]; formats: string[]; rate: number;
  rating: number; reviews: number; available: boolean; bio: string; longBio: string;
}> = {
  "dr-amara-osei": {
    id: "dr-amara-osei", name: "Dr. Amara Osei", title: "Licensed Psychologist",
    photo: "AO", specialties: ["Founder Burnout", "Anxiety", "High-Performance Identity"],
    formats: ["Video", "Text"], rate: 180, rating: 4.9, reviews: 84, available: true,
    bio: "Former startup operator turned therapist.",
    longBio: "I spent 8 years as an operator — COO of two venture-backed startups — before completing my doctorate in clinical psychology. I work exclusively with founders and senior operators who feel their identity has collapsed into their company. My approach is direct, evidence-based (primarily CBT and ACT), and built around the actual pressures of building. No generic coping strategies. Real tools for real situations.",
  },
  "marcus-chen": {
    id: "marcus-chen", name: "Marcus Chen, LMFT", title: "Licensed Marriage & Family Therapist",
    photo: "MC", specialties: ["Creator Anxiety", "Relationships", "Social Comparison"],
    formats: ["Video", "Phone"], rate: 150, rating: 4.8, reviews: 62, available: true,
    bio: "I work with creators navigating public performance pressure.",
    longBio: "I work with content creators, influencers, and public-facing professionals navigating the unique psychological weight of building an audience. This includes parasocial pressure, comparison spirals, fear of cancellation, and the gap between your online persona and your actual self. I use a combination of narrative therapy and CBT, adapted for the digital creator context.",
  },
  "dr-priya-nair": {
    id: "dr-priya-nair", name: "Dr. Priya Nair", title: "Clinical Psychologist",
    photo: "PN", specialties: ["Decision Fatigue", "Executive Stress", "Leadership"],
    formats: ["Video", "Text", "Phone"], rate: 200, rating: 5.0, reviews: 47, available: false,
    bio: "Board advisor and psychologist for executives.",
    longBio: "I consult for two Fortune 500 boards and maintain a private practice for C-suite executives and senior leaders. My work focuses on the cognitive and emotional demands of high-stakes leadership: decision fatigue, organizational stress, managing high-performance teams, and sustaining effectiveness without burning out. Currently accepting waitlist inquiries only.",
  },
  "jerome-okafor": {
    id: "jerome-okafor", name: "Jerome Okafor, LPC", title: "Licensed Professional Counselor",
    photo: "JO", specialties: ["Isolation", "Imposter Syndrome", "Motivation"],
    formats: ["Video", "Text"], rate: 130, rating: 4.7, reviews: 91, available: true,
    bio: "First-gen entrepreneur and therapist.",
    longBio: "I'm a first-generation entrepreneur myself. I built and sold a small SaaS before completing my counseling licensure. I work with founders and operators — especially first-gen entrepreneurs — who feel isolated at the top, struggle with imposter syndrome despite real success, or have lost connection with why they started. My approach is practical, culturally informed, and focused on sustainable motivation.",
  },
  "dr-saoirse-kelly": {
    id: "dr-saoirse-kelly", name: "Dr. Saoirse Kelly", title: "Licensed Psychologist",
    photo: "SK", specialties: ["Trauma", "High-Performance", "Body & Stress"],
    formats: ["Video"], rate: 165, rating: 4.9, reviews: 38, available: true,
    bio: "Somatic-informed therapist for high-performers.",
    longBio: "Most high-performers live entirely in their heads — disconnected from the somatic signals their body is screaming at them. I use somatic-informed therapy alongside EMDR and trauma-focused CBT to work with the full person, not just the cognitive layer. Particularly effective for founders and athletes with a history of overriding physical and emotional needs in the name of performance.",
  },
  "taylor-brooks": {
    id: "taylor-brooks", name: "Taylor Brooks, LCSW", title: "Licensed Clinical Social Worker",
    photo: "TB", specialties: ["ADHD & Entrepreneurship", "Productivity", "Perfectionism"],
    formats: ["Video", "Text", "Phone"], rate: 120, rating: 4.8, reviews: 73, available: true,
    bio: "ADHD coach and therapist for entrepreneurs.",
    longBio: "ADHD is massively overrepresented in the entrepreneurial population — and massively misunderstood in therapy. I work with neurodiverse founders and creators who have been told they're 'too much', 'all over the place', or 'need to focus more'. My approach combines CBT, ADHD coaching frameworks, and strengths-based strategies to help you build systems that work with your brain, not against it.",
  },
};

const TIMES = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

function getDates() {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0 && d.getDay() !== 6) {
      dates.push(d);
    }
  }
  return dates.slice(0, 7);
}

export default function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const therapist = therapistData[id];

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [format, setFormat] = useState<string>("");
  const [booked, setBooked] = useState(false);

  const dates = getDates();

  const meetingLink = `https://peakmind.video/room/${id}-${Math.random().toString(36).slice(2, 8)}`;
  const meetingPhone = "+1 (888) 742-0031";
  const sessionRef = `PM-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  if (!therapist) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#71717a] mb-4">Therapist not found.</p>
          <Link href="/therapists" className="text-[#f59e0b] hover:text-[#fbbf24]">
            ← Back to Directory
          </Link>
        </div>
      </div>
    );
  }

  if (booked) {
    const dateStr = selectedDate?.toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric",
    });

    return (
      <div className="min-h-[80vh] flex items-start justify-center px-4 pt-16 pb-24">
        <div className="max-w-lg w-full">
          {/* Top */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-[#16a34a22] text-4xl mb-4">✅</div>
            <h1 className="text-3xl font-bold mb-2">You're booked!</h1>
            <p className="text-[#a1a1aa] text-sm">
              Your free intro session with <strong className="text-[#fafafa]">{therapist.name}</strong> is confirmed.
            </p>
          </div>

          {/* Session details card */}
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] divide-y divide-[#27272a] mb-5">
            <div className="px-5 py-4 flex justify-between items-center">
              <span className="text-xs text-[#71717a]">Reference</span>
              <span className="text-xs font-mono text-[#a1a1aa]">{sessionRef}</span>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <span className="text-xs text-[#71717a]">Therapist</span>
              <span className="text-sm font-medium">{therapist.name}</span>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <span className="text-xs text-[#71717a]">Date</span>
              <span className="text-sm font-medium">{dateStr}</span>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <span className="text-xs text-[#71717a]">Time</span>
              <span className="text-sm font-medium">{selectedTime}</span>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <span className="text-xs text-[#71717a]">Format</span>
              <span className="text-sm font-medium">{format}</span>
            </div>
            <div className="px-5 py-4 flex justify-between items-center">
              <span className="text-xs text-[#71717a]">Cost today</span>
              <span className="text-sm font-semibold text-[#4ade80]">Free</span>
            </div>
          </div>

          {/* Where to meet */}
          <div className="rounded-2xl border border-[#f59e0b44] bg-[#f59e0b08] p-5 mb-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#f59e0b] mb-3">
              How to join your session
            </p>

            {format === "Video" && (
              <div>
                <p className="text-sm text-[#a1a1aa] mb-3">
                  Your private video room is ready. The link becomes active 5 minutes before your session starts.
                </p>
                <div className="flex items-center gap-2 bg-[#0d0d0f] rounded-xl px-4 py-3 mb-3">
                  <span className="text-sm font-mono text-[#fbbf24] truncate flex-1">{meetingLink}</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(meetingLink)}
                    className="text-xs text-[#71717a] hover:text-[#a1a1aa] shrink-0"
                  >
                    Copy
                  </button>
                </div>
                <p className="text-xs text-[#52525b]">📹 No download needed — works in your browser.</p>
              </div>
            )}

            {format === "Phone" && (
              <div>
                <p className="text-sm text-[#a1a1aa] mb-3">
                  Your therapist will call you at your session time. Make sure you're in a private space.
                </p>
                <div className="flex items-center gap-2 bg-[#0d0d0f] rounded-xl px-4 py-3 mb-3">
                  <span className="text-base">📞</span>
                  <span className="text-sm font-mono text-[#fbbf24]">{meetingPhone}</span>
                  <span className="text-xs text-[#52525b] ml-auto">Incoming call</span>
                </div>
                <p className="text-xs text-[#52525b]">If you miss the call, they'll leave a voicemail and retry once.</p>
              </div>
            )}

            {format === "Text" && (
              <div>
                <p className="text-sm text-[#a1a1aa] mb-3">
                  Your secure message thread with {therapist.name} has been created. Messages are end-to-end encrypted.
                </p>
                <button className="w-full rounded-xl bg-[#f59e0b] py-3 text-sm font-semibold text-black hover:bg-[#fbbf24] transition-colors">
                  Open Message Portal →
                </button>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <Link
              href="/appointments"
              className="rounded-xl border border-[#27272a] bg-[#18181b] py-3 text-sm font-semibold text-center text-[#fafafa] hover:border-[#3f3f46] transition-colors"
            >
              My Appointments
            </Link>
            <button className="rounded-xl border border-[#27272a] bg-[#18181b] py-3 text-sm font-semibold text-[#fafafa] hover:border-[#3f3f46] transition-colors">
              + Add to Calendar
            </button>
          </div>

          <Link
            href="/community"
            className="block w-full rounded-xl bg-[#18181b] border border-[#27272a] py-3 text-sm text-center text-[#71717a] hover:text-[#a1a1aa] transition-colors"
          >
            Explore the Community →
          </Link>

          <p className="text-center text-xs text-[#52525b] mt-5">
            A confirmation email has been sent to your registered address.
          </p>
        </div>
      </div>
    );
  }

  const canBook = selectedDate && selectedTime && format;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/therapists" className="inline-flex items-center gap-1 text-sm text-[#71717a] hover:text-[#a1a1aa] mb-8">
        ← Back to Directory
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Therapist profile */}
        <div className="lg:col-span-1 space-y-5">
          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-16 w-16 rounded-xl bg-[#f59e0b22] text-[#f59e0b] text-xl font-bold flex items-center justify-center">
                {therapist.photo}
              </div>
              <div>
                <h2 className="font-semibold">{therapist.name}</h2>
                <p className="text-xs text-[#71717a]">{therapist.title}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[#f59e0b] text-xs">★</span>
                  <span className="text-xs font-medium">{therapist.rating}</span>
                  <span className="text-xs text-[#52525b]">({therapist.reviews})</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-[#a1a1aa] leading-relaxed">{therapist.longBio}</p>
          </div>

          <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#71717a] mb-3">Specializes In</p>
            <div className="flex flex-wrap gap-1.5">
              {therapist.specialties.map((s) => (
                <span key={s} className="text-[10px] rounded-md border border-[#27272a] text-[#a1a1aa] px-2 py-0.5">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#f59e0b33] bg-[#f59e0b08] p-5">
            <p className="text-sm font-semibold text-[#fbbf24] mb-1">First session free</p>
            <p className="text-xs text-[#a1a1aa]">
              30-minute intro. No commitment, no payment today. Regular sessions are ${therapist.rate}/session.
            </p>
          </div>
        </div>

        {/* Booking */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Book a session</h1>
            <p className="text-sm text-[#71717a]">All times are in your local timezone.</p>
          </div>

          {/* Format */}
          <div>
            <p className="text-sm font-semibold mb-3">Session format</p>
            <div className="flex flex-wrap gap-3">
              {therapist.formats.map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`rounded-xl border px-4 py-2 text-sm transition-all ${
                    format === f
                      ? "border-[#f59e0b] bg-[#f59e0b12] text-[#fbbf24]"
                      : "border-[#27272a] bg-[#18181b] text-[#a1a1aa] hover:border-[#3f3f46]"
                  }`}
                >
                  {f === "Video" ? "📹" : f === "Text" ? "💬" : "📞"} {f}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div>
            <p className="text-sm font-semibold mb-3">Pick a date</p>
            <div className="flex flex-wrap gap-2">
              {dates.map((d) => {
                const isSelected = selectedDate?.toDateString() === d.toDateString();
                return (
                  <button
                    key={d.toISOString()}
                    onClick={() => { setSelectedDate(d); setSelectedTime(null); }}
                    className={`rounded-xl border px-3 py-2 text-center min-w-[60px] transition-all ${
                      isSelected
                        ? "border-[#f59e0b] bg-[#f59e0b12]"
                        : "border-[#27272a] bg-[#18181b] hover:border-[#3f3f46]"
                    }`}
                  >
                    <p className={`text-[10px] ${isSelected ? "text-[#f59e0b]" : "text-[#71717a]"}`}>
                      {d.toLocaleDateString("en-US", { weekday: "short" })}
                    </p>
                    <p className={`text-sm font-semibold mt-0.5 ${isSelected ? "text-[#fbbf24]" : "text-[#fafafa]"}`}>
                      {d.getDate()}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time */}
          {selectedDate && (
            <div>
              <p className="text-sm font-semibold mb-3">Pick a time</p>
              <div className="grid grid-cols-4 sm:grid-cols-4 gap-2">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`rounded-xl border py-2.5 text-xs font-medium transition-all ${
                      selectedTime === t
                        ? "border-[#f59e0b] bg-[#f59e0b12] text-[#fbbf24]"
                        : "border-[#27272a] bg-[#18181b] text-[#a1a1aa] hover:border-[#3f3f46]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Summary & confirm */}
          {canBook && (
            <div className="rounded-2xl border border-[#27272a] bg-[#18181b] p-5">
              <p className="text-sm font-semibold mb-3">Booking summary</p>
              <div className="space-y-2 text-sm text-[#a1a1aa]">
                <div className="flex justify-between">
                  <span>Therapist</span>
                  <span className="text-[#fafafa] font-medium">{therapist.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Date</span>
                  <span className="text-[#fafafa] font-medium">
                    {selectedDate.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Time</span>
                  <span className="text-[#fafafa] font-medium">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>Format</span>
                  <span className="text-[#fafafa] font-medium">{format}</span>
                </div>
                <div className="flex justify-between border-t border-[#27272a] pt-2 mt-2">
                  <span>Cost today</span>
                  <span className="text-[#4ade80] font-semibold">Free</span>
                </div>
              </div>
            </div>
          )}

          <button
            disabled={!canBook}
            onClick={() => {
              const booking = {
                id: sessionRef,
                therapistId: therapist.id,
                therapistName: therapist.name,
                therapistTitle: therapist.title,
                therapistPhoto: therapist.photo,
                date: selectedDate?.toISOString(),
                time: selectedTime,
                format,
                rate: therapist.rate,
                isFree: true,
                status: "upcoming",
              };
              try {
                const existing = JSON.parse(localStorage.getItem("pm_bookings") || "[]");
                localStorage.setItem("pm_bookings", JSON.stringify([booking, ...existing]));
              } catch {}
              setBooked(true);
            }}
            className="w-full rounded-xl bg-[#f59e0b] py-3.5 text-base font-semibold text-black transition-all hover:bg-[#fbbf24] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {canBook ? "Confirm Free Session →" : "Select format, date & time"}
          </button>
        </div>
      </div>
    </div>
  );
}
